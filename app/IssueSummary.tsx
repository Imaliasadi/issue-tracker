import { Card, Flex, Link, Text } from "@radix-ui/themes";
import React from "react";
import { Status } from "./generated/prisma/enums";

interface Props {
  open: number;
  inProgress: number;
  closed: number;
}
function IssueSummary({ open, inProgress, closed }: Props) {
  const statuses: { label: string; value: number; status: Status }[] = [
    {
      label: "Open",
      value: open,
      status: "OPEN",
    },
    {
      label: "In Progress",
      value: inProgress,
      status: "IN_PROGRESS",
    },
    {
      label: "Closed",
      value: closed,
      status: "CLOSED",
    },
  ];
  return (
    <Flex mt="5" gap="4" justify="between">
      {statuses.map((status) => (
        <Card key={status.label}>
          <Flex direction="column" gap="1">
            <Link
              className="text-sm font-medium "
              href={`issues?status=${status.status}`}
            >
              {status.label}
            </Link>
            <Text size="5" className="font-bold">
              {status.value}
            </Text>
          </Flex>
        </Card>
      ))}
    </Flex>
  );
}

export default IssueSummary;
