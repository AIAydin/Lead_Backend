"use client";

import * as React from "react";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, ArrowUpDown, Users } from "lucide-react";
import { PageHeader, DataTable } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/utils";

interface Segment {
  id: string;
  name: string;
  description: string | null;
  type: string;
  contactCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const typeVariant: Record<string, "default" | "secondary" | "success" | "warning"> = {
  STATIC: "secondary",
  DYNAMIC: "default",
  IMPORTED: "warning",
};

const columns: ColumnDef<Segment>[] = [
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
      <div>
        <Link
          href={`/contacts/segments/${row.original.id}`}
          className="font-medium hover:underline"
        >
          {row.getValue("name")}
        </Link>
        {row.original.description && (
          <p className="text-sm text-neutral-500 truncate max-w-[300px]">
            {row.original.description}
          </p>
        )}
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue<string>("type");
      return (
        <Badge variant={typeVariant[type] || "secondary"}>
          {type.toLowerCase()}
        </Badge>
      );
    },
  },
  {
    accessorKey: "contactCount",
    header: "Contacts",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Users className="h-4 w-4 text-neutral-400" />
        <span>{row.getValue<number>("contactCount").toLocaleString()}</span>
      </div>
    ),
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated",
    cell: ({ row }) => formatDate(row.getValue("updatedAt")),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const segment = row.original;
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
              <Link href={`/contacts/segments/${segment.id}`}>View contacts</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/contacts/segments/${segment.id}/edit`}>Edit</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const mockSegments: Segment[] = [
  {
    id: "1",
    name: "Active Subscribers",
    description: "Users who opened an email in the last 30 days",
    type: "DYNAMIC",
    contactCount: 4523,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-04-01"),
  },
  {
    id: "2",
    name: "Enterprise Customers",
    description: "Companies with 100+ employees",
    type: "STATIC",
    contactCount: 287,
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-03-28"),
  },
  {
    id: "3",
    name: "Newsletter Signups - March",
    description: "Contacts imported from March newsletter campaign",
    type: "IMPORTED",
    contactCount: 1250,
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01"),
  },
  {
    id: "4",
    name: "Trial Users",
    description: "Users currently on a free trial",
    type: "DYNAMIC",
    contactCount: 892,
    createdAt: new Date("2024-03-15"),
    updatedAt: new Date("2024-04-05"),
  },
  {
    id: "5",
    name: "VIP Customers",
    description: "High-value customers with lifetime value > $10,000",
    type: "STATIC",
    contactCount: 156,
    createdAt: new Date("2024-02-20"),
    updatedAt: new Date("2024-04-02"),
  },
];

export default function SegmentsPage() {
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Segments"
        description="Create and manage audience segments for targeted campaigns."
        actions={
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Segment
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Segment</DialogTitle>
                <DialogDescription>
                  Create a new audience segment to target specific contacts.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="segmentName">Segment Name</Label>
                  <Input
                    id="segmentName"
                    placeholder="e.g., Active Subscribers"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what this segment contains..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateOpen(false)}>
                  Create Segment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Total Segments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSegments.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Dynamic Segments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockSegments.filter((s) => s.type === "DYNAMIC").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-neutral-500">
              Total Contacts in Segments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockSegments
                .reduce((acc, s) => acc + s.contactCount, 0)
                .toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable
        columns={columns}
        data={mockSegments}
        searchKey="name"
        searchPlaceholder="Search segments..."
      />
    </div>
  );
}
