"use client";

import { useState } from "react";
import emailjs from "emailjs-com";

const FIVE_MINUTES = 5 * 60 * 1000;

type ModalType = "success" | "duplicate" | null;

export default function ContactPage() {
  const [type, setType] = useState<"user" | "trainer">("user");
  const [modal, setModal] = useState<ModalType>(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- VALIDATION ---------------- */
  const validateForm = (form: HTMLFormElement): string | null => {
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/;

    if (name.length < 2) return "Please enter a valid name";
    if (!emailRegex.test(email)) return "Invalid email address";
    if (!phoneRegex.test(phone))
      return "Phone number must be 10–15 digits";
    if (message.length < 5) return "Message is too short";

    return null;
  };

  /* ---------------- DUPLICATE CHECK ---------------- */
  const isDuplicateSubmission = (email: string): boolean => {
    const cached = localStorage.getItem("fitverse_form");
    if (!cached) return false;

    const { savedEmail, time } = JSON.parse(cached);
    return savedEmail === email && Date.now() - time < FIVE_MINUTES;
  };

  const cacheSubmission = (email: string) => {
    localStorage.setItem(
      "fitverse_form",
      JSON.stringify({ savedEmail: email, time: Date.now() })
    );
  };

  /* ---------------- SUBMIT ---------------- */
  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const error = validateForm(form);
    if (error) {
      alert(error);
      return;
    }

    const email = String(new FormData(form).get("email") || "").trim();

    if (isDuplicateSubmission(email)) {
      setModal("duplicate");
      return;
    }

    setLoading(true);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(() => {
        cacheSubmission(email);
        setLoading(false);
        setModal("success");
        form.reset();
      })
      .catch(() => {
        setLoading(false);
        alert("Something went wrong. Please try again.");
      });
  };

  /* ---------------- UI ---------------- */
  return (
    <>
      <section className="max-w-xl bg-[var(--card)] border border-[var(--card-border)] rounded-xl mx-auto px-6 py-6">
        <h1 className="text-3xl md:text-4xl font-bold">
          Contact FitVerse
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          Ask about programs or apply to become a trainer.
        </p>

        {/* TOGGLE */}
        <div className="flex gap-3 mt-6">
          {["user", "trainer"].map((t) => (
            <button
              key={t}
              onClick={() => setType(t as "user" | "trainer")}
              className={`px-4 py-2 rounded-full text-sm border cursor-pointer ${
                type === t
                  ? "bg-[var(--accent)] text-white"
                  : "hover:bg-black/5"
              }`}
            >
              {t === "user" ? "User Inquiry" : "Become Trainer"}
            </button>
          ))}
        </div>

        {/* FORM */}
        <form onSubmit={sendEmail} className="mt-6 space-y-4">
          <input type="hidden" name="query_type" value={type} />

          <input
            name="name"
            required
            placeholder="Full Name"
            className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
          />

          <input
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
          />

          <input
            name="phone"
            required
            placeholder="Phone / WhatsApp"
            className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
          />

          {type === "user" && (
            <select
              name="interest"
              required
              className="w-full bg-[var(--card)] border border-[var(--card-border)]  p-3 rounded-xl border"
            >
              <option value="">Select Interest</option>
              <option>Yoga</option>
              <option>Gym</option>
              <option>Diet</option>
              <option>Program</option>
            </select>
          )}

          {type === "trainer" && (
            <>
              <input
                name="specialization"
                required
                placeholder="Specialization"
                className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
              />
              <input
                name="experience"
                required
                placeholder="Experience (years)"
                className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
              />
            </>
          )}

          <textarea
            name="message"
            required
            rows={4}
            placeholder="Your Message"
            className="w-full p-3 rounded-xl border border border-[var(--card-border)]"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[var(--accent)] text-white cursor-pointer hover:scale-105 transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>

      {/* MODALS */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-[var(--bg)] rounded-3xl p-8 max-w-md text-center shadow-xl">
            {modal === "success" && (
              <>
                <h2 className="text-2xl font-bold">🎉 Thank You!</h2>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  Your request has been submitted successfully.
                  We’ll contact you soon.
                </p>
              </>
            )}

            {modal === "duplicate" && (
              <>
                <h2 className="text-2xl font-bold">⚠ Already Submitted</h2>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  A request with this email was submitted recently.
                  Please wait 5 minutes or try another email.
                </p>
              </>
            )}

            <button
              onClick={() => setModal(null)}
              className="mt-6 px-6 py-2 rounded-xl bg-[var(--accent)] text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
