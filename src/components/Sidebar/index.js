import "./index.scss";
import {
  faBriefcase,
  faEnvelope,
  faHome,
  faLaptopCode,
  faPhone,
  faScrewdriverWrench,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, NavLink } from "react-router-dom";

import LogoS from "../../assets/images/logo-oa.png";
import LogoSubtitle from "../../assets/images/Oloruntobi_logo_white.svg";

const Sidebar = () => {
  return (
    <>
      <div className="nav-bar">
        <Link className="logo" to="/">
          <img src={LogoS} alt="Logo" />
          <img className="sub-logo" src={LogoSubtitle} alt="Oloruntobi" />
        </Link>
        <nav>
          <NavLink exact="true" activeclassname="active" to="/">
            <FontAwesomeIcon icon={faHome} color="#4d4d4e" />
          </NavLink>
          <NavLink activeclassname="active" className="about-link" to="/about">
            <FontAwesomeIcon icon={faUser} color="#4d4d4e" />
          </NavLink>

          <NavLink
            activeclassname="active"
            className="experience-link"
            to="/experience"
          >
            <FontAwesomeIcon icon={faBriefcase} color="#4d4d4e" />
          </NavLink>

          <NavLink
            activeclassname="active"
            className="projects-link"
            to="/projects"
          >
            <FontAwesomeIcon icon={faLaptopCode} color="#4d4d4e" />
          </NavLink>

          <NavLink
            activeclassname="active"
            className="skills-link"
            to="/skills"
          >
            <FontAwesomeIcon icon={faScrewdriverWrench} color="#4d4d4e" />
          </NavLink>

          <NavLink
            activeclassname="active"
            className="contact-link"
            to="/contact"
          >
            <FontAwesomeIcon icon={faEnvelope} color="#4d4d4e" />
          </NavLink>
        </nav>
        <ul>
          <li>
            <a
              href="mailto:oloruntobialademehin@gmail.com"
              aria-label="Email Oloruntobi"
            >
              <FontAwesomeIcon icon={faEnvelope} color="#b9b9b9" />
            </a>
          </li>
          <li>
            <a href="tel:+2348149767145" aria-label="Call Oloruntobi">
              <FontAwesomeIcon icon={faPhone} color="#b9b9b9" />
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
