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
export const instant = false;

interface Props {
  searchParams: Promise<{ status: Status; orderBy: keyof Issue }>;
}

const Issues = async ({ searchParams }: Props) => {
  const columns: { label: string; value: keyof Issue; className?: string }[] = [
    { label: "Issue", value: "title" },
    { label: "Status", value: "status", className: "hidden md:table-cell" },
    { label: "Created", value: "createdAt", className: "hidden md:table-cell" },
  ];

  const statuses = Object.values(Status);
  const params = await searchParams;

  const status = statuses.includes(params.status) ? params.status : undefined;
  const orderBy = columns.map((column) => column.value).includes(params.orderBy)
    ? { [params.orderBy]: "asc" }
    : undefined;

  const issues = await prisma.issue.findMany({
    where: { status },
    orderBy,
  });
  await delay(1000);
  return (
    <div>
      <NewIssueActions />
      {issues.length === 0 ? (
        <p className="mt-4 text-gray-500">No issues found.</p>
      ) : (
        <Table.Root variant="surface">
          <Table.Header>
            <Table.Row>
              {columns.map((column) => (
                <Table.ColumnHeaderCell key={column.value}>
                  <NextLink
                    href={{
                      query: { ...params, orderBy: column.value },
                    }}
                  >
                    {column.label}
                  </NextLink>
                  {column.value === params.orderBy && <ArrowUpIcon className="inline" />}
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
      )}
    </div>
  );
};

export default Issues;
