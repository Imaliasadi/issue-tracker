import prisma from "@/app/lib/prisma";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import delay from "delay";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import StatusSelect from "./StatusSelect";
import DeleteIssueButton from "./DeleteIssueButton";

interface Props {
  params: Promise<{ id: string }>;
}

async function page({ params }: Props) {
  const { id } = await params;
  await delay(2000);

  if (!Number.isInteger(Number(id))) notFound();
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue) notFound();

  return (
    <Grid columns={{ initial: "1", md: "5" }} gap="5">
      <Box className="lg:col-span-3">
        <IssueDetails issue={issue} />
      </Box>
      <Box>
        <Flex direction="column" gap="4" maxWidth="12rem">
          <StatusSelect issueId={issue.id} currentStatus={issue.status} />
          <Flex gap="4" direction="column">
            <EditIssueButton issueId={issue.id} />
            <DeleteIssueButton issueId={issue.id} />
          </Flex>
        </Flex>
      </Box>
    </Grid>
  );
}

export default page;
