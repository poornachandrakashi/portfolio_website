"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="section-container py-16">
      <SectionHeading id="experience" title="Experience" />

      <div className="relative space-y-8">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px bg-border md:block" />

        {experience.map((job, index) => (
          <motion.article
            key={job.id}
            id={job.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="relative md:pl-8"
          >
            <div className="absolute left-0 top-2 hidden h-3.5 w-3.5 rounded-full border-2 border-accent bg-background md:block" />

            <div className="surface-card">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {job.title}
                  </h3>
                  <p className="text-accent">{job.company}</p>
                </div>
                <div className="text-sm text-muted">
                  <p>{job.dates}</p>
                  <p>{job.location}</p>
                </div>
              </div>

              {job.subsections ? (
                <div className="mt-6 space-y-6">
                  {job.subsections.map((sub) => (
                    <div key={sub.name}>
                      <h4 className="font-mono text-sm text-tag">{sub.name}</h4>
                      <ul className="mt-3 space-y-2">
                        {sub.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-2 text-sm text-muted"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 space-y-2">
                  {job.bullets?.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
