"use client";
import { useState } from "react";
// import TrainerProfile from "../ui/TrainerProfile";
import TrainerProfile from "../ui/TrainerProfile";

export default function TrainerCard({ trainer }: { trainer: any }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="group rounded-3xl overflow-hidden bg-[var(--card)] border border-[var(--card-border)] shadow hover:shadow-xl transition">
        {/* Image */}
        <div className="h-48 overflow-hidden relative">
          <img
            src={trainer.image}
            alt={trainer.name}
            className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Badge */}
          <span className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full bg-black/70 text-white">
            {trainer.badge}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-semibold">{trainer.name}</h3>
          <p className="text-sm text-[var(--muted)]">
            {trainer.specialization}
          </p>

          <p className="text-sm mt-1">
            ⭐ {trainer.rating} • {trainer.experience}
          </p>

          <button
            onClick={() => setOpen(true)}
            className="mt-4 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            View Profile →
          </button>
        </div>
      </div>

      {open && (
        <TrainerProfile trainer={trainer} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
