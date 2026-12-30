"use client";
import type { issue as Issue, user as User } from "@/app/generated/prisma/client";
import { Select } from "@radix-ui/themes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";

function Assigneeselect({ issue }: { issue: Issue }) {
  const {
    data: users,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => axios.get<User[]>("/api/users").then((res) => res.data),
    staleTime: 6000 * 1000,
    retry: 3,
  });

  if (error) return null;
  if (isLoading) return <Skeleton />;

  return (
    <Select.Root
      onValueChange={(userId) => {
        axios
          .patch("/api/issues/" + issue.id, {
            assignedToUserId: userId === "unassigned" ? null : userId,
          })
          .catch(() => {
            toast.error("Changes could not be saved.");
          });
      }}
      defaultValue={issue.assignedToUserId || "unassigned"}
    >
      <Select.Trigger placeholder="Assign..." />
      <Select.Content>
        <Select.Group>
          <Select.Label>Suggustions</Select.Label>
          <Select.Item value="unassigned">Unassigned</Select.Item>
          {users?.map((user) => (
            <Select.Item key={user.id} value={user.id}>
              {user.name}
            </Select.Item>
          ))}
        </Select.Group>
      </Select.Content>
    </Select.Root>
  );
}

export default Assigneeselect;
