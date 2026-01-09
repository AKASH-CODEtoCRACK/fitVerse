"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import AppButton from "../ui/AppButton";

export default function Footer() {
  return (
    <footer
      className="
        mt-24
        bg-[var(--bg)]/70
        backdrop-blur-xl
        border-t border-[var(--card-border)]
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* TOP GRID */}
        <div className="grid gap-10 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <h3 className="text-xl font-bold">FitVerse</h3>
            <p className="mt-3 text-sm text-[var(--muted)]">
              A modern fitness learning platform for Yoga, Gym Workouts, and
              Nutrition — built with scalability and clean UI in mind.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/yoga" className="hover:text-[var(--accent)]">
                  Yoga
                </Link>
              </li>
              <li>
                <Link href="/workouts" className="hover:text-[var(--accent)]">
                  Workouts
                </Link>
              </li>
              <li>
                <Link href="/diet" className="hover:text-[var(--accent)]">
                  Diet
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-[var(--accent)]">
                  Programs
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/trainers" className="hover:text-[var(--accent)]">
                  Trainers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--accent)]">
                  Contact
                </Link>
              </li>
              <li className="text-[var(--muted)] italic">
                Careers (Coming Soon)
              </li>
            </ul>
          </div>

          {/* CTA + SOCIAL */}
          <div>
            <h4 className="font-semibold mb-3">Get in Touch</h4>

            {/* <Link
              href="/contact"
              className="
                inline-block mb-4 px-5 py-2 rounded-xl
                bg-[var(--accent)] text-white text-sm
                hover:scale-105 transition
              "
            >
              Contact Us
            </Link> */}
            <AppButton href="/contact" className="mb-2" size="sm">
  Contact Us
</AppButton>

            <div className="flex gap-4">
              <a
                href="https://github.com/AKASH-CODEtoCRACK"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/akashtiwari--/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:project.akashofficail@gmail.com"
                className="hover:text-[var(--accent)]"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          className="
    mt-12 pt-6
    border-t border-[var(--card-border)]
    text-center text-sm text-[var(--muted)]
    space-y-1
  "
        >
          <p className="font-medium">
            All rights reserved. © {new Date().getFullYear()} FitVerse™
          </p>
          <p>
            Developed by{" "}
            <span className="font-medium text-[var(--text)]">@Akash</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
