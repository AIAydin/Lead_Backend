import { z } from "zod";

export const campaignCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
  type: z.enum(["EMAIL", "SOCIAL", "MULTI_CHANNEL", "PAID_ADS", "CONTENT", "EVENT"]),
  status: z.enum(["DRAFT", "SCHEDULED", "ACTIVE", "PAUSED", "COMPLETED", "ARCHIVED"]).optional(),
  budget: z.number().positive().optional(),
  currency: z.string().length(3).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  goals: z.record(z.string(), z.unknown()).optional(),
  tags: z.array(z.string()).optional(),
});

export const campaignUpdateSchema = campaignCreateSchema.partial();

export type CampaignCreateInput = z.infer<typeof campaignCreateSchema>;
export type CampaignUpdateInput = z.infer<typeof campaignUpdateSchema>;

export const emailCampaignCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  subject: z.string().min(1, "Subject is required").max(200),
  previewText: z.string().max(200).optional(),
  content: z.string().min(1, "Content is required"),
  templateId: z.string().optional(),
  fromName: z.string().max(100).optional(),
  fromEmail: z.string().email().optional(),
  replyTo: z.string().email().optional(),
  audienceId: z.string().optional(),
  campaignId: z.string().optional(),
  scheduledAt: z.string().datetime().optional(),
});

export const emailCampaignUpdateSchema = emailCampaignCreateSchema.partial();

export type EmailCampaignCreateInput = z.infer<typeof emailCampaignCreateSchema>;
export type EmailCampaignUpdateInput = z.infer<typeof emailCampaignUpdateSchema>;

export const socialPostCreateSchema = z.object({
  content: z.string().min(1, "Content is required").max(2000),
  mediaUrls: z.array(z.string().url()).optional(),
  platforms: z.array(z.enum(["LINKEDIN", "INSTAGRAM", "TWITTER", "FACEBOOK", "TIKTOK", "YOUTUBE", "PINTEREST"])).min(1, "Select at least one platform"),
  campaignId: z.string().optional(),
  scheduledAt: z.string().datetime().optional(),
});

export const socialPostUpdateSchema = socialPostCreateSchema.partial();

export type SocialPostCreateInput = z.infer<typeof socialPostCreateSchema>;
export type SocialPostUpdateInput = z.infer<typeof socialPostUpdateSchema>;

export const contactCreateSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().max(50).optional(),
  lastName: z.string().max(50).optional(),
  phone: z.string().max(20).optional(),
  company: z.string().max(100).optional(),
  jobTitle: z.string().max(100).optional(),
  source: z.string().max(50).optional(),
  tags: z.array(z.string()).optional(),
  customFields: z.record(z.string(), z.unknown()).optional(),
});

export const contactUpdateSchema = contactCreateSchema.partial();

export const contactImportSchema = z.object({
  contacts: z.array(contactCreateSchema),
  audienceId: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export type ContactCreateInput = z.infer<typeof contactCreateSchema>;
export type ContactUpdateInput = z.infer<typeof contactUpdateSchema>;
export type ContactImportInput = z.infer<typeof contactImportSchema>;

export const audienceCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
  type: z.enum(["STATIC", "DYNAMIC", "IMPORTED"]).optional(),
  rules: z.record(z.string(), z.unknown()).optional(),
});

export const audienceUpdateSchema = audienceCreateSchema.partial();

export type AudienceCreateInput = z.infer<typeof audienceCreateSchema>;
export type AudienceUpdateInput = z.infer<typeof audienceUpdateSchema>;

export const integrationConnectSchema = z.object({
  platform: z.enum([
    "LINKEDIN", "INSTAGRAM", "TWITTER", "FACEBOOK", "TIKTOK", "YOUTUBE", "PINTEREST",
    "MAILCHIMP", "SENDGRID", "RESEND", "HUBSPOT", "SALESFORCE", "GOOGLE_ANALYTICS",
    "STRIPE", "SHOPIFY", "WORDPRESS", "SLACK", "ZAPIER"
  ]),
  name: z.string().min(1, "Name is required").max(100),
  credentials: z.record(z.string(), z.unknown()).optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
});

export type IntegrationConnectInput = z.infer<typeof integrationConnectSchema>;

export const organizationCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  slug: z.string().min(1).max(50).regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
  website: z.string().url().optional().or(z.literal("")),
  industry: z.string().max(50).optional(),
  size: z.string().max(20).optional(),
});

export const organizationUpdateSchema = organizationCreateSchema.partial();

export type OrganizationCreateInput = z.infer<typeof organizationCreateSchema>;
export type OrganizationUpdateInput = z.infer<typeof organizationUpdateSchema>;

export const apiKeyCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  permissions: z.array(z.string()).optional(),
  expiresAt: z.string().datetime().optional(),
});

export type ApiKeyCreateInput = z.infer<typeof apiKeyCreateSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
