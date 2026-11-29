// Single source of truth for site-wide info.
// Change contact details or nav here, not in individual pages.

export const site = {
  name: "Pranshu Gupta",
  role: "SDE 1 at Primebook",
  tagline: "Android & Multiplatform Developer · Kotlin · Jetpack Compose · KMP",
  // Public-facing contact (dev email). Work email is pranshu.gupta@primeos.in.
  email: "pranshugupta.dev@gmail.com",
  github: "https://github.com/iampranshu2003",
  githubHandle: "iampranshu2003",
  linkedin: "https://www.linkedin.com/in/pranshuandroiddev/",
  medium: "https://medium.com/@iampranshu2003",
  twitter: "https://x.com/Pranshu33512397",
  // Shown in the footer. Hardcoded on purpose: under Cache Components we avoid
  // `new Date()` on the server (see PROJECT_CONTEXT gotcha #2).
  copyrightYear: 2026,
  nav: [
    { href: "/now", label: "Now" },
    { href: "/lab", label: "Lab" },
    { href: "/writing", label: "Writing" },
    { href: "/about", label: "About" },
  ],
} as const;
