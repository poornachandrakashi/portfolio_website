"use client";

import { motion } from "framer-motion";
import { achievements, education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section className="section-container py-16">
      <SectionHeading id="education" title="Education & Community" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="surface-card"
      >
        <h3 className="text-lg font-semibold text-foreground">
          {education.degree}
        </h3>
        <p className="mt-1 text-accent">{education.institution}</p>
        <p className="mt-1 text-sm text-muted">
          {education.location} · {education.dates}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-6 surface-card"
      >
        <h3 className="font-mono text-sm text-accent">Achievements & Community</h3>
        <ul className="mt-4 space-y-3">
          {achievements.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-tag" />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
