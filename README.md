This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 🏋️‍♂️ FitVerse – Fitness Learning Platform

FitVerse is a **modern fitness learning platform** built using **Next.js (App Router)** and **Tailwind CSS v4**, designed for **beginners to intermediate learners** in **Yoga, Gym Workouts, Diet & Nutrition**.

The platform focuses on **clean UI, reusable components, scalability, and future extensibility**, making it both **product-ready** and **portfolio-worthy**.

---

## 🌟 Key Highlights

- ✅ Modern, clean, premium UI
- ✅ Learning-platform feel (not a blog / landing page)
- ✅ Mobile-first & fully responsive
- ✅ Reusable design-system architecture
- ✅ No backend required (static data for now)
- ✅ Built with scalability in mind

---

## 🧩 Tech Stack (Strict)

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS v4 (no `tailwind.config.js`)
- **Language:** TypeScript
- **Theme:** CSS Variables + Dark / Light mode
- **Email Service:** EmailJS
- **Icons:** Lucide React
- **State Management:** React Hooks
- **Deployment Ready:** Vercel compatible

---

## 📄 Pages & Features

### 🏠 Home
- Hero section with strong CTA
- Explore categories (Yoga / Workouts / Diet)
- Program highlights
- Trainer preview
- Conversion-focused final CTA

---

### 🧘 Yoga Guide
- Beginner / Intermediate / Pro filtering
- Workout-style reusable cards
- Detailed view modal:
  - Benefits
  - Step-by-step instructions
  - Safety precautions
- Glass blur modal UI
- Fully responsive grid

---

### 🏋️ Gym Workouts
- Level-based filtering
- Workout cards with:
  - Goal
  - Target muscles
  - Exercise sets & reps
- Detailed workout modal:
  - 7–8 exercises
  - Safety measures
  - Precautions
- Clean, minimal, professional UI

---

### 🥗 Diet & Nutrition
- Goal-based diet plans
- Veg / Non-Veg filtering
- Calories & meal previews
- Detailed diet view:
  - Meal breakdown
  - Nutrition tips
  - Helpful notes

---

### 📦 Programs
- Lead-conversion focused program cards
- Beginner → Pro programs
- Includes Yoga + Gym + Diet
- No modal (intentional UX decision)
- CTA redirects to Contact page

---

### 🧑‍🏫 Trainers
- Trainer profiles using shared base card system
- Profile-style detail modal:
  - Image
  - Specialization
  - Experience
  - Rating & badges
- Reviews section (future-ready)
- “Become a Trainer” CTA

---

### 📩 Contact
- User Inquiry & Trainer Application forms
- Form validation (name, email, phone)
- Duplicate submission prevention (5 min)
- Success & duplicate modals
- Email delivery via EmailJS
- Theme-safe & hydration-safe

---

## 🎨 UI / UX Design Principles

- Clean whitespace
- Rounded corners
- Soft shadows
- Glassmorphism effects
- Consistent spacing
- Modern typography
- Mobile-first approach
- Accessible & readable layouts

---

## 🧠 Architecture Decisions

- **Single reusable card system** for Yoga, Workouts, Diet, Trainers & Programs
- **Single reusable modal system** with layout variants
- Page-level filtering (not baked into components)
- Client-only logic guarded to avoid hydration errors
- Theme-safe rendering using `next-themes`

---

## 🔮 Upcoming / Planned Features

- ⭐ Trainer rating & review submission
- 📅 Book trainer sessions
- 🧑‍💼 Trainer onboarding dashboard
- 📊 User progress tracking
- 🔐 Authentication (optional)
- 🗂️ Backend integration (MongoDB / Firebase)
- 📱 PWA support
- 🌍 Multi-language support

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/fitverse.git
cd fitverse


📂 Project Structure (Simplified)
app/
 ├─ layout.tsx
 ├─ page.tsx
 ├─ yoga/
 ├─ workouts/
 ├─ diet/
 ├─ programs/
 ├─ trainers/
 ├─ contact/
components/
 ├─ cards/
 │   └─ BaseContentCard.tsx
 ├─ ui/
 │   └─ BaseDetailsModal.tsx
 ├─ layout/
 │   ├─ Navbar.tsx
 │   └─ Footer.tsx
data/
 ├─ yoga.ts
 ├─ workouts.ts
 ├─ diet.ts
 ├─ trainers.ts
 └─ programs.ts
styles/
 └─ globals.css


🧑‍💻 Author
Akash
Frontend Developer | React | Next.js | UI/UX
📧 Email: project.akashofficail@gmail.com