# HealthCare — Multispeciality Clinic Website

A premium, production-ready clinic/hospital website built with **React + Vite + Tailwind CSS**,
**Framer Motion**, **GSAP**, **Swiper.js**, **React Hook Form**, and **React Router**.

## What's included

**Desktop** — a full landing page: sticky glass navbar with a "Pages" dropdown, animated hero
with a GSAP parallax illustration and floating cards, animated trust stats, "Why Choose Us"
cards, a 10-department grid, a Swiper doctor carousel, a combined About + Appointment-booking
section (with live validation via React Hook Form) and a mini testimonial slider, a services
grid, a full testimonials Swiper slider, an insurance-partner marquee, a blog grid, an FAQ
accordion, a contact section with an embedded map, and a full footer with a working newsletter
form.

**Mobile (`<768px`)** — the site switches into an **app-shell**, not a shrunk website: a sticky
app header with search, a full-screen slide-in menu, and a fixed **bottom tab bar** (Home,
Doctors, Book, Services, Profile) with an elevated center FAB. Doctor cards are swipeable,
the booking flow opens as a **draggable bottom sheet**, and the Profile tab is a condensed
patient dashboard with a link out to the full dashboard page.

**Bonus pages** (linked from the desktop "Pages" menu and the mobile menu/profile tab):
- `/dashboard` — Patient Dashboard UI (appointments, medical records, prescriptions, billing, BMI calculator)
- `/admin` — Admin Dashboard UI (KPIs, a hand-rolled revenue chart, recent appointments, top doctors)

**Also included:** dark/light mode (persisted), a scroll-progress bar, a loading screen, a
back-to-top button, floating WhatsApp / call / appointment buttons, skeleton-loader styles,
button ripple + magnetic hover effects, scroll-reveal animations everywhere, and an interactive
BMI calculator.

> Doctor/patient photos are illustrated as gradient initials avatars and an inline SVG hero
> graphic instead of stock photography, so the project has **zero external image dependencies**
> and nothing to license — swap in real photography any time (see "Customizing" below).

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`). Resize your browser below `768px`
(or use your browser's device toolbar) to see the mobile app-shell with the bottom tab bar.

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`.

## Project structure

```
src/
  components/
    layout/       Navbar, AppHeader, BottomNav, MobileMenu, Footer, ScrollProgress,
                   BackToTop, LoadingScreen, FloatingButtons
    sections/      Desktop marketing sections (Hero, TrustStats, WhyChooseUs, Departments,
                   Doctors, AboutAppointment, AppointmentForm, Services, Testimonials,
                   InsurancePartners, Blog, FAQ, Contact)
    mobile/        Mobile "app" tab screens (HomeTab, DoctorsTab, AppointmentTab,
                   ServicesTab, ProfileTab)
    ui/            Reusable primitives (Button, Reveal, Counter, SectionHeading,
                   Avatar, Skeleton, BMICalculator)
  pages/           Home.jsx (desktop + mobile shell), Dashboard.jsx, Admin.jsx, NotFound.jsx
  context/         ThemeContext.jsx (dark/light mode)
  data.js          All site content — departments, doctors, services, testimonials, FAQ, etc.
  App.jsx          Router, loading screen, scroll-progress bar
  index.css        Tailwind directives + custom utilities (glassmorphism, shimmer, ripple)
```

## Customizing

- **Content:** edit `src/data.js` — departments, doctors, services, testimonials, blog posts,
  FAQs, insurance partners, and clinic contact info all live here.
- **Colors:** the exact palette from the brief is wired into `tailwind.config.js`
  (`primary`, `secondary`, `success`, `surface`, `accent`, `ink`), plus a parallel `night-*`
  set for dark mode.
- **Fonts:** Sora (display/headings) and Inter (body) are loaded via Google Fonts in
  `index.html` — swap the `<link>` and `fontFamily` block in `tailwind.config.js` to change them.
- **Real photography:** replace the `<Avatar />` usages in `Doctors.jsx`, `DoctorsTab.jsx`,
  and testimonial components with `<img>` tags once you have doctor/patient photos, and swap
  the inline `HeroIllustration` SVG in `Hero.jsx` for a real hero photo.
- **Appointment form submission:** `AppointmentForm.jsx` currently simulates a network request.
  Point the `onSubmit` handler at your booking API or email service.
- **Map:** the Contact section embeds a generic Google Maps iframe — replace the `src` query in
  `Contact.jsx` with your clinic's real address, or swap in an API-key-based embed.

## Notes

- Mobile detection is CSS-based (`md:` Tailwind breakpoint), not a JS device check — this keeps
  behavior consistent regardless of the user's actual device and avoids hydration/flash issues.
- Dark mode preference is saved to `localStorage` and respects the OS preference on first visit.
