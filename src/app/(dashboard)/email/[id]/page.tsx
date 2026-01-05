"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Edit, Trash2, Send, Copy, BarChart3 } from "lucide-react";
import { PageHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate, formatDateTime } from "@/lib/utils";

const mockEmailCampaign = {
  id: "1",
  name: "Welcome Series - Day 1",
  subject: "Welcome to CampaignHub!",
  previewText: "Get started with your first campaign",
  content: "<h1>Welcome!</h1><p>Thank you for joining us...</p>",
  status: "SENT",
  fromName: "CampaignHub Team",
  fromEmail: "hello@campaignhub.com",
  replyTo: "support@campaignhub.com",
  sentAt: new Date("2024-03-15T10:00:00"),
  scheduledAt: null,
  createdAt: new Date("2024-03-10"),
  updatedAt: new Date("2024-03-15"),
  analytics: {
    sent: 5420,
    delivered: 5380,
    opened: 2450,
    clicked: 685,
    bounced: 40,
    unsubscribed: 12,
  },
};

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  SENDING: "default",
  SENT: "success",
  FAILED: "destructive",
  CANCELLED: "secondary",
};

export default function EmailCampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaign = mockEmailCampaign;

  const openRate = ((campaign.analytics.opened / campaign.analytics.delivered) * 100).toFixed(1);
  const clickRate = ((campaign.analytics.clicked / campaign.analytics.opened) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <PageHeader
          title={campaign.name}
          description={`Subject: ${campaign.subject}`}
          actions={
            <div className="flex gap-2">
              {campaign.status === "DRAFT" && (
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Send Now
                </Button>
              )}
              <Button variant="outline">
                <Copy className="mr-2 h-4 w-4" />
                Duplicate
              </Button>
              <Link href={`/email/${params.id}/edit`}>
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
        {campaign.sentAt && (
          <span className="text-sm text-neutral-500">
            Sent on {formatDateTime(campaign.sentAt)}
          </span>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Sent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.sent.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.delivered.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Opened</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.opened.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{openRate}% open rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Clicked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.clicked.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{clickRate}% click rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Bounced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.bounced}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">Unsubscribed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.analytics.unsubscribed}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="details" className="space-y-4">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-neutral-500">From Name</p>
                  <p>{campaign.fromName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">From Email</p>
                  <p>{campaign.fromEmail}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Reply-To</p>
                  <p>{campaign.replyTo}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Preview Text</p>
                  <p>{campaign.previewText || "Not set"}</p>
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
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-4">
                <div dangerouslySetInnerHTML={{ __html: campaign.content }} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Detailed Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Delivery Rate</p>
                  <p className="text-2xl font-bold">
                    {((campaign.analytics.delivered / campaign.analytics.sent) * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Open Rate</p>
                  <p className="text-2xl font-bold">{openRate}%</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Click-to-Open Rate</p>
                  <p className="text-2xl font-bold">{clickRate}%</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-neutral-500">Bounce Rate</p>
                  <p className="text-2xl font-bold">
                    {((campaign.analytics.bounced / campaign.analytics.sent) * 100).toFixed(2)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
