"use client";

import { DashboardLayout } from "@/components/layout";

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockUser = {
    name: "Demo User",
    email: "demo@campaignhub.com",
    image: null,
  };

  return <DashboardLayout user={mockUser}>{children}</DashboardLayout>;
}
