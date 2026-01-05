export interface SocialPlatformConfig {
  id: string;
  name: string;
  authUrl: string;
  scopes: string[];
  maxCharacters?: number;
  supportsMedia: boolean;
  supportsScheduling: boolean;
}

export const platformConfigs: Record<string, SocialPlatformConfig> = {
  LINKEDIN: {
    id: "LINKEDIN",
    name: "LinkedIn",
    authUrl: "https://www.linkedin.com/oauth/v2/authorization",
    scopes: ["r_liteprofile", "w_member_social"],
    maxCharacters: 3000,
    supportsMedia: true,
    supportsScheduling: true,
  },
  INSTAGRAM: {
    id: "INSTAGRAM",
    name: "Instagram",
    authUrl: "https://api.instagram.com/oauth/authorize",
    scopes: ["instagram_basic", "instagram_content_publish"],
    maxCharacters: 2200,
    supportsMedia: true,
    supportsScheduling: true,
  },
  TWITTER: {
    id: "TWITTER",
    name: "Twitter/X",
    authUrl: "https://twitter.com/i/oauth2/authorize",
    scopes: ["tweet.read", "tweet.write", "users.read"],
    maxCharacters: 280,
    supportsMedia: true,
    supportsScheduling: true,
  },
  FACEBOOK: {
    id: "FACEBOOK",
    name: "Facebook",
    authUrl: "https://www.facebook.com/v18.0/dialog/oauth",
    scopes: ["pages_manage_posts", "pages_read_engagement"],
    maxCharacters: 63206,
    supportsMedia: true,
    supportsScheduling: true,
  },
  TIKTOK: {
    id: "TIKTOK",
    name: "TikTok",
    authUrl: "https://www.tiktok.com/auth/authorize",
    scopes: ["user.info.basic", "video.upload"],
    supportsMedia: true,
    supportsScheduling: false,
  },
};

export interface PublishResult {
  success: boolean;
  platformPostId?: string;
  error?: string;
  publishedAt?: Date;
}

export interface SocialClient {
  platform: string;
  publish(content: string, mediaUrls?: string[]): Promise<PublishResult>;
  getAnalytics(postId: string): Promise<Record<string, number>>;
}

export class LinkedInClient implements SocialClient {
  platform = "LINKEDIN";
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async publish(content: string, mediaUrls?: string[]): Promise<PublishResult> {
    try {
      console.log(`Publishing to LinkedIn: ${content.substring(0, 50)}...`);
      return {
        success: true,
        platformPostId: `li_${Date.now()}`,
        publishedAt: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async getAnalytics(postId: string): Promise<Record<string, number>> {
    return {
      impressions: 0,
      likes: 0,
      comments: 0,
      shares: 0,
    };
  }
}

export class TwitterClient implements SocialClient {
  platform = "TWITTER";
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async publish(content: string, mediaUrls?: string[]): Promise<PublishResult> {
    try {
      if (content.length > 280) {
        return {
          success: false,
          error: "Tweet exceeds 280 characters",
        };
      }
      console.log(`Publishing to Twitter: ${content}`);
      return {
        success: true,
        platformPostId: `tw_${Date.now()}`,
        publishedAt: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async getAnalytics(postId: string): Promise<Record<string, number>> {
    return {
      impressions: 0,
      likes: 0,
      retweets: 0,
      replies: 0,
    };
  }
}

export class InstagramClient implements SocialClient {
  platform = "INSTAGRAM";
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async publish(content: string, mediaUrls?: string[]): Promise<PublishResult> {
    try {
      if (!mediaUrls || mediaUrls.length === 0) {
        return {
          success: false,
          error: "Instagram posts require at least one image",
        };
      }
      console.log(`Publishing to Instagram with ${mediaUrls.length} media`);
      return {
        success: true,
        platformPostId: `ig_${Date.now()}`,
        publishedAt: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async getAnalytics(postId: string): Promise<Record<string, number>> {
    return {
      impressions: 0,
      reach: 0,
      likes: 0,
      comments: 0,
      saves: 0,
    };
  }
}

export function createSocialClient(
  platform: string,
  accessToken: string
): SocialClient | null {
  switch (platform) {
    case "LINKEDIN":
      return new LinkedInClient(accessToken);
    case "TWITTER":
      return new TwitterClient(accessToken);
    case "INSTAGRAM":
      return new InstagramClient(accessToken);
    default:
      return null;
  }
}

export function getOAuthUrl(platform: string, redirectUri: string, state: string): string {
  const config = platformConfigs[platform];
  if (!config) {
    throw new Error(`Unknown platform: ${platform}`);
  }

  const params = new URLSearchParams({
    response_type: "code",
    redirect_uri: redirectUri,
    scope: config.scopes.join(" "),
    state,
  });

  return `${config.authUrl}?${params.toString()}`;
}
