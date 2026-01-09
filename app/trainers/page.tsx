"use client";

import { trainers } from "../data/trainers";
import BaseContentCard from "../components/cards/BaseContentCard";
import Link from "next/link";
import { Star, Briefcase, Award } from "lucide-react";

export default function TrainersPage() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">
          Meet Our Trainers
        </h1>
        <p className="mt-2 text-[var(--muted)] max-w-2xl">
          Learn from experienced yoga instructors, gym coaches,
          and nutrition experts.
        </p>
      </div>

      {/* Trainers Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {trainers.map((trainer) => (
          <BaseContentCard
            key={trainer.id}
            image={trainer.image}
            title={trainer.name}
            /* ❌ no badge (level) for trainers */
            meta={[
              {
                icon: (
                  <Briefcase
                    size={14}
                    className="text-blue-500"
                  />
                ),
                label: trainer.specialization,
              },
              {
                icon: (
                  <Star
                    size={14}
                    className="text-yellow-500"
                  />
                ),
                label: `${trainer.rating} • ${trainer.experience}`,
              },
              {
                icon: (
                  <Award
                    size={14}
                    className="text-green-500"
                  />
                ),
                label: trainer.badge,
              },
            ]}
            preview={[
              "View full profile",
              "See reviews & experience",
            ]}
            sections={[
              {
                title: "About Trainer",
                items: [trainer.bio],
              },
              {
                title: "Reviews",
                items:
                  trainer.reviews && trainer.reviews.length > 0
                    ? trainer.reviews.map(
                        (r) =>
                          `⭐ ${r.stars} — ${r.comment}`
                      )
                    : [
                        "No reviews yet.",
                        "Reviews will be dynamically fetched from users in future.",
                      ],
              },
              {
                title: "Future Features",
                items: [
                  "Book personal session",
                  "Rate trainer",
                  "Submit review",
                ],
              },
            ]}
            /* 👇 this prop flows down to BaseDetailsModal */
            modalVariant="profile"
          />
        ))}
      </div>

      {/* Become Trainer */}
      <div className="mt-24 bg-[var(--card)] rounded-3xl p-8 md:p-12">
        <h2 className="text-2xl font-bold">
          Become a FitVerse Trainer
        </h2>
        <p className="mt-3 text-[var(--muted)] max-w-xl">
          Are you a certified trainer or nutritionist? Join FitVerse
          and help learners achieve their fitness goals.
        </p>

        <Link
          href="/contact"
          className="inline-block mt-6 px-6 py-3 rounded-xl bg-[var(--accent)] text-white hover:scale-105 transition"
        >
          Apply as Trainer
        </Link>

        <p className="mt-3 text-xs text-[var(--muted)] italic">
          Future: Trainer onboarding form & profile creation
        </p>
      </div>
    </section>
  );
}




// import { trainers } from "../data/trainers";
// import TrainerCard from "../components/cards/TrainerCard";
// import Link from "next/link";

// export default function TrainersPage() {
//   return (
//     <section className="max-w-7xl mx-auto px-6">
//       {/* Header */}
//       <div className="mb-10">
//         <h1 className="text-3xl md:text-4xl font-bold">
//           Meet Our Trainers
//         </h1>
//         <p className="mt-2 text-[var(--muted)] max-w-2xl">
//           Learn from experienced yoga instructors, gym coaches,
//           and nutrition experts.
//         </p>
//       </div>

//       {/* Trainers Grid */}
//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//         {trainers.map((trainer) => (
//           <TrainerCard key={trainer.id} trainer={trainer} />
//         ))}
//       </div>

//       {/* Become Trainer */}
//       <div className="mt-24 bg-[var(--card)] rounded-3xl p-8 md:p-12">
//         <h2 className="text-2xl font-bold">
//           Become a FitVerse Trainer
//         </h2>
//         <p className="mt-3 text-[var(--muted)] max-w-xl">
//           Are you a certified trainer or nutritionist? Join FitVerse
//           and help learners achieve their fitness goals.
//         </p>

//         <Link
//           href="/contact"
//           className="inline-block mt-6 px-6 py-3 rounded-xl bg-[var(--accent)] text-white hover:scale-105 transition"
//         >
//           Apply as Trainer
//         </Link>

//         <p className="mt-3 text-xs text-[var(--muted)] italic">
//           Future: Trainer onboarding form & profile creation
//         </p>
//       </div>
//     </section>
//   );
// }
