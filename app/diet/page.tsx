"use client";

import { useState } from "react";
import BaseContentCard from "../components/cards/BaseContentCard";
import { dietPlans } from "../data/diet";
import { Flame, Leaf, Info } from "lucide-react";

const TYPES = ["All", "Veg", "Non-Veg"] as const;

export default function DietPage() {
  const [filter, setFilter] = useState<(typeof TYPES)[number]>("All");

  const filtered =
    filter === "All"
      ? dietPlans
      : dietPlans.filter((d) => d.type === filter);

  return (
    <section className="max-w-7xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">Diet & Nutrition</h1>

      {/* FILTER */}
      <div className="flex gap-3 mb-10 flex-wrap">
        {TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full text-sm border ${
              filter === type
                ? "bg-[var(--accent)] text-white"
                : "hover:bg-black/5"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <BaseContentCard
            key={d.goal + d.type}
            image={d.image}
            badge={d.type}
            title={d.goal}
            meta={[
              {
                icon: <Flame size={14} className="text-orange-500" />,
                label: d.calories,
              },
              {
                icon: <Leaf size={14} className="text-green-500" />,
                label: d.type,
              },
            ]}
            preview={d.meals}
            sections={[
              {
                title: "Meals",
                icon: <Leaf className="text-green-500" size={16} />,
                items: d.meals,
              },
              {
                title: "Notes",
                icon: <Info className="text-blue-500" size={16} />,
                items: [d.note],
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
// import { dietPlans } from "../data/diet";
// import DietCard from "../components/cards/DietCard";

// const filters = ["All", "Veg", "Non-Veg"];

// export default function DietPage() {
//   const [filter, setFilter] = useState("All");

//   const filteredDiets =
//     filter === "All"
//       ? dietPlans
//       : dietPlans.filter((d) => d.type === filter);

//   return (
//     <section className="max-w-7xl mx-auto px-6">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-3xl md:text-4xl font-bold">
//           Diet & Nutrition Plans
//         </h1>
//         <p className="mt-2 text-[var(--muted)] max-w-2xl">
//           Choose diet plans based on your goal and food preference.
//         </p>
//       </div>

//       {/* Filter */}
//       <div className="flex gap-3 mb-10 flex-wrap">
//         {filters.map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-2 rounded-full text-sm border transition ${
//               filter === f
//                 ? "bg-[var(--accent)] text-white"
//                 : "hover:bg-black/5"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* Grid */}
//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//         {filteredDiets.map((diet) => (
//           <DietCard key={diet.goal + diet.type} diet={diet} />
//         ))}
//       </div>
//     </section>
//   );
// }
