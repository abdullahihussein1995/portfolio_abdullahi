export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured?: boolean;
  span?: "large" | "tall" | "normal";
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface TechItem {
  name: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AI-Powered Analytics Platform",
    description:
      "A comprehensive analytics dashboard with real-time data visualization and machine learning insights.",
    image: "/projects/analytics.jpg",
    tags: ["React", "Python", "TensorFlow", "D3.js"],
    link: "https://example.com",
    github: "https://github.com",
    featured: true,
    span: "large",
  },
  {
    id: "2",
    title: "E-Commerce Microservices",
    description:
      "Scalable microservices architecture for a high-traffic e-commerce platform.",
    image: "/projects/ecommerce.jpg",
    tags: ["Node.js", "Docker", "Kubernetes", "PostgreSQL"],
    link: "https://example.com",
    github: "https://github.com",
    span: "tall",
  },
  {
    id: "3",
    title: "Mobile Banking App",
    description:
      "Secure and intuitive mobile banking application with biometric authentication.",
    image: "/projects/banking.jpg",
    tags: ["React Native", "TypeScript", "Node.js"],
    github: "https://github.com",
    span: "normal",
  },
  {
    id: "4",
    title: "Real-Time Collaboration Tool",
    description:
      "A Figma-like collaboration platform with real-time cursors and live editing.",
    image: "/projects/collab.jpg",
    tags: ["Next.js", "WebSockets", "Redis", "PostgreSQL"],
    link: "https://example.com",
    span: "normal",
  },
  {
    id: "5",
    title: "DevOps Automation Suite",
    description:
      "Infrastructure as code toolkit for automated cloud deployments and monitoring.",
    image: "/projects/devops.jpg",
    tags: ["Go", "Terraform", "AWS", "Prometheus"],
    github: "https://github.com",
    span: "large",
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Senior Software Engineer",
    company: "Tech Company",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: [
      "Led development of core platform features serving 10M+ users",
      "Architected microservices infrastructure reducing latency by 40%",
      "Mentored team of 5 engineers and established code review practices",
    ],
    technologies: ["TypeScript", "React", "Node.js", "AWS", "PostgreSQL"],
  },
  {
    id: "2",
    title: "Software Engineer",
    company: "Startup Inc",
    location: "New York, NY",
    period: "2020 - 2022",
    description: [
      "Built real-time collaboration features using WebSockets",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Developed mobile app with React Native reaching 100k downloads",
    ],
    technologies: ["React", "Python", "Docker", "MongoDB", "Redis"],
  },
  {
    id: "3",
    title: "Junior Developer",
    company: "Digital Agency",
    location: "Austin, TX",
    period: "2018 - 2020",
    description: [
      "Developed responsive web applications for various clients",
      "Collaborated with designers to implement pixel-perfect UIs",
      "Optimized database queries improving page load times by 50%",
    ],
    technologies: ["JavaScript", "Vue.js", "PHP", "MySQL"],
  },
];

export const techStack: TechItem[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Python", icon: "python" },
  { name: "Go", icon: "go" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Redis", icon: "redis" },
  { name: "Docker", icon: "docker" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "AWS", icon: "aws" },
  { name: "GraphQL", icon: "graphql" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Figma", icon: "figma" },
  { name: "Git", icon: "git" },
];

export const personalInfo = {
  name: "Abdullahi Hussein",
  title: "Software Engineer",
  tagline: "Building digital experiences that matter",
  bio: `I'm a passionate software engineer with expertise in building scalable
        web applications and cloud infrastructure. I love turning complex problems
        into elegant solutions and am always exploring new technologies.`,
  email: "hello@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resume: "/resume.pdf",
};
