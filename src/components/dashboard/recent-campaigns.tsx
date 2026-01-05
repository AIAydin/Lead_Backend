"use client";

import Link from "next/link";
import { formatRelativeTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  type: string;
  status: string;
  updatedAt: Date | string;
}

interface RecentCampaignsProps {
  campaigns: Campaign[];
  className?: string;
}

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  ACTIVE: "success",
  PAUSED: "warning",
  COMPLETED: "default",
  ARCHIVED: "secondary",
};

export function RecentCampaigns({ campaigns, className }: RecentCampaignsProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Campaigns</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/campaigns">
            View all
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {campaigns.length === 0 ? (
          <div className="flex h-32 items-center justify-center text-sm text-neutral-500">
            No campaigns yet. Create your first campaign to get started.
          </div>
        ) : (
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="flex items-center justify-between rounded-lg border border-neutral-100 p-4 transition-colors hover:bg-neutral-50"
              >
                <div className="space-y-1">
                  <Link
                    href={`/campaigns/${campaign.id}`}
                    className="font-medium hover:underline"
                  >
                    {campaign.name}
                  </Link>
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <span>{campaign.type}</span>
                    <span>-</span>
                    <span>{formatRelativeTime(campaign.updatedAt)}</span>
                  </div>
                </div>
                <Badge variant={statusVariant[campaign.status] || "secondary"}>
                  {campaign.status.toLowerCase()}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
