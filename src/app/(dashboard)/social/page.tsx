"use client";

import * as React from "react";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, ArrowUpDown, Calendar } from "lucide-react";
import { PageHeader, DataTable } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDateTime } from "@/lib/utils";

interface SocialPost {
  id: string;
  content: string;
  platforms: string[];
  status: string;
  scheduledAt: Date | null;
  publishedAt: Date | null;
  likes: number;
  comments: number;
  shares: number;
}

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  PUBLISHING: "default",
  PUBLISHED: "success",
  FAILED: "destructive",
  DELETED: "secondary",
};

const platformColors: Record<string, string> = {
  LINKEDIN: "bg-blue-600",
  INSTAGRAM: "bg-pink-500",
  TWITTER: "bg-black",
  FACEBOOK: "bg-blue-500",
  TIKTOK: "bg-black",
};

const columns: ColumnDef<SocialPost>[] = [
  {
    accessorKey: "content",
    header: "Content",
    cell: ({ row }) => (
      <div className="max-w-[300px]">
        <p className="truncate text-sm">{row.getValue("content")}</p>
      </div>
    ),
  },
  {
    accessorKey: "platforms",
    header: "Platforms",
    cell: ({ row }) => {
      const platforms = row.getValue<string[]>("platforms");
      return (
        <div className="flex gap-1">
          {platforms.map((platform) => (
            <div
              key={platform}
              className={`h-2 w-2 rounded-full ${platformColors[platform] || "bg-gray-400"}`}
              title={platform}
            />
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<string>("status");
      return (
        <Badge variant={statusVariant[status] || "secondary"}>
          {status.toLowerCase()}
        </Badge>
      );
    },
  },
  {
    accessorKey: "scheduledAt",
    header: "Scheduled",
    cell: ({ row }) => {
      const date = row.getValue<Date | null>("scheduledAt");
      return date ? formatDateTime(date) : "-";
    },
  },
  {
    accessorKey: "likes",
    header: "Engagement",
    cell: ({ row }) => {
      const post = row.original;
      if (post.status !== "PUBLISHED") return "-";
      return (
        <div className="flex gap-3 text-sm text-neutral-500">
          <span>{post.likes} likes</span>
          <span>{post.comments} comments</span>
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const post = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href={`/social/${post.id}`}>View details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/social/${post.id}/edit`}>Edit</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const mockPosts: SocialPost[] = [
  {
    id: "1",
    content: "Excited to announce our new feature! Check it out and let us know what you think.",
    platforms: ["LINKEDIN", "TWITTER"],
    status: "PUBLISHED",
    scheduledAt: null,
    publishedAt: new Date("2024-04-01T10:00:00"),
    likes: 245,
    comments: 32,
    shares: 18,
  },
  {
    id: "2",
    content: "Behind the scenes of our latest product photoshoot. Coming soon!",
    platforms: ["INSTAGRAM"],
    status: "PUBLISHED",
    scheduledAt: null,
    publishedAt: new Date("2024-04-02T14:30:00"),
    likes: 892,
    comments: 45,
    shares: 12,
  },
  {
    id: "3",
    content: "Join us for a live Q&A session this Friday at 3 PM EST!",
    platforms: ["LINKEDIN", "TWITTER", "FACEBOOK"],
    status: "SCHEDULED",
    scheduledAt: new Date("2024-04-12T15:00:00"),
    publishedAt: null,
    likes: 0,
    comments: 0,
    shares: 0,
  },
  {
    id: "4",
    content: "Weekly tip: How to improve your marketing ROI in 5 simple steps...",
    platforms: ["LINKEDIN"],
    status: "DRAFT",
    scheduledAt: null,
    publishedAt: null,
    likes: 0,
    comments: 0,
    shares: 0,
  },
];

export default function SocialMediaPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Social Media"
        description="Schedule and manage your social media posts."
        actions={
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Calendar View
            </Button>
            <Link href="/social/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Post
              </Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Total Posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Scheduled
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Total Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.5K</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Avg. Engagement Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2%</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Posts</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <DataTable
            columns={columns}
            data={mockPosts}
            searchKey="content"
            searchPlaceholder="Search posts..."
          />
        </TabsContent>
        <TabsContent value="scheduled">
          <DataTable
            columns={columns}
            data={mockPosts.filter((p) => p.status === "SCHEDULED")}
            searchKey="content"
            searchPlaceholder="Search posts..."
          />
        </TabsContent>
        <TabsContent value="published">
          <DataTable
            columns={columns}
            data={mockPosts.filter((p) => p.status === "PUBLISHED")}
            searchKey="content"
            searchPlaceholder="Search posts..."
          />
        </TabsContent>
        <TabsContent value="drafts">
          <DataTable
            columns={columns}
            data={mockPosts.filter((p) => p.status === "DRAFT")}
            searchKey="content"
            searchPlaceholder="Search posts..."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
