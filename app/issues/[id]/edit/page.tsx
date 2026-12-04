import prisma from "@/prisma/seed";
import IssueForm from "../../_components/IssueForm";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

async function EditIssuePage({ params }: Props) {
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt((await params).id) },
  });

  if (!issue) return notFound();
  return <IssueForm issue={issue} />;
}
export default EditIssuePage;
