export type CampaignType =
  | "EMAIL"
  | "SOCIAL"
  | "MULTI_CHANNEL"
  | "PAID_ADS"
  | "CONTENT"
  | "EVENT";

export type CampaignStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "ACTIVE"
  | "PAUSED"
  | "COMPLETED"
  | "ARCHIVED";

export type EmailCampaignStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "SENDING"
  | "SENT"
  | "FAILED"
  | "CANCELLED";

export type SocialPlatform =
  | "LINKEDIN"
  | "INSTAGRAM"
  | "TWITTER"
  | "FACEBOOK"
  | "TIKTOK"
  | "YOUTUBE"
  | "PINTEREST";

export type SocialPostStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "PUBLISHING"
  | "PUBLISHED"
  | "FAILED"
  | "DELETED";

export type ContactStatus =
  | "ACTIVE"
  | "UNSUBSCRIBED"
  | "BOUNCED"
  | "COMPLAINED"
  | "INACTIVE";

export type IntegrationStatus =
  | "CONNECTED"
  | "DISCONNECTED"
  | "ERROR"
  | "PENDING";

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  type: CampaignType;
  status: CampaignStatus;
  budget?: number;
  currency: string;
  startDate?: Date;
  endDate?: Date;
  goals?: Record<string, unknown>;
  tags: string[];
  organizationId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  previewText?: string;
  content: string;
  templateId?: string;
  status: EmailCampaignStatus;
  scheduledAt?: Date;
  sentAt?: Date;
  fromName?: string;
  fromEmail?: string;
  replyTo?: string;
  organizationId: string;
  campaignId?: string;
  createdById: string;
  audienceId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SocialPost {
  id: string;
  content: string;
  mediaUrls: string[];
  platforms: SocialPlatform[];
  status: SocialPostStatus;
  scheduledAt?: Date;
  publishedAt?: Date;
  organizationId: string;
  campaignId?: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Contact {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  source?: string;
  status: ContactStatus;
  tags: string[];
  customFields?: Record<string, unknown>;
  subscribedAt: Date;
  unsubscribedAt?: Date;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Audience {
  id: string;
  name: string;
  description?: string;
  type: "STATIC" | "DYNAMIC" | "IMPORTED";
  rules?: Record<string, unknown>;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Integration {
  id: string;
  platform: string;
  name: string;
  status: IntegrationStatus;
  credentials?: Record<string, unknown>;
  settings?: Record<string, unknown>;
  lastSyncAt?: Date;
  error?: string;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  website?: string;
  industry?: string;
  size?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  name?: string;
  email: string;
  emailVerified?: Date;
  image?: string;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  prefix: string;
  permissions: string[];
  lastUsedAt?: Date;
  expiresAt?: Date;
  organizationId: string;
  createdById: string;
  createdAt: Date;
  revokedAt?: Date;
}

export interface AnalyticsOverview {
  totalCampaigns: number;
  activeCampaigns: number;
  totalContacts: number;
  emailsSent: number;
  engagementRate: number;
}

export interface CampaignAnalytics {
  id: string;
  campaignId: string;
  date: Date;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
  engagement: number;
  reach: number;
}
