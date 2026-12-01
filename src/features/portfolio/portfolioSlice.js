import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Kratika Yadav",
  contact: {
    email: "kratika15.work@gmail.com",
    phone: "+91-8090750557",
    linkedin: "https://www.linkedin.com/in/kratika-yadav-373735156/",
    github: "https://github.com/kratika16",
    portfolio: "https://portfolio-kratika.netlify.app/",
  },
  experience: [
    {
      company: "Ernst & Young Global Delivery Services",
      role: "Senior Technical Lead",
      location: "Gurgaon, India",
      duration: "09/2024 - Present",
      projects: [
        {
          name: "Northern Trust",
          role: "Senior Technical Lead",
          duration: "09/2024 - Present",
          description: [
            "Architected a unified multi-application platform for a public-chain digital-asset program, covering Carbon, Zodia, MMF, NTDT and a Kafka simulator with AD-group role-based access.",
            "Built end-to-end Northern Trust Deposit Token and money market fund flows covering metadata setup, mint and hold, unhold, redemptions, transfers and cross-asset swaps.",
            "Built lower-environment test simulators, including a Kafka simulator for MMF feeds and camt.054 message simulation for NTDT.",
            "Created Matrix Zenith for unified transaction visibility across all applications and single-handedly architected the Zodia frontend.",
            "Implemented GraphQL to optimize response times and rendering by 80% across data-heavy modules and delivered 5+ core Carbon features.",
          ],
          tech: ["React.js", "Node.js", "GraphQL", "Redux", "Redux Saga", "Zustand", "Jest", "ag-Grid", "Kafka", "Azure"],
        },
      ],
    },
    {
      company: "Newgen Software Technologies",
      role: "Software Design Engineer",
      location: "Noida, India",
      duration: "03/2023 - 07/2024",
      projects: [
        {
          name: "NewgenOne & Application Designer",
          duration: "03/2023 - 07/2024",
          description: [
            "Led responsive UI development for a WCAG-compliant application, including localized layouts and Arabic RTL support.",
            "Integrated OpenAI APIs with React.js to build AI-driven interactive features.",
            "Optimized API calls and large-dataset handling for a faster, more scalable interface.",
            "Led legacy-to-latest product migration and reviewed UI code, unit tests and integration test cases.",
          ],
          tech: ["React.js", "Redux", "Material UI", "Jest", "OpenAI APIs"],
        },
      ],
    },
    {
      company: "Carnation InfoTech Pvt. Ltd.",
      role: "Software Development Engineer I",
      location: "Lucknow, India",
      duration: "06/2021 - 02/2023",
      projects: [
        {
          name: "Coach USA",
          duration: "06/2021 - 02/2023",
          description: [
            "Delivered client UI changes and resolved interface issues using Tailwind CSS.",
            "Wrote React Testing Library tests and built the user profile section from scratch.",
          ],
          tech: ["React.js", "Redux", "Tailwind CSS", "React Testing Library"],
        },
      ],
    },
  ],
  projects: [
    {
      name: "Realtime Transaction Monitor",
      description: [
        "Streams live updates over WebSockets into a virtualized table handling 100k+ rows, with optimistic UI and role-based views.",
        "Built on a reusable, accessible design system with a Core Web Vitals performance budget enforced in CI.",
        "Uses server-rendered Next.js pages, code splitting and lazy loading for fast initial loads; covered by Jest and Playwright tests.",
      ],
      tech: ["Next.js", "TypeScript", "WebSockets", "Jest", "Playwright"],
    },
    {
      name: "Coach Clone",
      description: [
        "Rebuilt a large US transport ticket-booking platform with a fully responsive Tailwind CSS layout.",
        "Managed state with Redux Toolkit and Redux Thunk on a Firebase backend.",
        "Integrated Stripe for secure payment processing.",
      ],
      tech: ["React.js", "Redux Toolkit", "Redux Thunk", "Firebase", "Stripe", "Tailwind CSS"],
    },
  ],
  skills: [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "Redux",
    "Redux Saga",
    "Zustand",
    "Material UI",
    "Tailwind CSS",
    "ag-Grid",
    "Node.js",
    "GraphQL",
    "Python",
    "SQL",
    "Jest",
    "React Testing Library",
    "Git",
    "Azure",
    "Agentic AI",
    "Data Structures",
    "Algorithms",
    "OOPS",
  ],
  education: {
    degree: "Bachelor of Technology",
    institution: "Institute of Engineering and Technology (IET), Lucknow, UP",
    duration: "07/2017 - 07/2021",
    gpa: "8.17",
    major: "Electronics and Communication Engineering",
  },
  achievements: [
    {
      title: "Achiever Extraordinaire Award",
      description: "Awarded by EY GDS and the Northern Trust client for being the best performer on the team in September 2025 and July 2026.",
    },
    {
      title: "High Five Award",
      description: "Received at Newgen in January 2024.",
    },
    {
      title: "Star Performer Award",
      description: "Received at Carnation InfoTech in August 2021.",
    },
    {
      title: "Agentic AI & Azure AI Certification",
      description: "Earned the EY GDS Agentic AI Bronze badge and Azure AI Foundry GenAI agent certification.",
    },
    {
      title: "Data Structures & Algorithms",
      description: "Solved 200+ data structures and algorithms problems.",
    },
  ],
};

export const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {},
});

export default portfolioSlice.reducer;
