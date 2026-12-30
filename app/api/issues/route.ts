import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { IssueSchema } from "../../validationSchema";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({}, { status: 401 });
  const body = await request.json();
  const validation = IssueSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(z.treeifyError(validation.error), { status: 400 });
  }

  const newIssue = await prisma.issue.create({
    data: { ...validation.data, updatedAt: new Date() },
  });

  return NextResponse.json(newIssue, { status: 201 });
}
