import { patchIssueSchema } from "@/app/validationSchema";
import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import delay from "delay";
import authOptions from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({}, { status: 401 });
  const body = await request.json();
  const validation = patchIssueSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(z.treeifyError(validation.error), { status: 400 });

  const { title, description, status, assignedToUserId } = validation.data;
  if (
    title === undefined &&
    description === undefined &&
    status === undefined &&
    assignedToUserId === undefined
  ) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  const { id } = await params;
  const issueId = Number(id);
  if (!Number.isInteger(issueId))
    return NextResponse.json({ error: "Invalid issue id" }, { status: 400 });

  if (assignedToUserId) {
    const user = await prisma.user.findUnique({ where: { id: assignedToUserId } });
    if (!user) return NextResponse.json({ error: "Invalid user" }, { status: 400 });
  }
  const issue = await prisma.issue.findUnique({
    where: { id: issueId },
  });
  if (!issue) return NextResponse.json({ error: "Invalid request" }, { status: 404 });

  const updatedIssue = await prisma.issue.update({
    where: { id: issue.id },
    data: {
      title,
      description,
      status,
      assignedToUserId,
    },
  });
  return NextResponse.json(updatedIssue);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({}, { status: 401 });
  await delay(1000);
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt((await params).id) },
  });
  if (!issue) return NextResponse.json({ error: "Invalid request" }, { status: 404 });
  await prisma.issue.delete({
    where: { id: issue.id },
  });

  return NextResponse.json({});
}
