export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  year: string;
  category: "Open Source" | "Web Apps" | "Developer Tools";
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  highlight?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  name: "Yasya Indra",
  handle: "@yasyaindra",
  title: "Yasya Indra Blog",
  description: "Being a teacher is something I've always been destined to",
  url: "https://yasyaindra.net",
  email: "indramyasya@gmail.com",
  location: "Tangerang, Indonesia",
  role: "Educator",
  availability: "Open for any job opportunity",
  bioShort:
    "I mostly spend my days as teacher and being an AI trainer by night",
  bioLong: [
    "I've spent most of my time learning, unlearning and teaching something that (i think) I've already known. I like reading books mostly about classic literature, philosophy, and history. Beside I'm dedicating myself on writing, I'm also tech enthusiast in coding and AI stuff. I utilize it a lot on my job especially reporting grade and other administrative mumbo-jumbo",
  ],
  focusAreas: [
    "Mathematic",
    "English Conversation",
    "English Academic",
    "ICT",
    "Philosophy",
  ],
  socials: [
    {
      label: "Instagram",
      handle: "instagram.com/yasyaindra",
      href: "https://instagram.com/yasyaindra",
    },
    {
      label: "Youtube",
      handle: "youtube.com/@yasyaindra",
      href: "https://youtube.com/@yasyaindra",
    },
    {
      label: "Substack",
      handle: "substack.com/@yasyaindra",
      href: "https://substack.com/@yasyaindra",
    },
  ] satisfies SocialLink[],
};

export const projects: ProjectItem[] = [
  {
    slug: "mono-ui",
    title: "Mono UI",
    description:
      "Zero-runtime, accessible component primitives built on Radix and Tailwind CSS v4 with strict TypeScript ergonomics.",
    year: "2026",
    category: "Open Source",
    tags: ["TypeScript", "React", "Tailwind CSS", "Radix UI"],
    repoUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    highlight: "2.4k stars",
  },
];
