"use client";

import { Briefcase, Code2, ExternalLink } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">Engineering background</span>
            <h2 className="section-title">
              Project <span className="accent">Experience</span>
            </h2>
            <p className="section-subtitle">
              Internship experience alongside independent product development and academic engineering work.
            </p>
          </div>
        </Reveal>

        <div className="experience-list">
          {experience.map((item, index) => {
            const isFormal = item.kind === "Internship" || item.kind === "Full-Time";
            const Icon = isFormal ? Briefcase : Code2;

            return (
              <Reveal key={item.role} delay={index * 0.08}>
                <article className="experience-card panel">
                  <div className="experience-head">
                    <div className="experience-icon" aria-hidden>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="experience-heading">
                      <div className="experience-meta">
                        <span className="experience-kind">{item.kind}</span>
                        <span className="experience-period">{item.period}</span>
                      </div>
                      <h3>{item.role}</h3>
                      <p className="experience-org">{item.organization}</p>
                    </div>
                  </div>

                  <p className="experience-summary">{item.summary}</p>

                  <ul className="experience-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  {item.stack?.length ? (
                    <div className="project-stack">
                      {item.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  ) : null}

                  {item.link ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certification-link experience-link"
                    >
                      {item.link.label}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
