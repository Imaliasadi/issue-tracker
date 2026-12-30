"use client";
import { Select } from "@radix-ui/themes";
import { issue_status as Status } from "./generated/prisma/enums";
import { useRouter, useSearchParams } from "next/navigation";

const statuses: { label: string; value?: Status }[] = [
  { label: "All" },
  { label: "Open", value: "OPEN" },
  { label: "In progress", value: "IN_PROGRESS" },
  { label: "Closed", value: "CLOSED" },
];
function IssueStatusFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  return (
    <Select.Root
      defaultValue={searchParams.get("status") || "ALL"}
      onValueChange={(status) => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("page");
        if (status && status !== "ALL") params.set("status", status);
        else params.delete("status");
        const query = params.size ? "?" + params.toString() : "";
        router.push("/issues" + query);
      }}
    >
      <Select.Trigger placeholder="Filter by Status..." />
      <Select.Content>
        {statuses.map((status) => {
          const itemValue = status.value ?? "ALL";
          return (
            <Select.Item key={itemValue} value={itemValue}>
              {status.label}
            </Select.Item>
          );
        })}
      </Select.Content>
    </Select.Root>
  );
}

export default IssueStatusFilter;
