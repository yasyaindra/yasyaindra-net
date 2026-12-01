export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  year: string;
  category: any;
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
    "I mostly spend my day as teacher and software engineer and writer by night",
  bioLong: [
    "I've spent most of my time learning, unlearning and teaching something that (i think) I've already known. I like reading books mostly about classic literature, philosophy, and history. Beside I'm dedicating myself on writing, I'm also tech enthusiast in software engineering and AI stuff. I utilize it a lot on my job especially reporting grade and other administratives",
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
    slug: "listenerz",
    title: "Listenerz",
    description:
      "Platform to creat English listening session worksheet for students.",
    year: "2026",
    category: "SaaS Product",
    tags: ["SaaS"],
    repoUrl: "https://github.com/#",
    liveUrl: "https://google.com",
    featured: true,
    highlight: "2.4k stars",
  },
  {
    slug: "enstitute",
    title: "Enstitute LMS",
    description: "Learning management system to handle classroom.",
    year: "2026",
    category: "SaaS Product",
    tags: ["SaaS"],
    repoUrl: "https://github.com/#",
    liveUrl: "https://google.com",
    featured: true,
    highlight: "2.4k stars",
  },
];
