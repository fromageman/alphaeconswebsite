import { z } from "zod";

export const roleOptions = ["Student", "Sibling", "Parent"] as const;
export const channelOptions = ["Telegram", "WhatsApp"] as const;
export const yearOptions = ["JC1", "JC2", "JC3", "Sec 4", "Others"] as const;
export const subjectOptions = ["H1 Economics", "H2 Economics"] as const;
export const sourceOptions = [
  "Word of mouth",
  "Flyers",
  "Referral from current / ex-student",
  "Instagram",
  "TikTok",
  "小红书 / RedNote",
  "Others",
] as const;

export const signupSchema = z.object({
  role: z.enum(roleOptions),
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "That doesn't look like a valid email."),
  phone: z
    .string()
    .trim()
    .refine((value) => value.replace(/\D/g, "").length >= 8, {
      message: "Please enter at least 8 digits.",
    }),
  channel: z.enum(channelOptions),
  year: z.enum(yearOptions),
  school: z.string().trim().min(2, "Please tell us your school."),
  subject: z.enum(subjectOptions),
  source: z.enum(sourceOptions),
  website: z.string().optional(),
});

export type SignupPayload = z.infer<typeof signupSchema>;

export type SignupFieldId = Exclude<keyof SignupPayload, "website">;

export function validateSignupField(id: SignupFieldId, value: unknown): string | null {
  if (
    ["role", "channel", "year", "subject", "source"].includes(id) &&
    (value === undefined || value === null || value === "")
  ) {
    return "Pick one to continue.";
  }

  const result = signupSchema.shape[id].safeParse(value);

  if (result.success) return null;
  return result.error.issues[0]?.message ?? "This is required.";
}
