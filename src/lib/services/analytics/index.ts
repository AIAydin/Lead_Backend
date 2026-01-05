export interface AnalyticsEvent {
  type: string;
  campaignId?: string;
  contactId?: string;
  metadata?: Record<string, unknown>;
  timestamp: Date;
}

export interface AnalyticsSummary {
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
  engagementRate: number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
}

export function calculateEngagementRate(
  interactions: number,
  impressions: number
): number {
  if (impressions === 0) return 0;
  return (interactions / impressions) * 100;
}

export function calculateOpenRate(opened: number, delivered: number): number {
  if (delivered === 0) return 0;
  return (opened / delivered) * 100;
}

export function calculateClickRate(clicked: number, opened: number): number {
  if (opened === 0) return 0;
  return (clicked / opened) * 100;
}

export function calculateConversionRate(
  conversions: number,
  clicks: number
): number {
  if (clicks === 0) return 0;
  return (conversions / clicks) * 100;
}

export function calculateROI(revenue: number, cost: number): number {
  if (cost === 0) return 0;
  return ((revenue - cost) / cost) * 100;
}

export function aggregateByPeriod(
  data: { date: Date; value: number }[],
  period: "day" | "week" | "month"
): TimeSeriesData[] {
  const grouped = new Map<string, number>();

  for (const item of data) {
    const date = new Date(item.date);
    let key: string;

    switch (period) {
      case "day":
        key = date.toISOString().split("T")[0];
        break;
      case "week":
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split("T")[0];
        break;
      case "month":
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        break;
    }

    grouped.set(key, (grouped.get(key) || 0) + item.value);
  }

  return Array.from(grouped.entries())
    .map(([date, value]) => ({ date, value }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function calculatePercentChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function getTopPerformers<T extends { value: number }>(
  items: T[],
  limit: number = 5
): T[] {
  return [...items].sort((a, b) => b.value - a.value).slice(0, limit);
}
