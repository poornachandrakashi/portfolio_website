"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section className="section-container py-16">
      <SectionHeading
        id="projects"
        title="Projects & Open Source"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className={`surface-card ${project.featured ? "sm:col-span-2 border-accent/30" : ""} ${project.placeholder ? "border-dashed" : ""}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-foreground">
                {project.name}
                {project.featured && (
                  <span className="ml-2 font-mono text-xs text-accent">
                    featured
                  </span>
                )}
                {project.placeholder && (
                  <span className="ml-2 font-mono text-xs text-muted">
                    coming soon
                  </span>
                )}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill text-xs">
                  {tag}
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-link inline-flex items-center gap-1 text-sm"
                  >
                    {link.label}
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
