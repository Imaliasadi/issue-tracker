import { Table } from "@radix-ui/themes";
import Link from "../components/Link";
import NextLink from "next/link";
import prisma from "../lib/prisma";
import IssueStatusBadge from "../components/IssueStatusBadge";
import delay from "delay";
import NewIssueActions from "./NewIssueActions";
import { Status } from "../generated/prisma/enums";
import { Issue } from "../generated/prisma/client";
import { ArrowUpIcon } from "@radix-ui/react-icons";
import Pagination from "../components/Pagination";
import { io } from "next/cache";
import { Metadata } from "next";
export const instant = false;

interface Props {
  searchParams: Promise<{
    status: Status;
    orderBy?: keyof Issue;
    direction?: "asc" | "desc";
    page?: string;
  }>;
}

const Issues = async ({ searchParams }: Props) => {
  const columns: { label: string; value: keyof Issue; className?: string }[] = [
    { label: "Issue", value: "title" },
    { label: "Status", value: "status", className: "hidden md:table-cell" },
    { label: "Created", value: "createdAt", className: "hidden md:table-cell" },
  ];

  const statuses = Object.values(Status);
  const params = await searchParams;
  const requestedPage = Number(params.page);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const pageSize = 10;

  const status = statuses.includes(params.status) ? params.status : undefined;
  const activeSortColumn = columns.find((column) => column.value === params.orderBy);
  const sortDirection = params.direction === "desc" ? "desc" : "asc";
  const orderBy = activeSortColumn
    ? { [activeSortColumn.value]: sortDirection }
    : undefined;

  await io();
  const issues = await prisma.issue.findMany({
    where: { status },
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const issueCount = await prisma.issue.count({ where: { status } });
  await delay(1000);
  return (
    <>
      <NewIssueActions />
      {issues.length === 0 ? (
        <p className="mt-4 text-gray-500">No issues found.</p>
      ) : (
        <div>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                {columns.map((column) => (
                  <Table.ColumnHeaderCell key={column.value} className={column.className}>
                    <NextLink
                      href={{
                        pathname: "/issues",
                        query: {
                          ...params,
                          ...(params.orderBy !== column.value
                            ? { orderBy: column.value, direction: "asc" }
                            : sortDirection === "asc"
                              ? { orderBy: column.value, direction: "desc" }
                              : { orderBy: undefined, direction: undefined }),
                        },
                      }}
                    >
                      {column.label}
                    </NextLink>
                    {column.value === activeSortColumn?.value && (
                      <ArrowUpIcon
                        className={`inline transition-transform duration-200 ease-in-out ${
                          sortDirection === "desc" ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    )}
                  </Table.ColumnHeaderCell>
                ))}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {issues.map((issue) => (
                <Table.Row key={issue.id}>
                  <Table.Cell>
                    <Link href={`/issues/${issue.id}`}>{issue.title}</Link>
                    <div className="block md:hidden">
                      <IssueStatusBadge status={issue.status} />
                    </div>
                  </Table.Cell>
                  <Table.Cell className="hidden md:table-cell">
                    <IssueStatusBadge status={issue.status} />
                  </Table.Cell>
                  <Table.Cell className="hidden md:table-cell">
                    {issue.createdAt.toDateString()}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>

          <Pagination itemCount={issueCount} pageSize={pageSize} currentPage={page} />
        </div>
      )}
    </>
  );
};
export const metadata: Metadata = {
  title: "Issue Tracker - Issue list",
  description: "View all project issues",
};
export default Issues;
