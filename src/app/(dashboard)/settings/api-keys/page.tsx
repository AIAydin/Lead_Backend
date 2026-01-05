"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Copy, Eye, EyeOff, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: Date;
  lastUsedAt: Date | null;
  expiresAt: Date | null;
}

const mockApiKeys: ApiKey[] = [
  {
    id: "1",
    name: "Production API Key",
    prefix: "ch_live_",
    createdAt: new Date("2024-01-15"),
    lastUsedAt: new Date("2024-04-05"),
    expiresAt: null,
  },
  {
    id: "2",
    name: "Development Key",
    prefix: "ch_test_",
    createdAt: new Date("2024-03-01"),
    lastUsedAt: new Date("2024-04-01"),
    expiresAt: new Date("2024-12-31"),
  },
];

export default function ApiKeysPage() {
  const [showKey, setShowKey] = React.useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <PageHeader
        title="API Keys"
        description="Manage API keys for programmatic access to CampaignHub."
        actions={
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create API Key
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create API Key</DialogTitle>
                <DialogDescription>
                  Create a new API key for programmatic access.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="keyName">Key Name</Label>
                  <Input
                    id="keyName"
                    placeholder="e.g., Production API Key"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiration (optional)</Label>
                  <Input id="expiry" type="date" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateOpen(false)}>
                  Create Key
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Your API Keys</CardTitle>
          <CardDescription>
            Use API keys to authenticate requests to the CampaignHub API.
            Keep your keys secure and never share them publicly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {mockApiKeys.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-sm text-neutral-500">
              No API keys yet. Create your first key to get started.
            </div>
          ) : (
            <div className="space-y-4">
              {mockApiKeys.map((apiKey) => (
                <div
                  key={apiKey.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{apiKey.name}</p>
                      {apiKey.expiresAt && (
                        <Badge variant="outline">
                          Expires {formatDate(apiKey.expiresAt)}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="rounded bg-neutral-100 px-2 py-1 text-sm">
                        {showKey === apiKey.id
                          ? `${apiKey.prefix}xxxxxxxxxxxxxxxxxxxx`
                          : `${apiKey.prefix}**********************`}
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          setShowKey(showKey === apiKey.id ? null : apiKey.id)
                        }
                      >
                        {showKey === apiKey.id ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-neutral-500">
                      Created {formatDate(apiKey.createdAt)}
                      {apiKey.lastUsedAt && (
                        <> - Last used {formatDate(apiKey.lastUsedAt)}</>
                      )}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Documentation</CardTitle>
          <CardDescription>
            Learn how to integrate CampaignHub into your applications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-neutral-900 p-4">
            <p className="mb-2 text-sm text-neutral-400">Example request:</p>
            <pre className="text-sm text-green-400">
{`curl -X GET "https://api.campaignhub.com/v1/campaigns" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
            </pre>
          </div>
          <Button variant="outline">View Full Documentation</Button>
        </CardContent>
      </Card>
    </div>
  );
}
