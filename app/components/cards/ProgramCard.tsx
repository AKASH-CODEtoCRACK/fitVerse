import Link from "next/link";

export default function ProgramCard({ program }: { program: any }) {
  return (
    <div className="group rounded-3xl overflow-hidden bg-[var(--card)] border border-[var(--card-border)]  shadow hover:shadow-xl transition">
      {/* Image */}
      <div className="h-44 overflow-hidden">
        <img
          src={program.image}
          alt={program.name}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold">{program.name}</h3>
        <p className="text-sm text-[var(--muted)] mt-1">
          ⏱ {program.duration} • 🎯 {program.level}
        </p>

        <ul className="mt-4 space-y-1 text-sm">
          {program.includes.map((item: string) => (
            <li key={item}>✔ {item}</li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-[var(--muted)]">
          {program.outcome}
        </p>

        <Link
          href="/contact"
          className="inline-block mt-5 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Enroll / Ask Details →
        </Link>
      </div>
    </div>
  );
}
