"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Edit, Trash2, Play, Pause, BarChart3 } from "lucide-react";
import { PageHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate, formatCurrency } from "@/lib/utils";

const mockCampaign = {
  id: "1",
  name: "Summer Sale 2024",
  description: "Annual summer promotion with discounts across all product categories. Targeting existing customers and new leads.",
  type: "EMAIL",
  status: "ACTIVE",
  budget: 5000,
  currency: "USD",
  startDate: new Date("2024-06-01"),
  endDate: new Date("2024-08-31"),
  tags: ["promotion", "summer", "discount"],
  createdAt: new Date("2024-05-15"),
  updatedAt: new Date("2024-06-01"),
  analytics: {
    impressions: 45000,
    clicks: 3200,
    conversions: 285,
    revenue: 14250,
    spent: 2100,
  },
};

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  ACTIVE: "success",
  PAUSED: "warning",
  COMPLETED: "default",
  ARCHIVED: "secondary",
};

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaign = mockCampaign;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <PageHeader
          title={campaign.name}
          description={campaign.description}
          actions={
            <div className="flex gap-2">
              {campaign.status === "ACTIVE" ? (
                <Button variant="outline">
                  <Pause className="mr-2 h-4 w-4" />
                  Pause
                </Button>
              ) : (
                <Button variant="outline">
                  <Play className="mr-2 h-4 w-4" />
                  Activate
                </Button>
              )}
              <Link href={`/campaigns/${params.id}/edit`}>
                <Button variant="outline">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </div>
          }
        />
      </div>

      <div className="flex items-center gap-4">
        <Badge variant={statusVariant[campaign.status]}>{campaign.status.toLowerCase()}</Badge>
        <span className="text-sm text-neutral-500">
          {campaign.type} Campaign
        </span>
        {campaign.startDate && campaign.endDate && (
          <span className="text-sm text-neutral-500">
            {formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}
          </span>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(campaign.budget || 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Impressions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.impressions.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Clicks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.clicks.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Conversions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.conversions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(campaign.analytics.revenue)}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-neutral-500">Type</p>
                  <p>{campaign.type}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Status</p>
                  <p className="capitalize">{campaign.status.toLowerCase()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Start Date</p>
                  <p>{campaign.startDate ? formatDate(campaign.startDate) : "Not set"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">End Date</p>
                  <p>{campaign.endDate ? formatDate(campaign.endDate) : "Not set"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Created</p>
                  <p>{formatDate(campaign.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Last Updated</p>
                  <p>{formatDate(campaign.updatedAt)}</p>
                </div>
              </div>
              {campaign.tags.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-2">Tags</p>
                  <div className="flex gap-2">
                    {campaign.tags.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performance Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Click-through Rate</p>
                  <p className="text-2xl font-bold">
                    {((campaign.analytics.clicks / campaign.analytics.impressions) * 100).toFixed(2)}%
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Conversion Rate</p>
                  <p className="text-2xl font-bold">
                    {((campaign.analytics.conversions / campaign.analytics.clicks) * 100).toFixed(2)}%
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Cost per Click</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(campaign.analytics.spent / campaign.analytics.clicks)}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Return on Investment</p>
                  <p className="text-2xl font-bold text-green-600">
                    {(((campaign.analytics.revenue - campaign.analytics.spent) / campaign.analytics.spent) * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Content</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-500">Campaign content and assets will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-500">Campaign settings and configuration options.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
