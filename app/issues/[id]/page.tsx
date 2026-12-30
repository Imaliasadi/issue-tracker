import prisma from "@/app/lib/prisma";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import StatusSelect from "./StatusSelect";
import DeleteIssueButton from "./DeleteIssueButton";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import Assigneeselect from "./Assigneeselect";
import { io } from "next/cache";

export const instant = false;

interface Props {
  params: Promise<{ id: string }>;
}

async function page({ params }: Props) {
  await io();
  const session = await getServerSession(authOptions);
  const { id } = await params;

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
      {session && (
        <Box>
          <Flex direction="column" gap="4" maxWidth="12rem">
            <Assigneeselect issue={issue} />
            <StatusSelect issueId={issue.id} currentStatus={issue.status} />
            <Flex gap="4" direction="column">
              <EditIssueButton issueId={issue.id} />
              <DeleteIssueButton issueId={issue.id} />
            </Flex>
          </Flex>
        </Box>
      )}
    </Grid>
  );
}
export async function generateMetadata({ params }: Props) {
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt((await params).id) },
  });

  return {
    title: issue?.title,
    description: "Details of issue:" + issue?.id,
  };
}

export default page;
