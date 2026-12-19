import { NextResponse } from "next/server";
import { getGitHubDashboardData } from "@/lib/githubServer";

export const revalidate = 3600;

export async function GET() {
  const payload = await getGitHubDashboardData();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
