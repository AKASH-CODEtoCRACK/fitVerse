import CategoryCard from "./components/cards/CategoryCard";

import AppButton from "./components/ui/AppButton";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Learn Fitness.
          <br /> Build Discipline.
        </h1>

        <p className="mt-4 text-[var(--muted)] max-w-xl mx-auto">
          Yoga, Gym & Nutrition — explained clearly for beginners to
          intermediate learners.
        </p>

        <div className="mt-6 flex justify-center gap-4">
        <AppButton href="/contact">
    Start Learning
  </AppButton>
  

  <AppButton
    href="/programs"
    variant="secondary"
  >
    Browse Programs
  </AppButton>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 mt-20 grid gap-6 md:grid-cols-3">
        <CategoryCard
          title="Yoga Guide"
          href="/yoga"
          image="https://images.unsplash.com/photo-1552196563-55cd4e45efb3"
        />
        <CategoryCard
          title="Gym Workouts"
          href="/workouts"
          image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
        />
        <CategoryCard
          title="Diet & Nutrition"
          href="/diet"
          image="https://images.unsplash.com/photo-1490645935967-10de6ba17061"
        />
      </section>
    </>
  );
}



// // app/page.tsx
// // import CategoryCard from "@/components/cards/CategoryCard";
// import CategoryCard from "./components/cards/CategoryCard";

// export default function HomePage() {
//   return (
//     <>
//       {/* Hero */}
//       <section className="max-w-7xl mx-auto px-6 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold">
//           Learn Fitness. Build Discipline. Transform Yourself.
//         </h1>
//         <p className="mt-4 text-[var(--muted)]">
//           Structured learning for Yoga, Gym & Nutrition.
//         </p>
//         <div className="mt-6 flex justify-center gap-4">
//           <button className="px-6 py-3 rounded-xl bg-[var(--accent)] text-white">
//             Start Learning
//           </button>
//           <button className="px-6 py-3 rounded-xl border">
//             Browse Programs
//           </button>
//         </div>
//       </section>

//       {/* Categories */}
//       <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-3 gap-6">
//         <CategoryCard title="Yoga Guide" href="/yoga" />
//         <CategoryCard title="Gym Workouts" href="/workouts" />
//         <CategoryCard title="Diet & Nutrition" href="/diet" />
//       </section>
//     </>
//   );
// }
