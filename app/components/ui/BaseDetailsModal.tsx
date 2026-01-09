
"use client";

import { MetaItem, Section } from "../cards/BaseContentCard";

type Props = {
  title: string;
  image: string;
  meta: MetaItem[];
  sections: Section[];
  variant?: "default" | "profile";

  onClose: () => void;
};

export default function BaseDetailsModal({
  title,
  image,
  meta,
  sections,
  variant = "default",
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center px-4">
      <div className="bg-[var(--bg)] max-w-4xl w-full rounded-3xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        {/* PROFILE VARIANT */}
        {variant === "profile" ? (
          <div className="grid md:grid-cols-[220px_1fr] gap-6">
            {/* LEFT */}
            <img
              src={image}
              alt={title}
              className="w-48 h-48 rounded-2xl object-cover"
            />

            {/* RIGHT */}
            <div>
              <h2 className="text-2xl font-bold">{title}</h2>

              <div className="flex flex-wrap gap-4 mt-2 text-sm text-[var(--muted)]">
                {meta.map((m, i) => (
                  <span key={i} className="flex items-center gap-1">
                    {m.icon} {m.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-6">
                {sections.map((sec) => (
                  <div key={sec.title}>
                    <h3 className="font-semibold mb-2">
                      {sec.icon} {sec.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">
                      {sec.items.join(" ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* DEFAULT VARIANT (Yoga / Workout / Diet) */
          <div className="grid md:grid-cols-2 gap-6">
            <img
              src={image}
              alt={title}
              // className="h-64 md:h-full rounded-2xl object-cover"
              className="h-full w-full object-cover rounded-2xl transition-transform duration-500 hover:scale-105"
            />

            <div>
              <h2 className="text-2xl font-bold">{title}</h2>

              <div className="flex flex-wrap gap-4 mt-2 text-sm text-[var(--muted)]">
                {meta.map((m, i) => (
                  <span key={i} className="flex items-center gap-1">
                    {m.icon} {m.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-6">
                {sections.map((sec) => (
                  <div key={sec.title}>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                      {sec.icon} {sec.title}
                    </h3>
                    <ul className="space-y-1 text-sm text-[var(--muted)]">
                      {sec.items.map((i) => (
                        <li
                          key={i}
                          className="border-b border-[var(--card-border)] pb-1"
                        >
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}



// "use client";

// import { MetaItem, Section } from "../cards/BaseContentCard";

// export default function BaseDetailsModal({
//   title,
//   image,
//   meta,
//   sections,
//   onClose,
// }: {
//   title: string;
//   image: string;
//   meta: MetaItem[];
//   sections: Section[];
//   onClose: () => void;
// }) {
//   return (
//     <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center px-4">
//       <div className="bg-[var(--bg)] max-w-4xl w-full rounded-3xl p-4 md:p-6 relative max-h-[90vh] overflow-y-auto">
//         {/* Close */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-xl cursor-pointer"
//         >
//           ✕
//         </button>

//         {/* GRID */}
//         <div className="grid gap-6 md:grid-cols-2">
//           {/* LEFT: IMAGE */}
//           <div className="h-64 md:h-full rounded-2xl overflow-hidden">
//             <img
//               src={image}
//               alt={title}
//               // className="h-full w-full object-cover"
//               className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
//             />
//           </div>

//           {/* RIGHT: CONTENT */}
//           <div>
//             <h2 className="text-2xl font-bold">{title}</h2>

//             {/* META */}
//             <div className="flex flex-wrap gap-4 mt-2 text-sm text-[var(--muted)]">
//               {meta.map((m, i) => (
//                 <span key={i} className="flex items-center gap-1">
//                   {m.icon} {m.label}
//                 </span>
//               ))}
//             </div>

//             {/* SECTIONS */}
//             <div className="mt-6 space-y-6">
//               {sections.map((sec) => (
//                 <div key={sec.title}>
//                   <h3 className="font-semibold flex items-center gap-2 mb-2">
//                     {sec.icon} {sec.title}
//                   </h3>
//                   <ul className="space-y-1 text-sm text-[var(--muted)]">
//                     {sec.items.map((i) => (
//                       <li
//                         key={i}
//                         className="flex justify-between border-b border-[var(--card-border)] pb-1"
//                       >
//                         {i}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// // "use client";

// // import { MetaItem, Section } from "../cards/BaseContentCard";

// // export default function BaseDetailsModal({
// //   title,
// //   image,
// //   meta,
// //   sections,
// //   onClose,
// // }: {
// //   title: string;
// //   image: string;
// //   meta: MetaItem[];
// //   sections: Section[];
// //   onClose: () => void;
// // }) {
// //   return (
// //     <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center px-4">
// //       <div className="bg-[var(--bg)] max-w-2xl w-full rounded-3xl p-6 relative max-h-[90vh] overflow-y-auto">
// //         <button
// //           onClick={onClose}
// //           className="absolute top-4 right-4 text-xl"
// //         >
// //           ✕
// //         </button>

// //         <img
// //           src={image}
// //           alt={title}
// //           className="w-full h-56 object-cover rounded-2xl mb-4"
// //         />

// //         <h2 className="text-2xl font-bold">{title}</h2>

// //         {/* META */}
// //         <div className="flex flex-wrap gap-4 mt-2 text-sm text-[var(--muted)]">
// //           {meta.map((m, i) => (
// //             <span key={i} className="flex items-center gap-1">
// //               {m.icon} {m.label}
// //             </span>
// //           ))}
// //         </div>

// //         {/* SECTIONS */}
// //         <div className="mt-6 space-y-6">
// //           {sections.map((sec) => (
// //             <div key={sec.title}>
// //               <h3 className="font-semibold flex items-center gap-2 mb-2">
// //                 {sec.icon} {sec.title}
// //               </h3>
// //               <ul className="space-y-1 text-sm text-[var(--muted)]">
// //                 {sec.items.map((i) => (
// //                   <li
// //                     key={i}
// //                     className="flex justify-between border-b pb-1"
// //                   >
// //                     {i}
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
