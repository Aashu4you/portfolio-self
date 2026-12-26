"use client";

import { ExternalLink, FileText } from "lucide-react";
import { publications } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Research() {
  return (
    <section id="research" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">Academic work</span>
            <h2 className="section-title">
              Research &amp; <span className="accent">Publications</span>
            </h2>
          </div>
        </Reveal>

        <div className="publications-list">
          {publications.map((paper, index) => (
            <Reveal key={paper.title} delay={index * 0.08}>
              <article className="publication-card panel">
                <div className="publication-head">
                  <div className="experience-icon" aria-hidden>
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="experience-heading">
                    <div className="experience-meta">
                      <span className="cert-status cert-status-verified">{paper.status}</span>
                      <span className="experience-period">{paper.venue}</span>
                    </div>
                    <h3>{paper.title}</h3>
                    <p className="publication-authors">
                      {paper.authors.map((author, authorIndex) => (
                        <span key={author}>
                          {author === "Aashutosh Sharma" ? <strong>{author}</strong> : author}
                          {authorIndex < paper.authors.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                    <p className="experience-org">{paper.affiliation}</p>
                  </div>
                </div>

                <p className="experience-summary">{paper.abstract}</p>

                <ul className="experience-highlights">
                  {paper.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="project-stack">
                  {paper.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>

                {paper.doi || paper.url ? (
                  <a
                    href={paper.url ?? `https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certification-link experience-link"
                  >
                    {paper.doi ? `DOI: ${paper.doi}` : "View Paper"}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
