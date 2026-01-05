export interface EmailRecipient {
  email: string;
  name?: string;
  data?: Record<string, string>;
}

export interface EmailOptions {
  from: {
    email: string;
    name?: string;
  };
  to: EmailRecipient[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: string[];
}

export interface SendResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export interface EmailProvider {
  name: string;
  send(options: EmailOptions): Promise<SendResult>;
  sendBatch(options: EmailOptions[]): Promise<SendResult[]>;
}

export class ResendProvider implements EmailProvider {
  name = "resend";
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async send(options: EmailOptions): Promise<SendResult> {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: options.from.name
            ? `${options.from.name} <${options.from.email}>`
            : options.from.email,
          to: options.to.map((r) => r.email),
          subject: options.subject,
          html: options.html,
          text: options.text,
          reply_to: options.replyTo,
          tags: options.tags?.map((tag) => ({ name: tag, value: "true" })),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return {
          success: false,
          error: error.message || "Failed to send email",
        };
      }

      const data = await response.json();
      return {
        success: true,
        messageId: data.id,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async sendBatch(optionsList: EmailOptions[]): Promise<SendResult[]> {
    return Promise.all(optionsList.map((options) => this.send(options)));
  }
}

export function createEmailProvider(
  provider: string,
  apiKey: string
): EmailProvider | null {
  switch (provider.toLowerCase()) {
    case "resend":
      return new ResendProvider(apiKey);
    default:
      return null;
  }
}

export function interpolateTemplate(
  template: string,
  data: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] || match;
  });
}

export function generatePlainText(html: string): string {
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
