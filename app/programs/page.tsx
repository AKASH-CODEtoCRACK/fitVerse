import { programs } from "../data/programs";
import ProgramCard from "../components/cards/ProgramCard";
import PersonalizedProgram from "../components/ui/PersonalizedProgram";

export default function ProgramsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">
          Fitness Programs
        </h1>
        <p className="mt-2 text-[var(--muted)] max-w-2xl">
          Structured programs designed for different fitness levels
          and goals.
        </p>
      </div>

      {/* Programs Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <ProgramCard key={program.name} program={program} />
        ))}
      </div>

      {/* Personalized Section */}
      <PersonalizedProgram />
    </section>
  );
}
