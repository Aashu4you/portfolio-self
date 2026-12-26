"use client";

import Image from "next/image";
import { Award, BookOpen, ExternalLink } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">Continuous learning</span>
            <h2 className="section-title">
              Certifications &amp; <span className="accent">Learning</span>
            </h2>
            <p className="section-subtitle">
              Verified credentials and completed learning material. Coursework is clearly labeled separately from
              official certifications.
            </p>
          </div>
        </Reveal>

        <div className="certifications-grid">
          {certifications.map((cert, index) => {
            const isVerified = cert.status === "Verified Certification";
            const Icon = isVerified ? Award : BookOpen;

            return (
              <Reveal key={`${cert.name}-${cert.issuer}`} delay={index * 0.08}>
                <article className="certification-card panel">
                  {cert.image ? (
                    <div className="certification-image-wrap">
                      <Image
                        src={cert.image}
                        alt={`${cert.name} certificate`}
                        fill
                        className="certification-image"
                        sizes="(max-width: 768px) 100vw, 480px"
                      />
                    </div>
                  ) : null}

                  <div className="certification-top">
                    <div className="service-icon" aria-hidden>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={isVerified ? "cert-status cert-status-verified" : "cert-status"}>
                      {cert.status}
                    </span>
                  </div>

                  <h3>{cert.name}</h3>
                  <p className="certification-issuer">{cert.issuer}</p>

                  {cert.date || cert.credentialId ? (
                    <dl className="certification-meta">
                      {cert.date ? (
                        <div>
                          <dt>Completed</dt>
                          <dd>{cert.date}</dd>
                        </div>
                      ) : null}
                      {cert.credentialId ? (
                        <div>
                          <dt>Credential ID</dt>
                          <dd>{cert.credentialId}</dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}

                  {cert.note ? <p className="certification-note">{cert.note}</p> : null}

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certification-link"
                    >
                      View Credential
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
