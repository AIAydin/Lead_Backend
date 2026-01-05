"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Mail,
  Share2,
  Users,
  BarChart3,
  Plug,
  Settings,
  Key,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

const iconMap = {
  LayoutDashboard,
  Megaphone,
  Mail,
  Share2,
  Users,
  BarChart3,
  Plug,
  Settings,
  Key,
  Filter,
};

const sidebarNav = [
  {
    title: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
      { title: "Analytics", href: "/analytics", icon: "BarChart3" },
    ],
  },
  {
    title: "Campaigns",
    items: [
      { title: "All Campaigns", href: "/campaigns", icon: "Megaphone" },
      { title: "Email Campaigns", href: "/email", icon: "Mail" },
      { title: "Social Media", href: "/social", icon: "Share2" },
    ],
  },
  {
    title: "Audience",
    items: [
      { title: "Contacts", href: "/contacts", icon: "Users" },
      { title: "Segments", href: "/contacts/segments", icon: "Filter" },
    ],
  },
  {
    title: "Settings",
    items: [
      { title: "Integrations", href: "/integrations", icon: "Plug" },
      { title: "Settings", href: "/settings", icon: "Settings" },
      { title: "API Keys", href: "/settings/api-keys", icon: "Key" },
    ],
  },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex h-screen flex-col border-r border-neutral-200 bg-white transition-all duration-300",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-4">
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
                <span className="text-sm font-bold text-white">C</span>
              </div>
              <span className="text-lg font-semibold">CampaignHub</span>
            </Link>
          )}
          {collapsed && (
            <Link href="/dashboard" className="mx-auto">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
                <span className="text-sm font-bold text-white">C</span>
              </div>
            </Link>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-6">
            {sidebarNav.map((section) => (
              <div key={section.title}>
                {!collapsed && (
                  <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {section.title}
                  </h3>
                )}
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = iconMap[item.icon as keyof typeof iconMap];
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

                    const linkContent = (
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                          isActive
                            ? "bg-neutral-100 text-neutral-900 font-medium"
                            : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900",
                          collapsed && "justify-center px-2"
                        )}
                      >
                        <Icon className="h-5 w-5 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    );

                    if (collapsed) {
                      return (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                          <TooltipContent side="right">
                            <p>{item.title}</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    }

                    return <div key={item.href}>{linkContent}</div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <div className="border-t border-neutral-200 p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn("w-full", collapsed && "px-2")}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span className="ml-2">Collapse</span>
              </>
            )}
          </Button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
