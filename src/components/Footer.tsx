"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { contactLinks, profile } from "@/data/portfolio";

const iconMap = {
  linkedin: Linkedin,
  github: Github,
  email: Mail,
  phone: Phone,
};

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-surface">
      <div className="section-container py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Let&apos;s connect
          </h2>
          <p className="mt-2 text-muted">
            Open to opportunities in backend engineering and distributed systems.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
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
                <Icon size={18} />
                {link.label}
              </a>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
