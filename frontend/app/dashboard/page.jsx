"use client";
import { AppLayout } from "@/components/layout/app-layout";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { OnboardingProgress } from "@/components/dashboard/onboarding-progress";
import { RepositoryOverview } from "@/components/dashboard/repository-overview";
import { AiProjectSummary } from "@/components/dashboard/ai-project-summary";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { CommitActivityChart } from "@/components/dashboard/commit-activity-chart";
import { UserWelcomeBanner } from "@/components/dashboard/user-welcome-banner";
export default function DashboardPage() {
    return (<AppLayout>
      <div className="flex flex-col gap-8">
        {/* Dynamic user welcome banner */}
        <UserWelcomeBanner />

        {/* Stats Cards - 4 KPI tiles sourced from user & stored data */}
        <section>
          <StatsCards />
        </section>

        {/* Main Content Grid */}
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-5">
            <OnboardingProgress />
          </div>
          <div className="col-span-12 lg:col-span-7">
            <RepositoryOverview />
          </div>
        </section>

        {/* Weekly Activity Chart */}
        <section>
          <CommitActivityChart />
        </section>

        {/* AI Summary + Recent Activity */}
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8">
            <AiProjectSummary />
          </div>
          <div className="col-span-12 xl:col-span-4">
            <RecentActivity />
          </div>
        </section>
      </div>
    </AppLayout>);
}
