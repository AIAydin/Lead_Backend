import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  return NextResponse.json({
    overview: {
      totalCampaigns: 24,
      activeCampaigns: 8,
      totalContacts: 8432,
      emailsSent: 45230,
      engagementRate: 4.8,
    },
    performance: {
      impressions: 1200000,
      clicks: 48500,
      conversions: 3490,
      revenue: 116000,
    },
    trends: [
      { date: "2024-01-01", impressions: 35000, clicks: 1400, conversions: 98 },
      { date: "2024-02-01", impressions: 42000, clicks: 1800, conversions: 126 },
      { date: "2024-03-01", impressions: 55000, clicks: 2200, conversions: 165 },
      { date: "2024-04-01", impressions: 48000, clicks: 1950, conversions: 142 },
    ],
    topCampaigns: [
      { id: "1", name: "Summer Sale", conversions: 1250, revenue: 45000 },
      { id: "2", name: "Product Launch", conversions: 890, revenue: 32000 },
      { id: "3", name: "Newsletter", conversions: 650, revenue: 18500 },
    ],
    period: {
      from: thirtyDaysAgo.toISOString(),
      to: now.toISOString(),
    },
  });
}
