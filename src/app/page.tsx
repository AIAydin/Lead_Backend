import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Mail, Share2, Users, Zap, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
              <span className="text-sm font-bold text-white">C</span>
            </div>
            <span className="text-xl font-semibold">CampaignHub</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm text-neutral-600 hover:text-neutral-900">
              Features
            </Link>
            <Link href="#integrations" className="text-sm text-neutral-600 hover:text-neutral-900">
              Integrations
            </Link>
            <Link href="https://github.com" className="text-sm text-neutral-600 hover:text-neutral-900">
              GitHub
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-gradient-to-b from-white to-neutral-50 py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
                Manage all your marketing campaigns in one place
              </h1>
              <p className="mt-6 text-lg leading-8 text-neutral-600">
                CampaignHub is an open-source platform for managing email campaigns, social media posts, 
                and analytics across all your marketing channels.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg">
                    Start for free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" size="lg">
                    View Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Everything you need to run successful campaigns
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                Powerful tools to help you create, manage, and analyze your marketing efforts.
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={<Mail className="h-6 w-6" />}
                title="Email Campaigns"
                description="Create beautiful email campaigns with our drag-and-drop builder. Track opens, clicks, and conversions."
              />
              <FeatureCard
                icon={<Share2 className="h-6 w-6" />}
                title="Social Media"
                description="Schedule and publish posts across LinkedIn, Instagram, Twitter, and more from one dashboard."
              />
              <FeatureCard
                icon={<BarChart3 className="h-6 w-6" />}
                title="Analytics"
                description="Get detailed insights into campaign performance with real-time analytics and custom reports."
              />
              <FeatureCard
                icon={<Users className="h-6 w-6" />}
                title="Audience Management"
                description="Build and segment your audience with powerful contact management and tagging features."
              />
              <FeatureCard
                icon={<Zap className="h-6 w-6" />}
                title="Integrations"
                description="Connect with your favorite tools including CRMs, analytics platforms, and more."
              />
              <FeatureCard
                icon={<Shield className="h-6 w-6" />}
                title="Open Source"
                description="Self-host on your own infrastructure. Full control over your data and customizations."
              />
            </div>
          </div>
        </section>

        <section id="integrations" className="bg-neutral-50 py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Connect your favorite platforms
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                Seamlessly integrate with the tools you already use.
              </p>
            </div>

            <div className="mx-auto mt-16 flex max-w-4xl flex-wrap items-center justify-center gap-8">
              {["LinkedIn", "Instagram", "Twitter", "Facebook", "Resend", "HubSpot", "Slack", "Zapier"].map((platform) => (
                <div
                  key={platform}
                  className="flex h-16 w-32 items-center justify-center rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600"
                >
                  {platform}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Ready to get started?
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                Start managing your campaigns today. No credit card required.
              </p>
              <div className="mt-10">
                <Link href="/register">
                  <Button size="lg">
                    Create free account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-neutral-900">
                <span className="text-xs font-bold text-white">C</span>
              </div>
              <span className="text-sm font-medium">CampaignHub</span>
            </div>
            <p className="text-sm text-neutral-500">
              Open-source marketing campaign management platform.
            </p>
            <div className="flex items-center gap-6">
              <Link href="https://github.com" className="text-sm text-neutral-600 hover:text-neutral-900">
                GitHub
              </Link>
              <Link href="/docs" className="text-sm text-neutral-600 hover:text-neutral-900">
                Documentation
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-100">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-neutral-600">{description}</p>
    </div>
  );
}
