import { NextResponse } from "next/server";
import { generateText } from "ai";
import { createMistral } from "@ai-sdk/mistral";

const mistral = createMistral({
  apiKey: process.env.MISTRAL_API_KEY || "",
});

export async function GET() {
  // Return existing posts (from DB)
  // For now, return empty
  return NextResponse.json({ posts: [] });
}

export async function POST() {
  try {
    // 1. Fetch GitHub data
    const username = process.env.GITHUB_USERNAME || "octocat";
    const githubData = await fetchGitHubData(username);

    // 2. Load voice profile (from DB)
    const voiceProfile = await loadVoiceProfile();

    // 3. Generate posts with Mistral
    const { text } = await generateText({
      model: mistral("mistral-large-latest"),
      system: `You are DevPulse, an AI content creator for developers.

VOICE PROFILE:
- Project: ${voiceProfile.project_name || "Not specified"}
- Description: ${voiceProfile.project_desc || "Not specified"}
- Target audience: ${voiceProfile.target_audience || "Developers and tech founders"}
- Tone: ${voiceProfile.tone || "Technical but friendly and authentic"}
- Goal: ${voiceProfile.goal || "Build in public and attract users"}
- Avoid: ${voiceProfile.avoid || "Hype language, clickbait, excessive emojis"}

RULES:
1. Generate exactly 5 social media posts (LinkedIn, Twitter/X, dev.to)
2. Each post should be based on the GitHub activity provided
3. Sound authentic and human - like a real developer sharing their journey
4. Use the voice and tone from the profile above
5. Mix post types: build-in-public update, technical insight, question/engagement, opinion piece, milestone celebration
6. Each post should be 100-300 words
7. Include relevant hashtags for LinkedIn/Twitter
8. Do NOT use generic AI phrases like "In today's fast-paced world" or "Let's dive in"
9. Be specific about the code/tech mentioned in commits
10. Make it feel like the person actually wrote it`,
      prompt: `Here is the recent GitHub activity for ${username}:

RECENT COMMITS:
${githubData.recentCommits.map((c: any) => `- "${c.message}" in ${c.repo} (${new Date(c.date).toLocaleDateString()})`).join("\n") || "No recent commits found."}

RECENT ACTIVITY:
${githubData.recentActivity.map((a: any) => `- ${a.type}: "${a.title}" in ${a.repo} (${a.action})`).join("\n") || "No recent activity found."}

TOP REPOS:
${githubData.repos.map((r: any) => `- ${r.name}: ${r.description || "No description"} (${r.language || "N/A"}, ⭐${r.stars})`).join("\n") || "No repos found."}

Generate 5 social media posts based on this activity. Format each post clearly separated with "=== POST 1 ===", "=== POST 2 ===", etc.

For each post, specify the platform (LinkedIn, Twitter, or dev.to) and the type (build-in-public, technical, engagement, opinion, milestone).`,
    });

    // 4. Parse and return posts
    const posts = parsePosts(text);

    return NextResponse.json({ posts });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

async function fetchGitHubData(username: string) {
  try {
    const baseUrl = "https://api.github.com";
    const headers = { Accept: "application/vnd.github.v3+json" };

    const [reposRes, eventsRes] = await Promise.all([
      fetch(`${baseUrl}/users/${username}/repos?sort=updated&per_page=5`, { headers }),
      fetch(`${baseUrl}/users/${username}/events?per_page=30`, { headers }),
    ]);

    if (!reposRes.ok || !eventsRes.ok) {
      return { repos: [], recentCommits: [], recentActivity: [] };
    }

    const repos = await reposRes.json();
    const events = await eventsRes.json();

    const recentCommits = events
      .filter((e: any) => e.type === "PushEvent")
      .flatMap((e: any) =>
        e.payload.commits?.map((c: any) => ({
          message: c.message,
          repo: e.repo.name,
          date: e.created_at,
        })) || []
      )
      .slice(0, 20);

    const recentActivity = events
      .filter((e: any) => e.type === "IssuesEvent" || e.type === "PullRequestEvent")
      .map((e: any) => ({
        type: e.type,
        action: e.payload.action,
        title: e.payload.issue?.title || e.payload.pull_request?.title,
        repo: e.repo.name,
        date: e.created_at,
      }))
      .slice(0, 10);

    return {
      repos: repos.map((r: any) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
      })),
      recentCommits,
      recentActivity,
    };
  } catch {
    return { repos: [], recentCommits: [], recentActivity: [] };
  }
}

async function loadVoiceProfile() {
  // In production, load from Neon DB via Prisma
  // For now, return defaults
  return {
    project_name: "My Project",
    project_desc: "A cool project",
    target_audience: "Developers",
    tone: "Technical but friendly",
    goal: "Build in public",
    avoid: "Hype language",
  };
}

function parsePosts(text: string) {
  const postBlocks = text.split(/===\s*POST\s+\d+\s*===/i).filter(Boolean);
  const posts = postBlocks.map((block, i) => {
    const trimmed = block.trim();
    const platformMatch = trimmed.match(/platform:\s*(linkedin|twitter|dev\.to)/i);
    const typeMatch = trimmed.match(/type:\s*(build-in-public|technical|engagement|opinion|milestone)/i);

    return {
      id: `post-${Date.now()}-${i}`,
      content: trimmed.replace(/platform:\s*\w+/i, "").replace(/type:\s*\w+/i, "").trim(),
      platform: platformMatch?.[1] || "linkedin",
      type: typeMatch?.[1] || "build-in-public",
      generatedAt: new Date().toISOString(),
      used: false,
    };
  });

  return posts;
}
