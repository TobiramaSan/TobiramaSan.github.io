/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

import {
  faAws,
  faDocker,
  faGitAlt,
  faGolang,
  faJsSquare,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Loader from "react-loaders";

import AnimatedLetters from "../AnimatedLetters";
import "./index.scss";

const About = () => {
  const aboutArray = "About Me".split("");

  const [letterClass, setLetterClass] = useState("text-animate");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass("text-animate-hover");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="container about-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={aboutArray}
              idx={15}
            />
          </h1>
          <p>
            I’m a Fullstack Software Engineer with more than five years of
            experience building scalable, reliable web products end to end. I
            work across the stack with TypeScript, React, Next.js, Node.js, Go,
            and Python, delivering everything from responsive user interfaces
            and real-time features to secure APIs and cloud-native services.
          </p>
          <p>
            I’ve built identity and single sign-on platforms, an AI-assisted
            immigration product, live monitoring and analytics dashboards, and
            payment integrations. I own features from architecture and API
            design through deployment and production monitoring, and I lead and
            mentor engineers in cross-functional Agile teams. I hold a B.Tech in
            Statistics from the Federal University of Technology, Akure, and
            have completed further training in software engineering (Harvard
            CS50), Google Cloud, and data analytics.
          </p>
        </div>

        <div className="stage-cube-cont">
          <div className="cubespinner">
            <div className="face1">
              <FontAwesomeIcon icon={faPython} color="#4B8BBE" />
            </div>
            <div className="face2">
              <FontAwesomeIcon icon={faAws} color="#F06529" />
            </div>
            <div className="face3">
              <FontAwesomeIcon icon={faDocker} color="#28A4D9" />
            </div>
            <div className="face4">
              <FontAwesomeIcon icon={faGolang} color="#5ED4F4" />
            </div>
            <div className="face5">
              <FontAwesomeIcon icon={faJsSquare} color="#EFD81D" />
            </div>
            <div className="face6">
              <FontAwesomeIcon icon={faGitAlt} color="#EC4D28" />
            </div>
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default About;
