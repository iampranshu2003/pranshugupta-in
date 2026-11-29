export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: "Building" | "Shipped" | "Paused";
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "skinveda",
    title: "SkinVeda",
    summary:
      "A native Android AI app that uses CameraX and computer vision to analyze skin conditions and suggest personalized Ayurvedic skincare through an AI chatbot, with scheduling and timelapse progress tracking.",
    status: "Building",
    stack: ["Kotlin", "CameraX", "Computer Vision", "Firebase"],
  },
  {
    slug: "protein-tracker",
    title: "Protein tracker",
    summary:
      "A free Android app that estimates protein from a photo of your meal or a scan of its label, with the model running on the phone.",
    status: "Building",
    stack: ["Kotlin", "Jetpack Compose", "On-device ML"],
  },
  {
    slug: "pranshugupta-in",
    title: "This website",
    summary:
      "My portfolio and lab notebook. I update it from an Android app I'm building alongside it.",
    status: "Building",
    stack: ["Next.js", "Supabase", "Kotlin"],
    link: "https://github.com/iampranshu2003/pranshugupta-in",
  },
];
