import { getGitHubDashboardData } from "@/lib/githubServer";
import PortfolioHomeClient from "@/components/PortfolioHomeClient";

export const revalidate = 3600;

export default async function HomePage() {
  const initialGitHubData = await getGitHubDashboardData();
  return <PortfolioHomeClient initialGitHubData={initialGitHubData} />;
}
