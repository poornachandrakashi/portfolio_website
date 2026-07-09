"use client";

import { motion } from "framer-motion";
import { about } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section-container py-16">
      <SectionHeading id="about" title="About" />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl text-lg leading-relaxed text-muted"
      >
        {about}
      </motion.p>
    </section>
  );
}
