// Single source of truth for site-wide info.
// Drop your real PDF in `public/resume.pdf` and set `resumeUrl` / `videoResumeUrl` when ready.

export const site = {
  name: "Pranshu Gupta",
  shortName: "PG",
  role: "SDE 1 at Primebook",
  tagline: "Android & Multiplatform Developer · Kotlin · Jetpack Compose · KMP",
  email: "pranshugupta.dev@gmail.com",
  github: "https://github.com/iampranshu2003",
  githubHandle: "iampranshu2003",
  linkedin: "https://www.linkedin.com/in/pranshuandroiddev/",
  medium: "https://medium.com/@iampranshu2003",
  twitter: "https://x.com/Pranshu33512397",
  // Replace null with "/resume.pdf" once you drop your PDF into public/resume.pdf
  resumeUrl: null as string | null,
  // Replace null with your MP4 (Supabase media bucket) or YouTube/Loom embed URL
  videoResumeUrl: null as string | null,
  // Replace null with "/avatar.jpg" once you drop your photo into public/avatar.jpg
  avatarUrl: null as string | null,
  copyrightYear: 2026,
  nav: [
    { href: "/now", label: "Now" },
    { href: "/lab", label: "Lab" },
    { href: "/writing", label: "Writing" },
    { href: "/about", label: "About" },
  ],
} as const;
