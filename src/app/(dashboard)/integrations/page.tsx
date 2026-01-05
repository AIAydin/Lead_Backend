"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { platformConfig } from "@/config";
import { ExternalLink, Settings } from "lucide-react";

const connectedIntegrations = ["LINKEDIN", "RESEND"];

export default function IntegrationsPage() {
  const socialPlatforms = platformConfig.social;
  const otherIntegrations = platformConfig.integrations;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Integrations"
        description="Connect your favorite platforms and tools."
      />

      <Tabs defaultValue="social" className="space-y-6">
        <TabsList>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="email">Email Services</TabsTrigger>
          <TabsTrigger value="crm">CRM</TabsTrigger>
          <TabsTrigger value="other">Other</TabsTrigger>
        </TabsList>

        <TabsContent value="social" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {socialPlatforms.map((platform) => {
              const isConnected = connectedIntegrations.includes(platform.id);
              return (
                <Card key={platform.id}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-lg"
                        style={{ backgroundColor: platform.color }}
                      />
                      <div>
                        <CardTitle className="text-base">{platform.name}</CardTitle>
                        <CardDescription className="text-xs">
                          {isConnected ? "Connected" : "Not connected"}
                        </CardDescription>
                      </div>
                    </div>
                    {isConnected && (
                      <Badge variant="success">Active</Badge>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Switch checked={isConnected} />
                        <span className="text-sm text-neutral-500">
                          {isConnected ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm">
                        {isConnected ? (
                          <>
                            <Settings className="mr-2 h-4 w-4" />
                            Configure
                          </>
                        ) : (
                          <>
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Connect
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="email" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {otherIntegrations
              .filter((i) => i.category === "email")
              .map((integration) => {
                const isConnected = connectedIntegrations.includes(integration.id);
                return (
                  <Card key={integration.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{integration.name}</CardTitle>
                        {isConnected && <Badge variant="success">Active</Badge>}
                      </div>
                      <CardDescription>{integration.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant={isConnected ? "outline" : "default"} className="w-full">
                        {isConnected ? "Configure" : "Connect"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        <TabsContent value="crm" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {otherIntegrations
              .filter((i) => i.category === "crm")
              .map((integration) => (
                <Card key={integration.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription>{integration.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="default" className="w-full">
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="other" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {otherIntegrations
              .filter((i) => !["email", "crm"].includes(i.category))
              .map((integration) => (
                <Card key={integration.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription>{integration.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="default" className="w-full">
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
