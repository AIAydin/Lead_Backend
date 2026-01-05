import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 bg-neutral-900 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
            <span className="text-sm font-bold text-neutral-900">C</span>
          </div>
          <span className="text-xl font-semibold text-white">CampaignHub</span>
        </Link>
        <div>
          <blockquote className="space-y-2">
            <p className="text-lg text-neutral-300">
              &quot;CampaignHub has transformed how we manage our marketing campaigns. 
              The unified dashboard saves us hours every week.&quot;
            </p>
            <footer className="text-sm text-neutral-400">
              Marketing Director, TechCorp
            </footer>
          </blockquote>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {children}
        </div>
      </div>
    </div>
  );
}
