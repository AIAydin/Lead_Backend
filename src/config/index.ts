export const siteConfig = {
  name: "CampaignHub",
  description: "Open-source marketing campaign management platform",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og.png",
  links: {
    github: "https://github.com/your-org/campaignhub",
    docs: "/docs",
  },
};

export const navigationConfig = {
  mainNav: [
    { title: "Dashboard", href: "/dashboard" },
    { title: "Campaigns", href: "/campaigns" },
    { title: "Email", href: "/email" },
    { title: "Social", href: "/social" },
    { title: "Contacts", href: "/contacts" },
    { title: "Analytics", href: "/analytics" },
  ],
  sidebarNav: [
    {
      title: "Overview",
      items: [
        { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
        { title: "Analytics", href: "/analytics", icon: "BarChart3" },
      ],
    },
    {
      title: "Campaigns",
      items: [
        { title: "All Campaigns", href: "/campaigns", icon: "Megaphone" },
        { title: "Email Campaigns", href: "/email", icon: "Mail" },
        { title: "Social Media", href: "/social", icon: "Share2" },
      ],
    },
    {
      title: "Audience",
      items: [
        { title: "Contacts", href: "/contacts", icon: "Users" },
        { title: "Segments", href: "/contacts/segments", icon: "Filter" },
      ],
    },
    {
      title: "Settings",
      items: [
        { title: "Integrations", href: "/integrations", icon: "Plug" },
        { title: "Settings", href: "/settings", icon: "Settings" },
        { title: "API Keys", href: "/settings/api-keys", icon: "Key" },
      ],
    },
  ],
};

export const platformConfig = {
  social: [
    { id: "LINKEDIN", name: "LinkedIn", color: "#0A66C2" },
    { id: "INSTAGRAM", name: "Instagram", color: "#E4405F" },
    { id: "TWITTER", name: "X (Twitter)", color: "#000000" },
    { id: "FACEBOOK", name: "Facebook", color: "#1877F2" },
    { id: "TIKTOK", name: "TikTok", color: "#000000" },
    { id: "YOUTUBE", name: "YouTube", color: "#FF0000" },
    { id: "PINTEREST", name: "Pinterest", color: "#BD081C" },
  ],
  integrations: [
    { id: "RESEND", name: "Resend", category: "email", description: "Email delivery service" },
    { id: "SENDGRID", name: "SendGrid", category: "email", description: "Email delivery platform" },
    { id: "MAILCHIMP", name: "Mailchimp", category: "email", description: "Email marketing platform" },
    { id: "HUBSPOT", name: "HubSpot", category: "crm", description: "CRM and marketing automation" },
    { id: "SALESFORCE", name: "Salesforce", category: "crm", description: "Enterprise CRM platform" },
    { id: "GOOGLE_ANALYTICS", name: "Google Analytics", category: "analytics", description: "Web analytics service" },
    { id: "STRIPE", name: "Stripe", category: "payment", description: "Payment processing" },
    { id: "SHOPIFY", name: "Shopify", category: "ecommerce", description: "E-commerce platform" },
    { id: "SLACK", name: "Slack", category: "communication", description: "Team communication" },
    { id: "ZAPIER", name: "Zapier", category: "automation", description: "Workflow automation" },
  ],
};

export const campaignTypes = [
  { id: "EMAIL", name: "Email", description: "Email marketing campaigns" },
  { id: "SOCIAL", name: "Social Media", description: "Social media content campaigns" },
  { id: "MULTI_CHANNEL", name: "Multi-Channel", description: "Cross-platform campaigns" },
  { id: "PAID_ADS", name: "Paid Advertising", description: "Paid ad campaigns" },
  { id: "CONTENT", name: "Content", description: "Content marketing campaigns" },
  { id: "EVENT", name: "Event", description: "Event-based campaigns" },
];

export const campaignStatuses = [
  { id: "DRAFT", name: "Draft", color: "gray" },
  { id: "SCHEDULED", name: "Scheduled", color: "purple" },
  { id: "ACTIVE", name: "Active", color: "green" },
  { id: "PAUSED", name: "Paused", color: "yellow" },
  { id: "COMPLETED", name: "Completed", color: "blue" },
  { id: "ARCHIVED", name: "Archived", color: "gray" },
];
