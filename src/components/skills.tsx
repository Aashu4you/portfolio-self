"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategoryCopy, skillTabs, skills, type SkillTab } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillTab>("frontend");
  const activeSkills = skills[activeTab];

  return (
    <section id="skills" className="section skills-section">
      <div className="skills-glow" />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-tag">What I work with</span>
            <h2 className="section-title">
              My <span className="accent">Skills</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`skill-tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls={`skill-panel-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                className={activeTab === tab.id ? "skill-tab active" : "skill-tab"}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`skill-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeTab}`}
            className="skill-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="skill-panel-copy">{skillCategoryCopy[activeTab]}</p>
            <ul className="skill-chip-grid">
              {activeSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="skill-chip"
                  style={{ ["--skill-color" as string]: skill.color }}
                >
                  <span className="skill-chip-dot" aria-hidden />
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
