import { Table } from "@radix-ui/themes";
import Link from "../components/Link";
import prisma from "../lib/prisma";
import IssueStatusBadge from "../components/IssueStatusBadge";
import delay from "delay";
import NewIssueActions from "./NewIssueActions";
import { Status } from "../generated/prisma/enums";
export const instant = false;

interface Props {
  searchParams: Promise<{ status: Status }>;
}

const Issues = async ({ searchParams }: Props) => {
  const statuses = Object.values(Status);
  const status = statuses.includes((await searchParams).status)
    ? (await searchParams).status
    : undefined;

  const issues = await prisma.issue.findMany({
    where: { status },
  });
  await delay(2000);
  return (
    <div>
      <NewIssueActions />
      {issues.length === 0 ? (
        <p className="mt-4 text-gray-500">No issues found.</p>
      ) : (
        <Table.Root variant="surface">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Issue</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="hidden md:table-cell">
                Status
              </Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell className="hidden md:table-cell">
                Created
              </Table.ColumnHeaderCell>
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
