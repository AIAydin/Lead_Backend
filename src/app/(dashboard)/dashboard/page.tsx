"use client";

import { Users, Mail, Megaphone, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared";
import { StatsCard, OverviewChart, RecentCampaigns } from "@/components/dashboard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const mockStats = {
  totalCampaigns: 24,
  campaignsChange: 12.5,
  totalContacts: 8432,
  contactsChange: 8.2,
  emailsSent: 45230,
  emailsChange: 23.1,
  engagementRate: 4.8,
  engagementChange: -2.3,
};

const mockChartData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Apr", value: 4500 },
  { name: "May", value: 6000 },
  { name: "Jun", value: 5500 },
  { name: "Jul", value: 7000 },
];

const mockCampaigns = [
  {
    id: "1",
    name: "Summer Sale 2024",
    type: "Email",
    status: "ACTIVE",
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "2",
    name: "Product Launch - Q1",
    type: "Multi-Channel",
    status: "SCHEDULED",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "3",
    name: "Newsletter March",
    type: "Email",
    status: "COMPLETED",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "4",
    name: "Social Media Blitz",
    type: "Social",
    status: "DRAFT",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your campaigns."
        actions={
          <Link href="/campaigns/new">
            <Button>Create Campaign</Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Campaigns"
          value={mockStats.totalCampaigns}
          change={mockStats.campaignsChange}
          changeLabel="vs last month"
          icon={<Megaphone className="h-5 w-5" />}
        />
        <StatsCard
          title="Total Contacts"
          value={mockStats.totalContacts.toLocaleString()}
          change={mockStats.contactsChange}
          changeLabel="vs last month"
          icon={<Users className="h-5 w-5" />}
        />
        <StatsCard
          title="Emails Sent"
          value={mockStats.emailsSent.toLocaleString()}
          change={mockStats.emailsChange}
          changeLabel="vs last month"
          icon={<Mail className="h-5 w-5" />}
        />
        <StatsCard
          title="Engagement Rate"
          value={`${mockStats.engagementRate}%`}
          change={mockStats.engagementChange}
          changeLabel="vs last month"
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <OverviewChart data={mockChartData} title="Campaign Performance" />
        <RecentCampaigns campaigns={mockCampaigns} />
      </div>
    </div>
  );
}
