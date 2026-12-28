import { z } from "zod";

export const topics = ["A role or internship", "A project", "A partnership", "Something else"] as const;

/** Shared by the form and the server. The server's check is the one that counts. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Use 80 characters or fewer").regex(/^[^\r\n]*$/, "Enter your name on one line"),
  email: z.email("Enter an email address like name@example.com").max(200, "Use 200 characters or fewer"),
  topic: z.enum(topics, "Choose a topic"),
  message: z.string().trim().min(20, "Write at least 20 characters").max(4000, "Use 4,000 characters or fewer"),
});

export type ContactField = keyof z.infer<typeof contactSchema>;
export type FieldErrors = Partial<Record<ContactField, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactField;
    errors[field] ??= issue.message;
  }
  return errors;
}
