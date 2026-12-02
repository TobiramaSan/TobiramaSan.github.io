import { useEffect, useState } from "react";

import {
  faCodeBranch,
  faExternalLinkAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Loader from "react-loaders";

import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

// Projects from Oloruntobi's résumé
const projects = [
  {
    id: 1,
    title: "Low-Latency Financial State Synchronization System",
    description:
      "Built a high-frequency state synchronization engine with Go and WebSockets that kept client interfaces 99.9% consistent during heavy data ingestion.",
    technologies: ["Go", "WebSockets", "Redis", "PostgreSQL", "Docker"],
    category: "Real-Time Systems",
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
    id: 2,
    title: "Real-Time Market Data Pipeline Engine",
    description:
      "Engineered a high-throughput data reconciliation engine using gRPC streams and delta updates, powering React dashboards that stay responsive during traffic spikes.",
    technologies: ["TypeScript", "Node.js", "gRPC", "Apache Kafka", "React"],
    category: "Fullstack & Data",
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
    id: 3,
    title: "Immutable Build & Deployment Verification System",
    description:
      "Designed an automated CI/CD pipeline with content-addressed builds and cryptographic manifest signing, making every release verifiable and audit-ready.",
    technologies: ["GitHub Actions", "AWS S3", "CloudFront", "Docker", "Shell"],
    category: "DevOps & Cloud",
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
            Selected projects spanning real-time systems, fullstack data
            products, and cloud infrastructure, each built with a focus on
            performance, reliability, and a smooth user experience.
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
                        className={`status ${project.status.toLowerCase()}`}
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
