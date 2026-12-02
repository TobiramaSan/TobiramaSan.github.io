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
      "Design and maintain a central SSO platform for four internal products and more than 50,000 active user identities.",
      "Built Go and Kafka pipelines processing more than 200,000 financial events daily across billing and notification services with zero message loss.",
      "Reduced API latency by 73%, from 450 ms to 120 ms, through Redis caching and BullMQ orchestration.",
      "Introduced structured logging and AWS S3 archival, reducing production incident resolution time by 68%.",
      "Lead cross-functional squads on REST API contracts, security standards, and performance.",
    ],
  },
  {
    id: 2,
    company: "Prelate",
    position: "Senior Backend Engineer — Contract",
    duration: "January 2026 – June 2026",
    location: "Lagos, Nigeria",
    achievements: [
      "Led backend architecture for an AI-assisted immigration platform, reducing application processing time by 42%.",
      "Built NestJS microservices with Microsoft PII detection, OAuth2/JWT access controls, RBAC, and AES-256 encryption.",
      "Used Redis, PostgreSQL, and Prisma to cut database query overhead by 35%; coordinated deployments on AWS and Heroku.",
      "Defined OpenAPI contracts and the engineering roadmap for a six-person team as client solution lead via Spurt!.",
    ],
  },
  {
    id: 3,
    company: "Yudimy",
    position: "Senior Backend Engineer — Contract",
    duration: "February 2024 – March 2024",
    location: "Lagos, Nigeria",
    achievements: [
      "Redesigned backend services as concurrent Go workers, improving request throughput by 85% in stress tests.",
      "Built a Go WebSocket communication layer supporting more than 10,000 concurrent connections for live dashboards.",
      "Used PostgreSQL state models, pprof, and k6 to address concurrency and performance, cutting memory use by 30% before release.",
    ],
  },
  {
    id: 4,
    company: "TiP",
    position: "Senior Backend Engineer — Volunteer",
    duration: "April 2023 – January 2025",
    location: "Lagos, Nigeria",
    achievements: [
      "Created a schema-driven validation engine for multi-currency payments, reducing custom integration code by 60% and shortening partner onboarding from weeks to days.",
      "Built CI/CD pipelines and test suites that raised coverage to 88%.",
      "Wrote OpenAPI guides used by more than 15 partners and mentored eight junior contributors.",
    ],
  },
  {
    id: 5,
    company: "Afripoint Groups",
    position: "Fullstack Engineer — Data & Analytics",
    duration: "December 2022 – November 2023",
    location: "Lagos, Nigeria",
    achievements: [
      "Built ETL pipelines processing more than 100,000 records daily, improving analytics query speed by 40%.",
      "Optimized database indexes and GraphQL queries, reducing network payloads by 55%.",
      "Audited concurrency in data pipelines and achieved 99.9% uptime for ingestion services.",
    ],
  },
  {
    id: 6,
    company: "CodeMania / Forthwith Global",
    position: "Software Developer & Engineering Internships",
    duration: "2020 – 2022",
    location: "Nigeria / Netherlands",
    achievements: [
      "Developed REST APIs and real-time interfaces using Firebase Firestore streams for more than 5,000 active user sessions.",
      "Contributed to code reviews and documentation, reducing pull request review time by 25% across distributed teams.",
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
            I build secure, reliable backend services for financial platforms,
            data products, and complex workflows. My work spans architecture,
            delivery, observability, and technical leadership.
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
