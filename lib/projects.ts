import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export type ProjectStatus = "building" | "paused" | "shipped" | "archived";

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  status: ProjectStatus;
  github_repo: string | null;
  cover_url: string | null;
  stack: string[];
  featured: boolean;
};

const COLUMNS =
  "id, slug, title, summary, status, github_repo, cover_url, stack, featured";

// Reads published projects from Supabase. The `"projects"` cache tag is busted
// by /api/revalidate (e.g. a Supabase webhook on the projects table).
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const { data, error } = await supabase
    .from("projects")
    .select(COLUMNS)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Project[];
}

export async function getProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const { data, error } = await supabase
    .from("projects")
    .select(COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return (data as Project | null) ?? null;
}
