import Link from "next/link";

export default function CategoryCard({
  title,
  image,
  href,
}: {
  title: string;
  image: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl overflow-hidden bg-[var(--card)] border border-[var(--card-border)]  shadow hover:shadow-lg transition"
    >
      <img
        src={image}
        alt={title}
        className="h-44 w-full object-cover group-hover:scale-105 transition"
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-sm text-[var(--muted)] mt-1">
          Structured learning path
        </p>
      </div>
    </Link>
  );
}



// import Link from "next/link";

// export default function CategoryCard({
//   title,
//   href,
// }: {
//   title: string;
//   href: string;
// }) {
//   return (
//     <Link
//       href={href}
//       className="rounded-2xl bg-[var(--card)] p-6 shadow hover:shadow-md transition"
//     >
//       <h3 className="text-xl font-semibold">{title}</h3>
//       <p className="text-sm text-[var(--muted)] mt-2">
//         Explore structured learning
//       </p>
//     </Link>
//   );
// }
