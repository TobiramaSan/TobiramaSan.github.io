import { useEffect, useState } from "react";

import Loader from "react-loaders";

import WordCloud from "./wordcloud";
import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

const Skills = () => {
  const [letterClass, setLetterClass] = useState("text-animate");

  const skillsArray = "Skills".split("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="container skills-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={skillsArray}
              idx={15}
            />
            <br />
          </h1>
          <p>
            I build complete web products, from responsive React and Next.js
            interfaces to well-designed REST and GraphQL APIs, event-driven
            services, and the data layers behind them. My core languages are
            TypeScript, JavaScript, Go, and Python, backed by PostgreSQL, Redis,
            and Apache Kafka.
          </p>
          <p>
            On the infrastructure side, I work with Docker, Kubernetes, AWS,
            GCP, and GitHub Actions, with a strong focus on testing, security,
            performance, and observability. I also bring experience in technical
            leadership, mentoring, and Agile delivery.
          </p>
        </div>

        <div className="tagcloud-wrap">
          <WordCloud />
        </div>
      </div>

      <Loader type="pacman" />
    </>
  );
};

export default Skills;
