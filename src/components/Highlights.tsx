"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, Mic } from "lucide-react";
import { highlights } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const iconMap = {
  clickhouse: Database,
  "voice-ai": Mic,
};

const accentClasses = {
  cyan: "text-accent border-accent/30 hover:border-accent/60",
  green: "text-tag border-tag/30 hover:border-tag/60",
};

export default function Highlights() {
  return (
    <section className="section-container py-16">
      <SectionHeading
        id="highlights"
        title="Highlights"
        subtitle="Core differentiators in distributed systems and data infrastructure"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {highlights.map((item, index) => {
          const Icon = iconMap[item.id as keyof typeof iconMap] ?? Database;
          const accent = accentClasses[item.accent];

          return (
            <motion.a
              key={item.id}
              href={`#${item.scrollTo}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`surface-card group block ${accent}`}
            >
              <div className="flex items-start justify-between">
                <Icon size={28} className={item.accent === "cyan" ? "text-accent" : "text-tag"} />
                <ArrowRight
                  size={20}
                  className="text-muted transition-transform group-hover:translate-x-1"
                />
              </div>

              <h3 className="mt-4 text-xl font-semibold text-foreground">
                {item.title}
              </h3>

              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
