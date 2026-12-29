"use client";

import Image from "next/image";
import { useMemo, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Database,
  ExternalLink,
  FileSearch,
  GalleryHorizontal,
  Hand,
  LayoutGrid,
  Leaf,
  Lock,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";
import { projectFilters, projects, type ProjectCategory } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { GitHubIcon } from "@/components/icons";

const icons = {
  brain: Brain,
  hands: Hand,
  leaf: Leaf,
  book: BookOpen,
  stethoscope: Stethoscope,
  database: Database,
  fileSearch: FileSearch,
  shoppingBag: ShoppingBag,
};

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [index, setIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");

  const filtered = useMemo(
    () => projects.filter((project) => filter === "all" || project.category === filter),
    [filter],
  );

  const active = filtered[index] ?? filtered[0];
  const Icon = active ? icons[active.icon as keyof typeof icons] : Brain;
  const previewHref = active?.demo ?? active?.github;

  const go = (direction: -1 | 1) => {
    if (!filtered.length) return;
    setIndex((prev) => (prev + direction + filtered.length) % filtered.length);
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">What I&apos;ve built</span>
            <h2 className="section-title">
              Featured <span className="accent">Projects</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="projects-toolbar">
            <div className="project-filters" role="tablist" aria-label="Project filters">
              {projectFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={filter === item.id ? "filter-btn active" : "filter-btn"}
                  onClick={() => {
                    setFilter(item.id);
                    setIndex(0);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="view-toggle" role="group" aria-label="Project layout">
              <button
                type="button"
                className={viewMode === "carousel" ? "view-toggle-btn active" : "view-toggle-btn"}
                aria-pressed={viewMode === "carousel"}
                onClick={() => setViewMode("carousel")}
              >
                <GalleryHorizontal className="h-4 w-4" />
                Carousel
              </button>
              <button
                type="button"
                className={viewMode === "grid" ? "view-toggle-btn active" : "view-toggle-btn"}
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
                Grid
              </button>
            </div>
          </div>
        </Reveal>

        {viewMode === "carousel" ? (
          <div
            className="projects-carousel"
            aria-live="polite"
            tabIndex={0}
            aria-label="Project showcase carousel. Use left and right arrow keys to navigate."
            onKeyDown={handleCarouselKeyDown}
          >
            <AnimatePresence mode="wait">
              {active ? (
                <motion.article
                  key={active.title}
                  className="project-showcase"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                >
                  {previewHref ? (
                    <a
                      href={previewHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-visual"
                      style={{ ["--project-accent" as string]: active.accent }}
                      aria-label={`${active.title} — open ${active.demo ? "live demo" : "GitHub repository"}`}
                    >
                      <Image
                        src={active.image}
                        alt={`${active.title} preview`}
                        fill
                        className="project-image"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized={active.image.endsWith(".gif")}
                      />
                      <div className="project-visual-icon" aria-hidden>
                        <Icon className="h-10 w-10" />
                      </div>
                      <span className="project-visual-hint">
                        {active.demo ? "Open live demo" : "View on GitHub"}
                      </span>
                    </a>
                  ) : (
                    <div
                      className="project-visual project-visual-static"
                      style={{ ["--project-accent" as string]: active.accent }}
                    >
                      <Image
                        src={active.image}
                        alt={`${active.title} preview`}
                        fill
                        className="project-image"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized={active.image.endsWith(".gif")}
                      />
                      <div className="project-visual-icon" aria-hidden>
                        <Icon className="h-10 w-10" />
                      </div>
                    </div>
                  )}
                  <div className="project-body">
                    <div className="project-meta">
                      <span>{active.type}</span>
                      <span>{active.year}</span>
                    </div>
                    <h3>{active.title}</h3>
                    <p>{active.description}</p>
                    {active.highlights?.length ? (
                      <ul className="project-highlights">
                        {active.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                    {active.note ? <p className="project-note">{active.note}</p> : null}
                    <div className="project-stack">
                      {active.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {active.github ? (
                        <a href={active.github} target="_blank" rel="noopener noreferrer">
                          <GitHubIcon className="h-4 w-4" />
                          View on GitHub
                        </a>
                      ) : active.visibility === "private" ? (
                        <span className="project-badge">
                          <Lock className="h-4 w-4" />
                          Private repository
                        </span>
                      ) : (
                        <span className="project-badge">Repository link not added yet</span>
                      )}
                      {active.demo ? (
                        <a href={active.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>

            <div className="carousel-controls">
              <button type="button" className="carousel-btn" onClick={() => go(-1)} aria-label="Previous project">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="carousel-dots">
                {filtered.map((project, dotIndex) => (
                  <button
                    key={project.title}
                    type="button"
                    className={dotIndex === index ? "carousel-dot active" : "carousel-dot"}
                    onClick={() => setIndex(dotIndex)}
                    aria-label={`Go to ${project.title}`}
                    aria-current={dotIndex === index ? "true" : undefined}
                  />
                ))}
              </div>
              <button type="button" className="carousel-btn" onClick={() => go(1)} aria-label="Next project">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project) => {
              const CardIcon = icons[project.icon as keyof typeof icons] ?? Brain;
              const cardHref = project.demo ?? project.github;

              return (
                <article key={project.title} className="project-grid-card">
                  {cardHref ? (
                    <a
                      href={cardHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-grid-visual"
                      style={{ ["--project-accent" as string]: project.accent }}
                      aria-label={`${project.title} — open ${project.demo ? "live demo" : "GitHub repository"}`}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        className="project-image"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="project-visual-icon project-visual-icon-sm" aria-hidden>
                        <CardIcon className="h-5 w-5" />
                      </div>
                    </a>
                  ) : (
                    <div
                      className="project-grid-visual project-visual-static"
                      style={{ ["--project-accent" as string]: project.accent }}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        className="project-image"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="project-visual-icon project-visual-icon-sm" aria-hidden>
                        <CardIcon className="h-5 w-5" />
                      </div>
                    </div>
                  )}

                  <div className="project-grid-body">
                    <div className="project-meta">
                      <span>{project.type}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.highlights?.length ? (
                      <ul className="project-highlights">
                        {project.highlights.slice(0, 3).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                    {project.note ? <p className="project-note">{project.note}</p> : null}
                    <div className="project-stack">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.github ? (
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <GitHubIcon className="h-4 w-4" />
                          GitHub
                        </a>
                      ) : project.visibility === "private" ? (
                        <span className="project-badge">
                          <Lock className="h-4 w-4" />
                          Private repo
                        </span>
                      ) : (
                        <span className="project-badge">Repo pending</span>
                      )}
                      {project.demo ? (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
