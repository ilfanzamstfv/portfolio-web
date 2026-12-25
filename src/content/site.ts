import type { Tint } from "@/lib/tint";

// Empty URLs render as plain, non-clickable text.
export const site = {
  name: "Ilfanza",
  role: "Frontend Developer, UI/UX Designer",
  availability: {
    open: true,
    text: "Open to work, onsite or remote",
  },
  links: {
    github: "https://github.com/ilfanzamstfv",
    linkedin: "https://www.linkedin.com/in/ilfanza",
    email: "ilfanzamustafavi@gmail.com",
    cv: "https://drive.google.com/file/d/1hSZYd6qNHLx0b3zolW6T4hitmnwdWNUq/view?usp=sharing",
  },
  nav: [
    { label: "about", href: "#about" },
    { label: "skills", href: "#skills" },
    { label: "projects", href: "#projects" },
    { label: "experience", href: "#experience" },
    { label: "contact", href: "#contact" },
  ],
  hero: {
    headline: [
      "Frontend developer who ships ",
      { mark: "fast," },
      " ",
      { mark: "accessible" },
      " interfaces.",
    ] as (string | { mark: string })[],
    intro:
      "I design in Figma and build the interface with React, Next.js and TypeScript. I also work on the back end with Node.js.",
    code: {
      stack: ["React", "TypeScript", "Next.js", "JavaScript"],
      cares: ["Limit Usage"],
    },
    stickers: { top: "clean code", bottom: "pixel-perfect" },
  },
  about: {
    photo: "/cat.webp",
    title: "I design the screens and write the code.",
    paragraphs: [
      "I'm a frontend developer with 2 years of experience building web apps with React and TypeScript. Before that I interned in IT support at a school, reinstalling operating systems and setting up CCTV. I like working on both the design and the code.",
      "Outside work I run, play badminton and read every day, partly to build my vocabulary. I also practise by building my own projects, and some of them are further down this page.",
    ],
    meta: [
      {
        key: "location",
        label: "Location",
        value: "South Tangerang, Indonesia",
      },
      {
        key: "focus",
        label: "Focus",
        value: "User experience, accessibility, User interface",
      },
      {
        key: "available",
        label: "Available",
        value: "Full time, Freelance, Remote",
      },
      { key: "languages", label: "Languages", value: "Indonesian, English" },
    ],
  },
  skills: {
    title: "Tools I work with.",
    groups: [
      // `main` = daily drivers, drawn as filled chips; the rest are outlined.
      {
        name: "Core",
        blurb: "The languages I use day to day.",
        items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP"],
        main: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP"],
      },
      {
        name: "Frameworks",
        blurb:
          "React, Next.js and Node.js most days. Vue and Laravel when a project uses them.",
        items: ["React", "Next.js", "Vue", "Node.js", "Laravel"],
        main: ["React", "Next.js", "Node.js"],
      },
      {
        name: "UI & Styling",
        blurb:
          "Figma and Canva for design, Tailwind for styling, Framer Motion and Motion Dev for animation.",
        items: ["Tailwind", "Canva", "Figma", "Framer Motion", "Motion Dev"],
        main: ["Tailwind", "Figma", "Canva"],
      },
      {
        name: "Tools",
        blurb:
          "Git for version control, Docker for containers, Notion for notes, and Claude and Codex for help while coding.",
        items: ["Git", "Claude", "Codex", "Notion", "Docker"],
        main: ["Git", "Claude", "Codex", "Notion", "Docker"],
      },
    ],
    learning: "Currently learning: Express JS, Golang, and Flask.",
  },
  projects: {
    title: "Projects I've built.",
    featured: {
      label: "Featured · 2026",
      title: "Authora Assets Management",
      description:
        "Authora is a dashboard for managing assets. It tracks inventory, stock and purchase records, and uses roles and permissions to control who can access what.",
      points: ["My role: full-stack developer", "Status: under development"],
      tags: ["React", "TypeScript", "Tailwind", "Express", "Node"],
      shot: "/authora.png",
      demo: "",
      source: "https://github.com/ilfanzamstfv/assets-management-project",
    },
    others: [
      {
        title: "DinePos",
        description:
          "DinePos is a point of sale (POS) app for food and beverage businesses. It has a menu catalog with categories, an order cart and checkout through Midtrans Snap, plus a login page and an admin dashboard.",
        tags: ["Next.js", "Midtrans"],
        shot: "/dinepos.png",
        tint: "yellow" as Tint,
        demo: "",
        source: "https://github.com/ilfanzamstfv/DinePos-web",
      },
      {
        title: "Cafinity",
        description:
          "Cafinity recommends cafes near you based on your preferences.",
        tags: ["Next.js", "Supabase"],
        shot: "/cafinity.png",
        tint: "green" as Tint,
        demo: "",
        source: "https://github.com/ilfanzamstfv/cafe-recommendation",
      },
    ],
  },
  experience: {
    title: "Where I've worked.",
    rows: [
      {
        period: "2026 – Present",
        title: "Frontend Developer Contract · Asa Kreasi Interasia",
        points: [
          "Working on an Enterprise Resource Planning (ERP) website as UI/UX designer, front-end developer and back-end developer.",
        ],
      },
      {
        period: "2025 – 2026",
        title: "Frontend Developer Internship · Asa Kreasi Interasia",
        points: [
          "Worked on an Enterprise Resource Planning (ERP) website as UI/UX designer and front-end developer.",
        ],
      },
      {
        period: "2024",
        title:
          "Full Stack Developer Internship · PT.Brainlens Rekayasa Konsultan",
        points: [
          "Built a web app for managing logistics data with Next.js and Supabase.",
        ],
      },
      {
        period: "2023",
        title:
          "Information Technology System Support Internship · Global Jaya School",
        points: [
          "Reinstalled Windows and macOS",
          "Installed CCTV systems integrated with software",
          "Built a private server using IBM systems",
        ],
      },
    ],
  },
  contact: {
    title: "Let's build something good together.",
    intro:
      "I'm looking for a Frontend Developer role or anything. Email me or send a note and I'll reply immediately.",
    emailLabel: "ilfanzamustafavi@gmail.com",
    timezone: "WIB (UTC+7)",
  },
  footer: {
    left: `© ${new Date().getFullYear()} Ilfanza`,
    right: "Built with Next.js and Tailwind CSS",
  },
  loading: {
    subtitle: "Cooking...",
  },
  // Strings that live in components rather than in a section's own copy.
  ui: {
    skip: "Skip to content",
    navLabel: "Primary",
    loading: "Loading",
    newTab: "(opens in new tab)",
    viewProjects: "View projects",
    downloadCv: "Download CV",
    fullCv: "Download full CV (PDF)",
    cvPdf: "Download CV (PDF)",
    emailMe: "Email me",
    source: "Source code",
    sourceShort: "Source",
    portrait: "3D cat avatar of",
    screenshot: "screenshot",
    placeholder: "placeholder",
    sections: {
      about: "about me",
      skills: "skills",
      projects: "projects",
      experience: "experience",
      contact: "contact",
    },
    contactRows: {
      resume: "Resume",
      location: "Location",
      timezone: "Timezone",
      available: "Available",
      languages: "Languages",
    },
    language: "Language",
    darkMode: "Dark mode",
    openMenu: "Menu",
    closeMenu: "Close menu",
  },
};

export type Site = typeof site;
