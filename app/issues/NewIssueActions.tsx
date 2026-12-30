import { Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import React, { Suspense } from "react";
import IssueStatusFilter from "../IssueStatusFilter";

function NewIssueActions() {
  return (
    <Flex mb="5" justify="between">
      <Suspense fallback={null}>
        <IssueStatusFilter />
      </Suspense>
      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </Flex>
  );
}

export default NewIssueActions;
