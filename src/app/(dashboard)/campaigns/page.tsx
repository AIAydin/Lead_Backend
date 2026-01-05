"use client";

import * as React from "react";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, ArrowUpDown } from "lucide-react";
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

interface Campaign {
  id: string;
  name: string;
  type: string;
  status: string;
  budget: number | null;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
}

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "destructive"> = {
  DRAFT: "secondary",
  SCHEDULED: "warning",
  ACTIVE: "success",
  PAUSED: "warning",
  COMPLETED: "default",
  ARCHIVED: "secondary",
};

const columns: ColumnDef<Campaign>[] = [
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
        href={`/campaigns/${row.original.id}`}
        className="font-medium hover:underline"
      >
        {row.getValue("name")}
      </Link>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => (
      <span className="capitalize">{row.getValue<string>("type").toLowerCase().replace("_", " ")}</span>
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
    accessorKey: "budget",
    header: "Budget",
    cell: ({ row }) => {
      const budget = row.getValue<number | null>("budget");
      return budget ? `$${budget.toLocaleString()}` : "-";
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
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href={`/campaigns/${campaign.id}`}>View details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/campaigns/${campaign.id}/edit`}>Edit</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Summer Sale 2024",
    type: "EMAIL",
    status: "ACTIVE",
    budget: 5000,
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-08-31"),
    createdAt: new Date("2024-05-15"),
  },
  {
    id: "2",
    name: "Product Launch - Q1",
    type: "MULTI_CHANNEL",
    status: "SCHEDULED",
    budget: 15000,
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-03-31"),
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "3",
    name: "Newsletter March",
    type: "EMAIL",
    status: "COMPLETED",
    budget: null,
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-03-31"),
    createdAt: new Date("2024-02-28"),
  },
  {
    id: "4",
    name: "Social Media Blitz",
    type: "SOCIAL",
    status: "DRAFT",
    budget: 3000,
    startDate: null,
    endDate: null,
    createdAt: new Date("2024-04-01"),
  },
  {
    id: "5",
    name: "Black Friday Promo",
    type: "MULTI_CHANNEL",
    status: "DRAFT",
    budget: 25000,
    startDate: new Date("2024-11-25"),
    endDate: new Date("2024-11-30"),
    createdAt: new Date("2024-04-05"),
  },
];

export default function CampaignsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Campaigns"
        description="Create and manage your marketing campaigns."
        actions={
          <Link href="/campaigns/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </Link>
        }
      />

      <DataTable
        columns={columns}
        data={mockCampaigns}
        searchKey="name"
        searchPlaceholder="Search campaigns..."
      />
    </div>
  );
}
