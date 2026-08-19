import { NextResponse } from "next/server";

const GITHUB_API = "https://api.github.com";

async function fetchGitHub(path: string, token?: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  if (token) headers["Authorization"] = `token ${token}`;

  const res = await fetch(`${GITHUB_API}${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json({ error: "username required" }, { status: 400 });
  }

  try {
    const [repos, events] = await Promise.all([
      fetchGitHub(`/users/${username}/repos?sort=updated&per_page=5`),
      fetchGitHub(`/users/${username}/events?per_page=30`),
    ]);

    // Extract recent commits from events
    const commits = events
      .filter((e: any) => e.type === "PushEvent")
      .flatMap((e: any) =>
        e.payload.commits?.map((c: any) => ({
          message: c.message,
          repo: e.repo.name,
          date: e.created_at,
        })) || []
      )
      .slice(0, 20);

    // Extract recent issues/PRs
    const issues = events
      .filter(
        (e: any) =>
          e.type === "IssuesEvent" || e.type === "PullRequestEvent"
      )
      .map((e: any) => ({
        type: e.type,
        action: e.payload.action,
        title: e.payload.issue?.title || e.payload.pull_request?.title,
        repo: e.repo.name,
        date: e.created_at,
      }))
      .slice(0, 10);

    return NextResponse.json({
      repos: repos.map((r: any) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
      })),
      recentCommits: commits,
      recentActivity: issues,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
