"use client";
import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "../ui/ThemeToggle";



export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    // <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl rounded-2xl backdrop-blur  bg-white/70 shadow-md">
    <nav
 className="
  fixed top-4 left-1/2 -translate-x-1/2
  z-50 w-[94%] max-w-7xl
  rounded-2xl
  backdrop-blur
  bg-[var(--bg)]/70
  border border-[var(--card-border)]
  shadow-md
">
{/* className={"\r\n  fixed top-4 left-1/2 -translate-x-1/2\r\n  z-50 w-[94%] max-w-7xl\r..."}> */}
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          FitVerse
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/yoga">Yoga</Link>
          <Link href="/workouts">Workouts</Link>
          <Link href="/diet">Diet</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/trainers">Trainers</Link>
          <ThemeToggle />

          <Link
            href="/contact"
            className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white hover:scale-105 transition"
          >
            Join Program
          </Link>
        </div>

        {/* Mobile */}
        
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
        
      </div>

      {open && (
        // <div className="md:hidden px-6 pb-4 space-y-2">
        <div className="md:hidden px-6 pb-4 space-y-3 animate-in fade-in slide-in-from-top-2">
            
          {["yoga", "workouts", "diet", "programs", "trainers", "contact"].map(
            (p) => (
              <Link key={p} href={`/${p}`} className="block">
                {p.toUpperCase()}
              </Link>
              
            )
            
          )}
          <ThemeToggle />
        </div>
        // </div>
      )}
    </nav>
  );
}

