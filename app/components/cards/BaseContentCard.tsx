"use client";

import { useState } from "react";
// import BaseDetailsModal from "../ui/BaseDetailsModal";
import BaseDetailsModal from "../ui/BaseDetailsModal";


export type MetaItem = {
  icon: React.ReactNode;
  label: string;
};

export type Section = {
  title: string;
  icon?: React.ReactNode;
  items: string[];
};

type BaseContentCardProps = {
  image: string;
  badge?: string;
  title: string;
  meta: MetaItem[];
  preview: string[];
  sections: Section[];
  modalVariant?: "default" | "profile";
};

export default function BaseContentCard({
  image,
  badge,
  title,
  meta,
  preview,
  sections,
  modalVariant = "default", // ✅ default safe
}: BaseContentCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* CARD */}
      <div className="rounded-3xl bg-[var(--card)] border border-[var(--card-border)] shadow hover:shadow-xl transition overflow-hidden">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
          />

          {badge && (
            <span className="absolute top-3 left-3 px-3 py-1 text-xs rounded-full bg-black/70 text-white">
              {badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-semibold">{title}</h3>

          {/* META ROW */}
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-[var(--muted)]">
            {meta.map((m, i) => (
              <span key={i} className="flex items-center gap-1">
                {m.icon} {m.label}
              </span>
            ))}
          </div>

          {/* PREVIEW */}
          <div className="mt-4 text-sm space-y-1">
            {preview.slice(0, 2).map((p) => (
              <div key={p} className="flex justify-between">
                <span>{p}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setOpen(true)}
            className="mt-4 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            View Details →
          </button>
        </div>
      </div>

      {open && (
        <BaseDetailsModal
          title={title}
          image={image}
          meta={meta}
          sections={sections}
          onClose={() => setOpen(false)}
          variant={modalVariant}   
        />
      )}
    </>
  );
}
