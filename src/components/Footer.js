import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faCopyright } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 py-8 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="text-center sm:text-left">
          <p>
            <FontAwesomeIcon icon={faCopyright} /> {new Date().getFullYear()}{" "}
            Recipedia. All Rights Reserved.
          </p>
          <p className="text-slate-400 mt-1">
            Designed by{" "}
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/muskangupta3344/"
              className="text-white font-semibold hover:text-orange-400 underline transition-colors"
            >
              Muskan Gupta
            </a>
          </p>
        </div>

        <div className="flex items-center gap-4 text-xl">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.linkedin.com/in/muskangupta3344/"
            aria-label="LinkedIn"
            className="text-slate-300 hover:text-orange-400 transition-colors"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://github.com/muskangupta-commits"
            aria-label="GitHub"
            className="text-slate-300 hover:text-orange-400 transition-colors"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
