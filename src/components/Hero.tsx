"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { contactLinks, profile } from "@/data/portfolio";

const iconMap = {
  linkedin: Linkedin,
  github: Github,
  email: Mail,
  phone: Phone,
};

export default function Hero() {
  return (
    <section className="section-container py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-sm text-accent">
          {"// Software Development Engineer 2"}
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          {profile.name}
        </h1>

        <p className="mt-4 text-xl text-muted md:text-2xl">
          {profile.tagline}
        </p>

        <p className="mt-3 text-muted">{profile.location}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {contactLinks.map((link) => {
            const Icon = iconMap[link.type];
            return (
              <a
                key={link.type}
                href={link.href}
                target={link.type === "email" || link.type === "phone" ? undefined : "_blank"}
                rel={link.type === "email" || link.type === "phone" ? undefined : "noopener noreferrer"}
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#highlights"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            View Highlights
            <ArrowDown size={16} />
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
            >
              <Download size={16} />
              Download Resume
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
