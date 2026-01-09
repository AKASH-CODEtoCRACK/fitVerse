"use client";

export default function TrainerProfile({
  trainer,
  onClose,
}: {
  trainer: any;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md  flex items-center justify-center px-4">
      <div className="bg-[var(--card)] border border-[var(--card-border)]  max-w-2xl w-full rounded-3xl p-6 relative animate-in fade-in zoom-in-95 overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex gap-6 items-center">
          <img
            src={trainer.image}
            alt={trainer.name}
            className="w-28 h-28 rounded-2xl object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold">{trainer.name}</h2>
            <p className="text-sm text-[var(--muted)]">
              {trainer.specialization}
            </p>
            <p className="text-sm mt-1">
              ⭐ {trainer.rating} • {trainer.experience}
            </p>
            <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-[var(--card)]">
              {trainer.badge}
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">About Trainer</h3>
          <p className="text-sm text-[var(--muted)]">{trainer.bio}</p>
        </div>

        {/* Reviews */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">⭐ Reviews</h3>

          {/* FUTURE BACKEND INTEGRATION */}
          <div className="text-sm text-[var(--muted)] italic">
            Reviews will be dynamically fetched from users in future.
          </div>

          <div className="mt-3 space-y-3">
            {trainer.reviews.length === 0 && (
              <div className="text-sm text-[var(--muted)]">
                No reviews yet.
              </div>
            )}

            {trainer.reviews.map((review: any, idx: number) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[var(--card)]"
              >
                <p className="text-sm">⭐ {review.stars}</p>
                <p className="text-sm text-[var(--muted)]">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FUTURE ACTIONS */}
        <div className="mt-6 text-xs text-[var(--muted)] italic">
          Future: Book session • Rate trainer • Submit review
        </div>
      </div>
    </div>
  );
}
