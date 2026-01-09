"use client";

import { useState } from "react";
import BaseContentCard from "../components/cards/BaseContentCard";
import { yogaPoses } from "../data/yoga";
import { HeartPulse, Footprints, AlertTriangle } from "lucide-react";

const LEVELS = ["All", "Beginner", "Intermediate", "Pro"] as const;

export default function YogaPage() {
  const [filter, setFilter] = useState<(typeof LEVELS)[number]>("All");

  const filtered =
    filter === "All"
      ? yogaPoses
      : yogaPoses.filter((p) => p.level === filter);

  return (
    <section className="max-w-7xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">Yoga Guide</h1>

      {/* FILTER */}
      <div className="flex gap-3 mb-10 flex-wrap">
        {LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-full text-sm border transition ${
              filter === level
                ? "bg-[var(--accent)] text-white"
                : "hover:bg-black/5"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pose) => (
          <BaseContentCard
            key={pose.name}
            image={pose.image}
            badge={pose.level}
            title={pose.name}
            meta={[
              {
                icon: <HeartPulse size={14} className="text-red-500" />,
                label: "Yoga Pose",
              },
            ]}
            preview={pose.steps}
            sections={[
              {
                title: "Benefits",
                icon: <HeartPulse className="text-green-500" size={16} />,
                items: pose.benefits,
              },
              {
                title: "Steps",
                icon: <Footprints className="text-blue-500" size={16} />,
                items: pose.steps,
              },
              {
                title: "Precautions",
                icon: (
                  <AlertTriangle className="text-yellow-500" size={16} />
                ),
                items: pose.precautions,
              },
            ]}
          />
        ))}
      </div>
    </section>
  );
}
