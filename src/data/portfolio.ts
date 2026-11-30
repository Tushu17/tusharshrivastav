export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface ExperienceHighlight {
  title: string;
  role?: string;
  period?: string;
  description: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  highlights?: ExperienceHighlight[];
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
  thumbnail: string;
  featured?: boolean;
  images?: {
    pc: string;
    mobile: string;
  };
}

export interface PortfolioData {
  name: string;
  role: string;
  about: string;
  profileImage: string;
  blogUrl?: string;
  social: SocialLink[];
  skills: {
    frontend: string[];
    backend: string[];
    marketing: string[];
    tools: string[];
  };
  experience: Experience[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  name: "Tushar Shrivastav",
  role: "Product Developer",

  about: `I’m a web developer and digital marketer with hands-on experience building real-world products using JavaScript-based tech stacks. My work sits at the intersection of engineering, product, and growth — where clean code meets practical business outcomes.

I have worked as a freelance developer and as part of startup teams, delivering production-ready applications using React, Next.js, Node.js, Supabase, and modern UI frameworks. I enjoy building systems end-to-end — from frontend experience and backend logic to automation, analytics, and deployment.

Currently, I’m focused on creating AI-driven workflows for visual content generation, combining relevant video assets with tone-aligned audio using AI and LLMs. I’m particularly interested in products that scale through automation, smart tooling, and thoughtful UX.

I value clarity, ownership, and execution. I prefer shipping fewer things well over building many things halfway, and I’m always looking to work on problems that require both technical depth and product thinking.`,

  profileImage: "/images/profilep.webp",
  blogUrl: "",
  social: [
    {
      platform: "Email",
      url: "mailto:tusharshrivastav1711@gmail.com",
      icon: "Mail",
    },
    {
      platform: "Github",
      url: "https://github.com/Tushu17",
      icon: "Github",
    },
    {
      platform: "Linkedin",
      url: "https://www.linkedin.com/in/tushar-shrivastav17/",
      icon: "Linkedin",
    },
    {
      platform: "X",
      url: "https://x.com/Tushar186024",
      icon: "X",
    },
  ],
  skills: {
    frontend: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Redux",
      "HTML",
      "CSS",
      "Tailwind",
    ],
    backend: [
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Supabase",
      "SQL",
      "REST APIs",
    ],
    marketing: [
      "SEO",
      "Google Ads",
      "Email Marketing",
      "CRO",
      "Analytics (GA4)",
    ],
    tools: [
      "Git",
      "n8n",
      "Looker Studio",
      "Vercel",
      "Docker",
      "Figma",
      "Remotion",
    ],
  },
  experience: [
    {
      company: "Upwork and direct clients",
      role: "Freelance Product Consultant & Developer",
      period: "01/2022 – Present",
      description: [
        "Primary technical point of contact on 70+ projects for international clients: diagnosed issues, explained fixes in plain language, and delivered on deadline with consistent 5-star feedback.",
      ],
      highlights: [
        {
          title: "Productive Playhouse",
          role: "QA Tester, AI Product Testing",
          description: [
            "Built repeatable test scenarios for Gemini summarization and notifications and documented reproducible issues in structured reports.",
            "Tested Gemini’s notification feature across real usage scenarios, verifying delivery, display and behavior.",
            "Documented issues in structured feedback to help improve AI product quality.",
          ],
        },
        {
          title: "omegleapp.me",
          role: "Developer & Growth Lead",
          description: [
            "Built and grew omegleapp.me, a responsive React web application, to 2,000 concurrent active users and 30,000+ total users.",
            "Incorporated real-time user feedback into agile development cycles, improving functionality, retention and overall user experience.",
            "Built and ran online marketing campaigns and grew the social media community to drive user acquisition and engagement.",
          ],
        },
        {
          title: "Expensify",
          role: "Bug Reporting & Contributions",
          description: [
            "Reported 50+ bugs on GitHub Issues with reproduction steps and expected vs. actual behavior; made 10+ contributions.",
            "Executed QA testing for performance and functionality to ensure results met high standards.",
          ],
        },
      ],
    },
  ],
  projects: [
    {
      title: "Newsifai",
      description:
        "A revolutionary AI-powered news platform that delivers 'information wrapped in entertainment'. Newsifai leverages advanced AI pipelines to curate, summarize, and present personalized news content, making users smarter with every scroll. Built with a complex architecture involving autonomous video generation, AI content analysis, and a high-performance Next.js frontend, it represents the future of digital news consumption.",
      techStack: ["Next.js", "React", "Tailwind CSS", "Supabase", "AI/LLMs"],
      link: "https://newsifai.com",
      github: "", // Private codebase
      thumbnail: "/images/projects/newsifai-pc-photo.webp",
      featured: true,
      images: {
        pc: "/images/projects/newsifai-pc-photo.webp",
        mobile: "/images/projects/newsifai-mobile-photo2.webp",
      },
    },
    {
      title: "visualsifai",
      description:
        "Currently working on a more efficient way to create visual content by combining relevant video assets with audio tailored to deliver the message in the right tone using AI and LLMs.",
      techStack: [
        "Remotion",
        "Next.js",
        "React",
        "Docker",
        "firebase",
        "Node.js",
        "Express",
      ],
      link: "https://visualsifai.vercel.app/",
      github: "",
      thumbnail: "/images/projects/visualsifai.webp",
    },
    {
      title: "treasrup",
      description:
        "E-commerce platform with secure payments, intuitive product upload flows, and responsive UI, built using Next.js and Supabase.",
      techStack: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "postgresql",
        "Node.js",
        "Express",
      ],
      link: "https://treasrup.vercel.app/",
      github: "",
      thumbnail: "/images/projects/treasrup.webp",
    },
    {
      title: "Zoopster-clothing",
      description: "Ecommerce website for selling products.",
      techStack: ["Next.js", "React", "firebase", "Node.js", "Express"],
      link: "https://zoopster-clothing.vercel.app/",
      github: "",
      thumbnail: "/images/projects/zoopster-clothing.webp",
    },
  ],
};
