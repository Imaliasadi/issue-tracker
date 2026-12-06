import { z } from "zod";
import { Status } from "./generated/prisma/enums";

export const IssueSchema = z.object({
  title: z.string().min(1, "Title is required.").max(255),
  description: z.string().min(1, "Description is required."),
});

export const issueFormSchema = IssueSchema.extend({
  status: z.enum(Status).optional(),
});

export const patchIssueSchema = z.object({
  title: z.string().min(1, "Title is required.").max(255).optional(),
  description: z.string().min(1, "Description is required.").optional(),
  status: z.enum(Status).optional(),
});
