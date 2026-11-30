import { cacheLife, cacheTag } from "next/cache";

export type GitHubCommit = {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  url: string;
};

type RawCommit = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { date: string } | null;
    committer: { date: string } | null;
  };
};

// Fetches recent commits for a public "owner/repo" from GitHub's REST API.
// Cached for hours; fails gracefully to [] if GitHub rate-limits or is unreachable.
export async function getRecentCommits(
  repo: string,
  limit = 5,
): Promise<GitHubCommit[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("commits");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "pranshugupta-in",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/commits?per_page=${limit}`,
      { headers },
    );
    if (!res.ok) return [];

    const data = (await res.json()) as RawCommit[];
    return data.map((item) => ({
      sha: item.sha,
      shortSha: item.sha.slice(0, 7),
      message: item.commit.message.split("\n")[0] ?? "",
      date:
        item.commit.author?.date ??
        item.commit.committer?.date ??
        "",
      url: item.html_url,
    }));
  } catch {
    return [];
  }
}
