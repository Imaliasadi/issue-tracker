import prisma from "@/app/lib/prisma";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import delay from "delay";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import StatusSelect from "./StatusSelect";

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
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Box>
        <IssueDetails issue={issue} />
      </Box>
      <Box>
        <Flex direction="column" gap="4" maxWidth="12rem">
          <StatusSelect issueId={issue.id} currentStatus={issue.status} />
          <EditIssueButton issueId={issue.id} />
        </Flex>
      </Box>
    </Grid>
  );
}

export default page;
