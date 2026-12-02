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
            My core strengths are backend architecture, REST and GraphQL API
            design, asynchronous messaging, and reliable data workflows. I use
            TypeScript, Go, Python, PostgreSQL, Redis, Kafka, and cloud
            infrastructure to build secure, observable services.
          </p>
          <p>
            I also work across the stack with React and Next.js, and bring
            experience in CI/CD, testing, performance profiling, mentoring, and
            engineering leadership.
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
