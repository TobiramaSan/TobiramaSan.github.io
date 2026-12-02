/* eslint-disable no-unused-vars */
import { useRef } from "react";

import LogoS from "../../../assets/images/logo-oa.svg";
import "./index.scss";

const Logo = () => {
  const bgRef = useRef();
  const outlineLogoRef = useRef();
  const solidLogoRef = useRef();

  return (
    <div className="logo-container" ref={bgRef}>
      <img
        className="solid-logo"
        ref={solidLogoRef}
        src={LogoS}
        draggable="false"
        alt="Oloruntobi monogram"
      />

      <svg
        width="559pt"
        height="897pt"
        version="1.0"
        viewBox="0 0 559 897"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          className="svg-container"
          transform="translate(0 457) scale(.1 -.1)"
          fill="none"
        >
          <ellipse ref={outlineLogoRef} cx="2800" cy="0" rx="1900" ry="3500" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
