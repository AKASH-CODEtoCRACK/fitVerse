import Link from "next/link";

export default function PersonalizedProgram() {
  return (
    <section className="mt-24 bg-[var(--card)] border border-[var(--card-border)]  rounded-3xl p-8 md:p-12">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold">
          Personalized Training Program
        </h2>

        <p className="mt-4 text-[var(--muted)]">
          Get a customized fitness plan based on your body type,
          lifestyle, and goals — combining <b>Yoga, Gym & Diet</b>.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
          <div className="p-4 rounded-xl bg-white/60">
            🧘 Yoga for mobility, recovery & focus
          </div>
          <div className="p-4 rounded-xl bg-white/60">
            🏋️ Gym training with safety & progression
          </div>
          <div className="p-4 rounded-xl bg-white/60">
            🥗 Diet guidance for fat loss or muscle gain
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-block mt-8 px-6 py-3 rounded-xl bg-[var(--accent)] text-white hover:scale-105 transition"
        >
          Request Personalized Plan
        </Link>
      </div>
    </section>
  );
}
