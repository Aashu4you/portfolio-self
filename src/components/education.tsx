"use client";

import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">Academic background</span>
            <h2 className="section-title">
              My <span className="accent">Education</span>
            </h2>
          </div>
        </Reveal>

        <div className="education-list">
          {education.map((item, index) => {
            const hasDistinction = Boolean(item.highlights?.some((h) => h.toLowerCase().includes("3rd")));
            const Icon = hasDistinction ? Award : GraduationCap;

            return (
              <Reveal key={`${item.institution}-${item.degree}`} delay={index * 0.08}>
                <article className="education-card panel">
                  <div className="experience-head">
                    <div className="experience-icon" aria-hidden>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="experience-heading">
                      <div className="experience-meta">
                        <span className="experience-period">{item.period}</span>
                        {item.score ? <span className="experience-kind">{item.score}</span> : null}
                      </div>
                      <h3>{item.degree}</h3>
                      <p className="experience-org">{item.institution}</p>
                    </div>
                  </div>

                  {item.highlights?.length ? (
                    <ul className="experience-highlights">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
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
