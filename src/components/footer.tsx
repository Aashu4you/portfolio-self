import { Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-name">
            {portfolioData.name}
            <span className="accent">.</span>
          </p>
          <p>{portfolioData.intro}</p>
          <div className="footer-socials">
            <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a href={portfolioData.socialLinks.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
              <LeetCodeIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${portfolioData.email}`} aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4>Navigate</h4>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#education">Education</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#research">Research</a>
            </li>
            <li>
              <a href="#certifications">Certifications</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Resources</h4>
          <ul>
            <li>
              <a href={portfolioData.resumeHref} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
            <li>
              <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={portfolioData.socialLinks.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {portfolioData.name}. Built with Next.js.
        </p>
        <a href="#hero">Back to top</a>
      </div>
    </footer>
  );
}
