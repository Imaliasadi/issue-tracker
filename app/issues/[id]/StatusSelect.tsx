"use client";

import { statuses, statusMap } from "@/app/components/IssueStatusBadge";
import Spinner from "@/app/components/Spinner";
import { issue_status as Status } from "@/app/generated/prisma/enums";
import { Callout, Flex, Select, Text } from "@radix-ui/themes";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

interface Props {
  issueId: number;
  currentStatus: Status;
}

function StatusSelect({ issueId, currentStatus }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(currentStatus);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const isBusy = isUpdating || isPending;

  const handleStatusChange = async (newStatus: string) => {
    const nextStatus = newStatus as Status;
    const previousStatus = status;

    setStatus(nextStatus);
    setError("");
    setIsUpdating(true);

    try {
      await axios.patch(`/api/issues/${issueId}`, { status: nextStatus });
      startTransition(() => {
        router.refresh();
      });
    } catch {
      setStatus(previousStatus);
      setError("Changes could not be saved.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Flex direction="column" gap="2">
      <Text
        as="label"
        size="2"
        weight="medium"
        color="gray"
        htmlFor="issue-status-select"
      >
        Change issue status:
      </Text>
      <Flex align="center" gap="2">
        <Select.Root value={status} onValueChange={handleStatusChange} disabled={isBusy}>
          <Select.Trigger
            id="issue-status-select"
            placeholder="Status..."
            variant="soft"
            color={statusMap[status].color}
            className={`transition-all duration-200 ease-in-out ${
              isBusy ? "opacity-70" : "opacity-100"
            }`}
          />
          <Select.Content>
            <Select.Group>
              <Select.Label>Change issue status</Select.Label>
              {statuses.map(([value, { label }]) => (
                <Select.Item
                  key={value}
                  value={value}
                  className="transition-colors duration-150"
                >
                  {label}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select.Root>
        <span
          aria-hidden={!isBusy}
          className={`inline-flex transition-all duration-200 ease-in-out ${
            isBusy ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
          }`}
        >
          <Spinner />
        </span>
      </Flex>
      {error && (
        <Callout.Root color="red" size="1" className="transition-opacity duration-200">
          <Callout.Text>{error}</Callout.Text>
        </Callout.Root>
      )}
    </Flex>
  );
}

export default StatusSelect;
