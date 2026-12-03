import { useEffect, useState } from "react";

import {
  faCode,
  faCodeBranch,
  faExternalLinkAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Loader from "react-loaders";

import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

// Products built and contributed to, compiled from GitHub activity and the résumé.
// Private repositories have no code link; describe them at product level only.
const projects = [
  // ── Professional work ───────────────────────────────────────────────
  {
    id: 1,
    title: "Score — Business Operations Platform",
    description:
      "A fullstack platform that runs bookings, events, invoicing, newsletters, and subscriptions for businesses, with a secure REST API and a server-rendered React frontend.",
    technologies: [
      "NestJS",
      "React",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Stripe",
      "GCP",
    ],
    category: "Professional",
    status: "In Progress",
    year: "2025–2026",
    company: "Spurt! · Backend & frontend",
    features: [
      "Booking, event, invoicing, and subscription modules behind a secured REST API",
      "Stripe payments, AWS S3 storage, and Google Calendar integration",
      "Containerized deployments on Google Cloud with structured logging",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 2,
    title: "Prelate — AI-Assisted Immigration Platform",
    description:
      "Backend for a digital immigration consultancy covering study, visa, and relocation pathways, with AI-assisted onboarding, a service marketplace, and consultation booking.",
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "AWS",
    ],
    category: "Professional",
    status: "In Progress",
    year: "2026",
    company: "Prelate · Backend architecture",
    features: [
      "AI-driven chat onboarding powered by Google Gemini",
      "Marketplace, availability, and booking lifecycle workflows",
      "Media processing and delivery with AWS S3, MediaConvert, and CloudFront",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 3,
    title: "Niidle — Immigration Community Platform",
    description:
      "A community platform that connects immigration clients with consultants for networking, collaboration, and consultations, supported by a multilingual marketing site.",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Socket.IO",
      "Tailwind CSS",
      "Astro",
    ],
    category: "Professional",
    status: "In Progress",
    year: "2026",
    company: "Prelate · Frontend",
    features: [
      "Real-time messaging and in-app video calls",
      "Rich-text posts, profiles, ratings, and image cropping",
      "Static marketing site in English, French, Spanish, and Arabic",
    ],
    images: [],
    githubUrl: null,
    liveUrl: "https://niidle.com",
    isPrivate: true,
  },
  {
    id: 4,
    title: "Prelate Admin Portal & Single Sign-On",
    description:
      "An internal administration portal and a standalone sign-in gateway shared across Prelate products, built with security as a first-class requirement.",
    technologies: [
      "React",
      "TypeScript",
      "OAuth 2.0",
      "Zod",
      "TanStack Query",
      "Vercel",
    ],
    category: "Professional",
    status: "In Progress",
    year: "2026",
    company: "Prelate · Frontend & security",
    features: [
      "OAuth 2.0 with PKCE and role-gated access",
      "Applicant, consultant, booking, and dispute management views",
      "CI pipeline with secret scanning, SAST, and dependency policy checks",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 5,
    title: "SpurtX Core & Toolkit",
    description:
      "Contributions to Spurt's core platform service and its Toolkit web app, spanning subscriptions, scheduling, and content tools.",
    technologies: [
      "NestJS",
      "Prisma",
      "React",
      "Vite",
      "Chakra UI",
      "Stripe",
      "Sentry",
    ],
    category: "Professional",
    status: "In Progress",
    year: "2025–2026",
    company: "Spurt! · Fullstack",
    features: [
      "Stripe subscriptions and webhook handling",
      "Google Calendar and Google Meet scheduling integrations",
      "Rich-text editing and error monitoring in the Toolkit app",
    ],
    images: [],
    githubUrl: null,
    liveUrl: "https://toolkit-frontend.vercel.app",
    isPrivate: true,
  },
  {
    id: 6,
    title: "Ukazi — Mentorship Platform",
    description:
      "A platform that connects mentors and students through connection requests and scheduled one-on-one sessions, with tools for administrators to vet mentors.",
    technologies: [
      "Next.js",
      "NestJS",
      "MongoDB",
      "BullMQ",
      "Socket.IO",
      "Redux Toolkit",
    ],
    category: "Professional",
    status: "Completed",
    year: "2026",
    company: "Ukazi Africa · Fullstack",
    features: [
      "Meeting invites with status tracking and generated meeting links",
      "Automated email notifications to both parties",
      "Calendar views, analytics charts, and Google sign-in",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 7,
    title: "IyikaTrace — Agricultural Traceability Platform",
    description:
      "A farm-to-consumer traceability platform that assigns trace IDs to produce batches and records every supply-chain checkpoint for compliance and food safety.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "Vue",
      "Firebase",
    ],
    category: "Professional",
    status: "Completed",
    year: "2025",
    company: "CodeGreen Africa · Backend & web",
    features: [
      "FastAPI service for batches, checkpoints, and chain of custody",
      "Containerized local and production setup with Docker Compose",
      "Vue 3 and Firebase waitlist site for IyikaFarms",
    ],
    images: [],
    githubUrl: "https://github.com/CodeGreenAfrica/IyikaTrace",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 8,
    title: "Shirelearn — Ed-Tech Website",
    description:
      "The public website for an online learning bootcamp, with animated, responsive pages and Firebase-backed sign-up.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Firebase Auth",
      "Material UI",
      "Framer Motion",
    ],
    category: "Professional",
    status: "Completed",
    year: "2025",
    company: "Shirewood · Frontend",
    features: [
      "Motion-driven landing sections and responsive layouts",
      "Validated forms with React Hook Form and Zod",
      "Firebase authentication for applicants",
    ],
    images: [],
    githubUrl: null,
    liveUrl: "https://shirelearn-home.vercel.app",
    isPrivate: true,
  },
  {
    id: 9,
    title: "MonieRemit — Mobile App",
    description:
      "Laid the foundation of a cross-platform mobile app for a remittance service, setting up navigation, authentication, and the project structure.",
    technologies: ["React Native", "Expo", "Expo Router", "TypeScript"],
    category: "Professional",
    status: "Completed",
    year: "2026",
    company: "MonieRemit · Mobile",
    features: [
      "File-based navigation with Expo Router",
      "Google sign-in integration",
      "EAS build configuration for iOS and Android",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },

  // ── Personal & freelance ────────────────────────────────────────────
  {
    id: 10,
    title: "RizzaInc — E-Commerce Store",
    description:
      "A fullstack online store with a React storefront, Stripe checkout through a serverless Express API, and order history stored in Firebase.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Stripe",
      "Firebase",
      "Zustand",
    ],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2024–2025",
    company: "Sole developer",
    features: [
      "Stripe Checkout with success and cancellation flows",
      "Serverless Express API deployed on Vercel",
      "Product catalog, pagination, and order tracking",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 11,
    title: "Youths in Agric — Organisation Website",
    description:
      "A content-rich website for a youth agriculture organisation, presenting its events, projects, news, and opportunities, with sign-up forms for volunteers.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Cloudinary",
      "Material UI",
      "Framer Motion",
    ],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2024",
    company: "Sole developer",
    features: [
      "Upcoming and past events, tours, workshops, and outreach pages",
      "News and opportunity listings with detail views",
      "Waitlist and impact forms with email notifications",
    ],
    images: [],
    githubUrl: null,
    liveUrl: "https://youths-in-agric.vercel.app",
    isPrivate: true,
  },
  {
    id: 12,
    title: "Peasier — Business Onboarding Dashboard",
    description:
      "A web dashboard for business onboarding, with typed API clients generated from OpenAPI specifications, authentication, and company KYC flows.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "OpenAPI",
      "Zodios",
    ],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2025",
    company: "Frontend",
    features: [
      "API clients generated from OpenAPI specs",
      "Sign-up and authentication service layer",
      "Multi-step company KYC forms and dashboard",
    ],
    images: [],
    githubUrl: "https://github.com/TobiramaSan/Peasier",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 13,
    title: "WorkerGen — Analytics Dashboard",
    description:
      "An analytics dashboard with filterable data grids and interactive, switchable chart views.",
    technologies: [
      "Next.js",
      "TypeScript",
      "MUI Data Grid",
      "Chart.js",
      "Zustand",
    ],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2024",
    company: "Sole developer",
    features: [
      "Typed autocomplete filters",
      "Toggle between chart, bar-chart, and stacked-bar views",
      "Global state management with Zustand",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
  },
  {
    id: 14,
    title: "Travel Brand Websites — VoloVertex & Irinajo",
    description:
      "Single-page marketing websites for two travel and mobility brands, designed to turn visitors into enquiries.",
    technologies: ["React", "Vite", "Motion", "JavaScript"],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2026",
    company: "Freelance",
    features: [
      "Content-driven pages managed from a single data file",
      "Responsive layouts with a sticky header and mobile menu",
      "Enquiry forms and WhatsApp, phone, and email calls to action",
    ],
    images: [],
    githubUrl: "https://github.com/TobiramaSan/volovertex",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 15,
    title: "Finance Digest — Market News App",
    description:
      "A responsive, accessible market-news application with its own backend service for fetching and serving financial headlines.",
    technologies: ["React", "TypeScript", "Node.js", "Framer Motion"],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2025",
    company: "Technical assessment",
    features: [
      "Semantic HTML and ARIA for screen-reader support",
      "Client-side pagination and caching",
      "Graceful loading and error states",
    ],
    images: [],
    githubUrl: "https://github.com/TobiramaSan/Blott_News",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 16,
    title: "Crypto Tracker — Mobile App",
    description:
      "A React Native app for tracking cryptocurrency prices, with tab navigation, saved preferences, and smooth native interactions.",
    technologies: ["React Native", "Expo", "JavaScript", "Tailwind CSS"],
    category: "Personal & Freelance",
    status: "Completed",
    year: "2023–2024",
    company: "Sole developer",
    features: [
      "Bottom-tab and stack navigation",
      "Persistent local storage for user preferences",
      "Animations and haptic feedback",
    ],
    images: [],
    githubUrl: "https://github.com/TobiramaSan/RiffTrialCryptoApp",
    liveUrl: null,
    isPrivate: false,
  },

  // ── Open source & contributions ─────────────────────────────────────
  {
    id: 17,
    title: "Supply-Chain Malware Cleanup Toolkit",
    description:
      "Open-source shell tooling to detect and remove an obfuscated loader that a supply-chain attack injected into build and configuration files across repositories.",
    technologies: ["Bash", "Git", "Security"],
    category: "Open Source",
    status: "Completed",
    year: "2026",
    company: "Author",
    features: [
      "Scans repositories and hosts by payload content, not filename",
      "Triage and automated clean-up scripts",
      "Heuristics for detecting obfuscated code",
    ],
    images: [],
    githubUrl: "https://github.com/TobiramaSan/build-config-loader-cleanup",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 18,
    title: "The Intern Place — Frontend",
    description:
      "Volunteer contributions to an internship-matching platform, building dashboard and support screens for students and companies.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Storybook",
    ],
    category: "Open Source",
    status: "Completed",
    year: "2024–2025",
    company: "TiP · Volunteer",
    features: [
      "Company dashboard",
      "Help Center screens",
      "Restructured admin and settings modules",
    ],
    images: [],
    githubUrl: "https://github.com/The-Intern-Place/TiP_Frontend",
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 19,
    title: "Mchango — Rotating Savings dApp",
    description:
      "A community savings and contribution platform built on smart contracts, where I contributed frontend features and wallet integration.",
    technologies: ["Next.js", "React", "Ethers.js", "Solidity", "Tailwind CSS"],
    category: "Open Source",
    status: "Completed",
    year: "2023–2024",
    company: "Contributor",
    features: [
      "Contract actions for joining groups and premium subscriptions",
      "Wallet connection with Ethers.js",
      "Groups and chat interface updates",
    ],
    images: [],
    githubUrl: "https://github.com/Mchango/mchango",
    liveUrl: "https://mchango-one.vercel.app",
    isPrivate: false,
  },
  {
    id: 20,
    title: "CollabBoard",
    description:
      "A minimalist productivity app that combines boards, notes, and tasks. I introduced Zustand for application state management.",
    technologies: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
    category: "Open Source",
    status: "Completed",
    year: "2025",
    company: "Contributor · Merged pull request",
    features: [
      "Introduced Zustand for application state",
      "Dependency and configuration updates",
    ],
    images: [],
    githubUrl: "https://github.com/HaswanthTamil/CollabBoard",
    liveUrl: "https://collabboard-ten.vercel.app",
    isPrivate: false,
  },

  // ── Case studies (from résumé) ──────────────────────────────────────
  {
    id: 21,
    title: "Low-Latency Financial State Synchronization System",
    description:
      "Built a high-frequency state synchronization engine with Go and WebSockets that kept client interfaces 99.9% consistent during heavy data ingestion.",
    technologies: ["Go", "WebSockets", "Redis", "PostgreSQL", "Docker"],
    category: "Case Studies",
    status: "Completed",
    year: "2024",
    company: "Lead Developer · Lagos, Nigeria",
    features: [
      "Real-time UI updates with 99.9% client consistency",
      "Client-side caching and session integrity controls",
      "State synchronization across distributed nodes",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 22,
    title: "Real-Time Market Data Pipeline Engine",
    description:
      "Engineered a high-throughput data reconciliation engine using gRPC streams and delta updates, powering React dashboards that stay responsive during traffic spikes.",
    technologies: ["TypeScript", "Node.js", "gRPC", "Apache Kafka", "React"],
    category: "Case Studies",
    status: "Completed",
    year: "2023",
    company: "Systems Engineer · Rotterdam, Netherlands",
    features: [
      "gRPC streaming with delta updates for order book changes",
      "Diff compression and structural sharing to eliminate rendering lag",
      "Responsive React dashboards during volatility spikes",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: false,
  },
  {
    id: 23,
    title: "Immutable Build & Deployment Verification System",
    description:
      "Designed an automated CI/CD pipeline with content-addressed builds and cryptographic manifest signing, making every release verifiable and audit-ready.",
    technologies: ["GitHub Actions", "AWS S3", "CloudFront", "Docker", "Shell"],
    category: "Case Studies",
    status: "Completed",
    year: "2022–2023",
    company: "DevOps / Infrastructure Engineer · Amsterdam, Netherlands",
    features: [
      "Content-addressed builds and signed release manifests",
      "Global CDN caching with AWS S3 and CloudFront",
      "High availability during traffic surges",
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: false,
  },
];

const Projects = () => {
  const projectsArray = "Projects".split("");
  const [letterClass, setLetterClass] = useState("text-animate");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Get unique categories for filtering
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  // Filter projects based on selected category
  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="container projects-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={projectsArray}
              idx={15}
            />
          </h1>
          <p>
            Products I’ve built and contributed to across company, freelance,
            and open-source work, backed by more than 1,000 pull requests.
            Projects marked private are closed-source, so they are described at
            a product level.
          </p>

          {/* Category Filter */}
          <div className="filter-container">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? "active" : ""}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-container">
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="project-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Images Section - with provision for multiple images */}
                {project.images && project.images.length > 0 && (
                  <div className="project-images">
                    <div className="image-carousel">
                      {project.images.map((image, idx) => (
                        <img
                          key={idx}
                          src={image}
                          alt={`${project.title} ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="project-content">
                  <div className="project-header">
                    <div className="project-meta">
                      <span className="category">{project.category}</span>
                      <span className="year">{project.year}</span>
                      <span
                        className={`status ${project.status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="company">{project.company}</p>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <FontAwesomeIcon icon={faCodeBranch} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.isPrivate && (
                      <span className="private-indicator">
                        <FontAwesomeIcon icon={faCode} />
                        <span>Private Repository</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Projects;
