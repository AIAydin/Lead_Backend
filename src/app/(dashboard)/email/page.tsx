"use client";

import * as React from "react";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, ArrowUpDown, Send } from "lucide-react";
import { PageHeader, DataTable } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/lib/utils";

interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  status: string;
  sentAt: Date | null;
  openRate: number | null;
  clickRate: number | null;
  createdAt: Date;
}

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  SENDING: "default",
  SENT: "success",
  FAILED: "destructive",
  CANCELLED: "secondary",
};

const columns: ColumnDef<EmailCampaign>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <Link
        href={`/email/${row.original.id}`}
        className="font-medium hover:underline"
      >
        {row.getValue("name")}
      </Link>
    ),
  },
  {
    accessorKey: "subject",
    header: "Subject",
    cell: ({ row }) => (
      <span className="max-w-[200px] truncate">{row.getValue("subject")}</span>
    ),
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
    accessorKey: "openRate",
    header: "Open Rate",
    cell: ({ row }) => {
      const rate = row.getValue<number | null>("openRate");
      return rate !== null ? `${rate.toFixed(1)}%` : "-";
    },
  },
  {
    accessorKey: "clickRate",
    header: "Click Rate",
    cell: ({ row }) => {
      const rate = row.getValue<number | null>("clickRate");
      return rate !== null ? `${rate.toFixed(1)}%` : "-";
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => formatDate(row.getValue("createdAt")),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const campaign = row.original;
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
              <Link href={`/email/${campaign.id}`}>View details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/email/${campaign.id}/edit`}>Edit</Link>
            </DropdownMenuItem>
            {campaign.status === "DRAFT" && (
              <DropdownMenuItem>
                <Send className="mr-2 h-4 w-4" />
                Send now
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const mockEmailCampaigns: EmailCampaign[] = [
  {
    id: "1",
    name: "Welcome Series - Day 1",
    subject: "Welcome to CampaignHub!",
    status: "SENT",
    sentAt: new Date("2024-03-15"),
    openRate: 45.2,
    clickRate: 12.8,
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "2",
    name: "March Newsletter",
    subject: "What's new in March",
    status: "SENT",
    sentAt: new Date("2024-03-01"),
    openRate: 38.5,
    clickRate: 8.2,
    createdAt: new Date("2024-02-25"),
  },
  {
    id: "3",
    name: "Product Update",
    subject: "New features you'll love",
    status: "SCHEDULED",
    sentAt: null,
    openRate: null,
    clickRate: null,
    createdAt: new Date("2024-04-01"),
  },
  {
    id: "4",
    name: "Re-engagement Campaign",
    subject: "We miss you!",
    status: "DRAFT",
    sentAt: null,
    openRate: null,
    clickRate: null,
    createdAt: new Date("2024-04-05"),
  },
];

export default function EmailCampaignsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Email Campaigns"
        description="Create and manage email marketing campaigns."
        actions={
          <Link href="/email/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Email
            </Button>
          </Link>
        }
      />

      <DataTable
        columns={columns}
        data={mockEmailCampaigns}
        searchKey="name"
        searchPlaceholder="Search email campaigns..."
      />
    </div>
  );
}
