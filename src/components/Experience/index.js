import { useEffect, useState } from "react";

import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Loader from "react-loaders";

import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

const workExperience = [
  {
    id: 1,
    company: "Spurt!",
    position: "Senior Backend Engineer",
    duration: "June 2025 – Present",
    location: "Lagos, Nigeria",
    achievements: [
      "Lead the design and maintenance of a central single sign-on (SSO) platform built with TypeScript, Node.js, and Express, unifying authentication across four internal products and more than 50,000 active users.",
      "Architect fault-tolerant, event-driven pipelines with Go and Apache Kafka that process more than 200,000 events daily across billing and notification services with zero message loss.",
      "Reduced API latency by 73% (450 ms to 120 ms) with Redis caching and BullMQ job orchestration, keeping response times under 200 ms at peak load.",
      "Built a centralized observability framework with structured logging (Pino) and automated archival to AWS S3, cutting mean time to resolution for production incidents by 68%.",
      "Lead cross-functional Agile squads in defining REST API contracts and engineering standards, ensuring every microservice meets internal security and performance benchmarks.",
    ],
  },
  {
    id: 2,
    company: "Prelate",
    position: "Senior Backend Engineer — Contract",
    duration: "January 2026 – June 2026",
    location: "Lagos, Nigeria",
    achievements: [
      "Led the technical architecture of an AI-assisted immigration platform built with Node.js and TypeScript, reducing end-to-end application processing time by 42% across multi-step user workflows.",
      "Designed decoupled NestJS microservices that use Microsoft PII detection to redact sensitive applicant data automatically, supporting GDPR and NDPR compliance.",
      "Secured the platform with OAuth2/JWT authentication, role-based access control (RBAC), and AES-256 encryption.",
      "Implemented caching and session management with Redis, PostgreSQL, and Prisma, reducing database query overhead by 35%, and managed containerized deployments on AWS and Heroku.",
      "Served as client solution lead through Spurt!, defining OpenAPI contracts and the engineering roadmap for a six-person development team.",
    ],
  },
  {
    id: 3,
    company: "Yudimy",
    position: "Senior Backend Engineer — Contract",
    duration: "February 2024 – March 2024",
    location: "Lagos, Nigeria",
    achievements: [
      "Re-architected core backend services as concurrent Go workers, increasing request throughput by 85% under stress testing.",
      "Built a real-time WebSocket layer in Go using a hub-and-spoke model, supporting more than 10,000 concurrent connections for live monitoring dashboards.",
      "Modeled application state as strictly typed finite state machines in PostgreSQL, eliminating race conditions and state synchronization errors.",
      "Introduced pprof profiling and k6 load testing to identify CPU bottlenecks, reducing memory usage by 30% before release.",
    ],
  },
  {
    id: 4,
    company: "TiP",
    position: "Senior Backend Engineer — Volunteer",
    duration: "April 2023 – January 2025",
    location: "Lagos, Nigeria",
    achievements: [
      "Built a schema-driven Node.js validation engine for multi-currency payment integrations, reducing custom integration code by 60% and shortening partner onboarding from weeks to days.",
      "Set up GitHub Actions CI/CD pipelines with unit and integration test suites, raising test coverage to 88% and ensuring reproducible builds.",
      "Wrote OpenAPI documentation and integration guides that enabled more than 15 external partners to integrate without dedicated developer support.",
      "Mentored eight junior contributors on TypeScript standards, code review practices, and debugging.",
    ],
  },
  {
    id: 5,
    company: "Afripoint Groups",
    position: "Fullstack Engineer — Data & Analytics",
    duration: "December 2022 – November 2023",
    location: "Lagos, Nigeria",
    achievements: [
      "Delivered analytics dashboards with Next.js and React, backed by automated ETL pipelines that process more than 100,000 records daily and improved query performance by 40%.",
      "Optimized database indexes and GraphQL schemas, reducing network payloads by 55% and eliminating over-fetching across analytics views.",
      "Resolved concurrency race conditions in data ingestion services, achieving 99.9% uptime.",
    ],
  },
  {
    id: 6,
    company: "CodeMania / Forthwith Global",
    position: "Software Developer & Engineering Internships",
    duration: "2020 – 2022",
    location: "Nigeria / Netherlands",
    achievements: [
      "Developed REST APIs and real-time user interface features powered by Firebase Firestore, supporting more than 5,000 active user sessions.",
      "Took part in code reviews and documentation, helping reduce pull request turnaround by 25% across distributed teams.",
    ],
  },
];

const Experience = () => {
  const experienceArray = "Experience".split("");
  const [letterClass, setLetterClass] = useState("text-animate");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="container experience-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={experienceArray}
              idx={15}
            />
          </h1>
          <p>
            I’ve built and shipped products across identity and access,
            AI-assisted workflows, real-time dashboards, data analytics, and
            payments. My work spans architecture, frontend and backend delivery,
            performance, observability, and technical leadership.
          </p>
        </div>

        <div className="experience-container">
          <div className="timeline">
            {workExperience.map((job, index) => (
              <div
                key={job.id}
                className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
              >
                <div className="timeline-marker">
                  <FontAwesomeIcon icon={faBriefcase} />
                </div>
                <div className="timeline-content">
                  <div className="job-header">
                    <h3 className="company-name" style={{ color: "#00ff7f" }}>
                      {job.company}
                    </h3>
                    <h4 className="position">{job.position}</h4>
                    <div className="job-meta">
                      <span className="duration">{job.duration}</span>
                      <span className="location">{job.location}</span>
                    </div>
                  </div>
                  <ul className="achievements">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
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

export default Experience;
