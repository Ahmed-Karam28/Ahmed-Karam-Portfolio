import React from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import useCairoTime from "../../useCairoTime";

/* Footer · quiet colophon. Identity, local time, socials, back to top. */
const Footer = () => {
  const time = useCairoTime();
  const reduce = useReducedMotion();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <img
            src="/generated/ak-logo.webp"
            className="footer-mark"
            alt="Ahmed Karam"
          />
          <p className="site-footer-meta">
            © {new Date().getFullYear()} Ahmed Karam · Cairo, EG {time}
          </p>
        </div>

        <div className="site-footer-links">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={16} aria-hidden="true" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} aria-hidden="true" />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email">
            <Mail size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
            }
            aria-label="Back to top"
          >
            Top
            <ArrowUp size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
