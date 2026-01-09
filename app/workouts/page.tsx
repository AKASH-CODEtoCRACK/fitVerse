"use client";

import { useState } from "react";
import BaseContentCard from "../components/cards/BaseContentCard";
import { workouts } from "../data/workouts";
import {
  Target,
  Dumbbell,
  Shield,
  AlertTriangle,
} from "lucide-react";

const LEVELS = ["All", "Beginner", "Intermediate", "Pro"] as const;

export default function WorkoutsPage() {
  const [filter, setFilter] = useState<(typeof LEVELS)[number]>("All");

  const filtered =
    filter === "All"
      ? workouts
      : workouts.filter((w) => w.level === filter);

  return (
    <section className="max-w-7xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">Gym Workouts</h1>

      {/* FILTER */}
      <div className="flex gap-3 mb-10 flex-wrap">
        {LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-full text-sm border ${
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
        {filtered.map((w) => (
          <BaseContentCard
            key={w.title}
            image={w.image}
            badge={w.level}
            title={w.title}
            meta={[
              {
                icon: <Target size={14} className="text-red-500" />,
                label: w.goal,
              },
              {
                icon: <Dumbbell size={14} className="text-blue-500" />,
                label: "Full Body",
              },
            ]}
            preview={w.exercises.map(
              (e) => `${e.name} ${e.sets}×${e.reps}`
            )}
            sections={[
              {
                title: "Exercises",
                icon: <Dumbbell className="text-blue-500" size={16} />,
                items: w.exercises.map(
                  (e) => `${e.name} — ${e.sets}×${e.reps}`
                ),
              },
              {
                title: "Safety Measures",
                icon: <Shield className="text-green-500" size={16} />,
                items: w.safety,
              },
              {
                title: "Precautions",
                icon: (
                  <AlertTriangle className="text-yellow-500" size={16} />
                ),
                items: w.precautions,
              },
            ]}
          />
        ))}
      </div>
    </section>
  );
}





// "use client";

// import { useState } from "react";
// import { workouts } from "../data/workouts";
// import WorkoutCard from "../components/cards/WorkoutCard";

// const levels = ["All", "Beginner", "Intermediate", "Pro"];

// export default function WorkoutsPage() {
//   const [filter, setFilter] = useState("All");

//   const filteredWorkouts =
//     filter === "All"
//       ? workouts
//       : workouts.filter((w) => w.level === filter);

//   return (
//     <section className="max-w-7xl mx-auto px-6">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-3xl md:text-4xl font-bold">
//           Gym Workout Programs
//         </h1>
//         <p className="mt-2 text-[var(--muted)] max-w-2xl">
//           Choose workouts based on your fitness level and goals.
//         </p>
//       </div>

//       {/* FILTER */}
//       <div className="flex gap-3 mb-10 flex-wrap">
//         {levels.map((lvl) => (
//           <button
//             key={lvl}
//             onClick={() => setFilter(lvl)}
//             className={`px-4 py-2 rounded-full text-sm border transition ${
//               filter === lvl
//                 ? "bg-[var(--accent)] text-white"
//                 : "hover:bg-black/5"
//             }`}
//           >
//             {lvl}
//           </button>
//         ))}
//       </div>

//       {/* GRID */}
//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//         {filteredWorkouts.map((workout) => (
//           <WorkoutCard key={workout.title} workout={workout} />
//         ))}
//       </div>
//     </section>
//   );
// }
