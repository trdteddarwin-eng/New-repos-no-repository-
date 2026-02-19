# AlignWell Chiropractic Website

## What This Is
A Next.js 16 static site for a chiropractic clinic called **AlignWell**. Built for a client as a sales-focused, conversion-optimized website. The goal is to get visitors to **book appointments**. Everything on the site is designed to drive that action.

This is a **client deliverable** — we're building this to show clear ROI (more bookings, more calls, more patients). A Gamma presentation explaining the site's value to the client is planned but not yet created.

## Tech Stack
- **Framework**: Next.js 16.1.6 (App Router, static export via `generateStaticParams`)
- **Styling**: Tailwind CSS v4 (CSS-based config via `@theme` in `globals.css`, NO `tailwind.config.js`)
- **Animations**: `motion` (Framer Motion) for animated testimonials
- **Fonts**: Inter (body) + Lora (headings) via `next/font/google`
- **Icons**: `react-icons` (Feather icons `Fi*`, Game icons `Gi*`)
- **No backend** — all data is static, defined in `data/services.ts`
- **No shadcn yet** — `components/ui/` folder exists for future shadcn components

### Dependencies
```json
{
  "motion": "^12.34.2",
  "next": "16.1.6",
  "react": "19.2.3",
  "react-dom": "19.2.3",
  "react-icons": "^5.5.0"
}
```

## File Structure

```
app/
  layout.tsx              — Root layout (fonts, Navbar, Footer, StickyMobileCTA)
  page.tsx                — Homepage (Hero → Why Choose Us → Services → Testimonials → Book Online → CTA)
  globals.css             — Tailwind v4 theme, gradients, animations, sparkle button CSS
  about/page.tsx          — About page (doctor bio, mission, credentials)
  contact/page.tsx        — Contact page (BookingWidget + contact info + ContactForm + map)
  services/
    page.tsx              — Services listing (grid of all 8 services + "How It Works" steps)
    [slug]/page.tsx       — Service detail (dark hero, description+benefits sidebar, steps, BookingWidget, FAQ, related services)

components/
  Hero.tsx                — Homepage hero with urgency badge, doctor illustration, floating medical icons, sparkle CTA button
  Navbar.tsx              — Fixed navbar with mobile menu, phone number, "Schedule an Appointment" button
  Footer.tsx              — Site footer with links, services list, contact info
  ServiceCard.tsx         — Reusable service card (icon, title, description, hover effect, link)
  FAQAccordion.tsx        — Expandable FAQ (client component, one open at a time)
  ContactForm.tsx         — 3-field form: name, phone, reason dropdown → "Request a Callback" (client component)
  BookingWidget.tsx       — Interactive booking widget with date picker, time slots, service selector, form fields, sparkle submit button (client component)
  Testimonials.tsx        — Animated 3-column scrolling testimonials with Google rating header (client component, uses motion)
  StickyMobileCTA.tsx     — Fixed bottom bar on mobile: "Call Now" + "Book Now" (client component)
  ui/
    testimonials-columns-1.tsx — Reusable infinite-scroll testimonial column (from motion, client component)

data/
  services.ts             — 8 services with full data: slug, title, icon, descriptions, whatToExpect, benefits, FAQs, imagePath
```

## Pages Overview

### Homepage (`/`)
1. **Hero** — Purple gradient background, doctor SVG illustration, floating medical icons, urgency badge ("Same-Day Appointments Available"), sparkle "Schedule an Appointment" button
2. **Why Choose Us** — 3 cards: Expert Doctors, Personalized Care, Modern Techniques
3. **Services Preview** — 4 featured service cards in a grid + "View All Services" link
4. **Testimonials** — Animated 3-column auto-scrolling reviews (9 reviews with Unsplash avatars), Google 5.0 rating, Google attribution. Uses `motion` for infinite scroll animation. Columns scroll at different speeds (15s, 19s, 17s). Responsive: 1 col mobile, 2 col tablet, 3 col desktop.
5. **Book Online** — Left: benefits list (same-day, rescheduling, phone fallback). Right: BookingWidget.
6. **CTA Banner** — Gradient purple banner with "Book Your Appointment" link

### Contact Page (`/contact`)
1. **Hero** — "Get in Touch" with urgency badge ("Responding within 2 hours")
2. **Book Online section** — Left: contact info (address, phone, email) + office hours. Right: BookingWidget.
3. **Message Form + Map** — Left: ContactForm ("Send Us a Message"). Right: map placeholder.

### Service Detail Pages (`/services/[slug]`)
1. **Dark immersive hero** — Deep indigo-to-purple gradient, glassmorphism badges, service icon, hero image on right (desktop), call button, breadcrumbs
2. **About + Benefits sidebar** — 3/5 column split. Left: detailed description paragraphs. Right: sticky benefits card with checkmarks.
3. **What to Expect** — Numbered step cards in a vertical list with hover effects
4. **Book Appointment** — Inline BookingWidget (this is the ONLY booking CTA on the page — intentionally minimal, no duplicate CTAs)
5. **FAQ** — Accordion with service-specific questions
6. **Related Services** — 3 other service cards at bottom

### Services Listing (`/services`)
Grid of all 8 services + "How It Works" 3-step process + CTA banner

### About Page (`/about`)
Doctor bio, mission, credentials, CTA

## Design System

### Colors (defined in `globals.css` `@theme`)
- Primary: `#4F46E5` (indigo)
- Primary dark: `#3730A3`
- Secondary: `#7C3AED` (purple)
- Gradient: `linear-gradient(135deg, #4F46E5, #7C3AED)` → `.gradient-primary` class
- Gradient text: `.gradient-text` class
- Background soft: `#F0F4FF`
- Background muted: `#F9FAFB`
- Google star yellow: `#FBBC04`

### Typography
- **Headings**: Lora (serif), applied globally via CSS `h1, h2, h3, h4` rule
- **Body**: Inter (sans-serif), `line-height: 1.6`
- **Heading scale**: `text-2xl sm:text-3xl lg:text-4xl` for section headings, `text-3xl sm:text-4xl lg:text-5xl` for page titles
- Font variables: `--font-inter`, `--font-heading` (set on `<body>` via layout.tsx)

### Spacing Pattern
- Section padding: `py-16 sm:py-20`
- Page hero padding: `pt-28 pb-16 sm:pt-32 sm:pb-20`
- Grid gaps: `gap-4 sm:gap-6` (tight), `gap-10 lg:gap-16` (wide 2-col)
- Card padding: `p-6 sm:p-8`

## Key Components Detail

### BookingWidget (`components/BookingWidget.tsx`)
Interactive appointment scheduler. Client component with state for:
- **Service selector** — "What brings you in?" dropdown (Back Pain, Neck Pain, Headaches/Migraines, Sciatica, Sports Injury, Posture Issues, Prenatal Care, General Wellness, Something Else)
- **Date picker** — Shows 5 days starting from today, left/right arrows to navigate weeks. Selected day uses `gradient-primary`.
- **Time slots** — 10 slots (8am–5pm) in a 4-column grid. Selected slot uses `gradient-primary`.
- **Form fields** — First name, Last name, Email
- **Submit button** — Sparkle button (see below). On submit, shows success confirmation.
- **Used on**: Homepage (Book Online section), Contact page, Service detail pages

### Sparkle Button (CSS in `globals.css`)
Fancy animated button from Uiverse.io (by MuhammadHasann). Used on:
- **Hero** "Schedule an Appointment" (Link element)
- **BookingWidget** "Book an Appointment" (button element)

How it works:
- Dark (`hsla(0,0%,12%,1)`) pill-shaped base via `::before` pseudo-element
- Purple radial gradient overlay via `::after` that fades in on hover (`--active: 1`)
- Rotating white light border via `.dots_border::before` with `animation: sparkle-rotate 2s linear infinite`
- 3 sparkle star SVG paths that pulse in sequence on hover via `animation: sparkle-path`
- Text uses `background-clip: text` with white gradient for the glow effect
- Scale up on hover, snap back on click
- Purple outer glow ring on hover

**IMPORTANT**: All sparkle CSS uses `!important` because Tailwind v4 CSS layers override custom styles otherwise. The class names are: `.sparkle-btn`, `.dots_border`, `.sparkle`, `.path`, `.text_button`.

### Testimonials (`components/Testimonials.tsx`)
Animated 3-column scrolling review wall. Uses `motion` (Framer Motion).
- 9 chiropractic-themed reviews with Unsplash avatar URLs
- `TestimonialsColumn` component (`components/ui/testimonials-columns-1.tsx`) handles infinite vertical scroll
- Each column scrolls at different speeds for staggered visual effect
- Gradient mask at top/bottom for smooth fade
- Responsive: 1 col → 2 col (md) → 3 col (lg)
- Animated entrance (fade up) on scroll into view
- Google 5.0 rating header with star icons + Google attribution link

## Services Data (`data/services.ts`)
8 services, each with:
- `slug`, `title`, `icon` (react-icons), `shortDescription`, `heroSubtitle`
- `detailedDescription` (array of paragraphs)
- `whatToExpect` (array of 6 steps)
- `benefits` (array of 5 benefits)
- `imagePath` (points to `/services/*.png`)
- `faqs` (array of 5-6 Q&A objects)

Services: Spinal Adjustments, Sports Injury Rehab, Posture Correction, Sciatica Treatment, Neck Pain Relief, Headache & Migraine Relief, Prenatal Chiropractic, Wellness Programs

Featured (homepage): spinal-adjustments, sports-injury-rehab, posture-correction, wellness-programs

## Conversion Features
1. **Sparkle booking buttons** — Eye-catching animated CTA on hero + booking widget
2. **BookingWidget everywhere** — Homepage, contact page, every service detail page
3. **Sticky Mobile CTA** — Fixed bottom bar on mobile with "Call Now" + "Book Now"
4. **Urgency badges** — Pulsing green dots: "Same-Day Appointments Available", "Responding within 2 hours"
5. **Animated testimonials** — Social proof with scrolling reviews + Google 5.0 rating
6. **Simplified contact form** — Only 3 fields, "Request a Callback" with 2-hour promise
7. **Service detail pages** — Deep content for SEO, only ONE booking CTA (not spammy)
8. **Related services** — Cross-linking at bottom of service pages

## Mobile Optimization
- All sections responsive with `py-16 sm:py-20` padding
- Hero floating icons hidden on mobile (`hidden lg:flex`)
- Headings scale from `text-2xl` → `text-4xl`/`text-5xl`
- Cards: `p-6 sm:p-8` padding
- Testimonials: 1 column on mobile, 2 on tablet, 3 on desktop
- Service detail hero image: hidden on mobile, shown `lg:block`
- Breadcrumbs: `flex-wrap` + `text-xs sm:text-sm`
- BookingWidget: full-width, responsive grid for time slots
- Sticky mobile CTA: `md:hidden`

## Important Notes
- **Tailwind v4**: No `tailwind.config.js`. Theme is in `globals.css` via `@theme inline { }`. Custom CSS needs `!important` to override Tailwind layer styles.
- **Static site**: All pages pre-rendered. No API routes, no server actions, no database.
- **Image paths**: Service images expected at `/public/services/*.png`. Currently using placeholder gradients if images don't exist.
- **Unsplash images**: Testimonial avatars use direct Unsplash URLs with `?w=80&h=80&fit=crop&crop=face`.
- **No real booking backend**: BookingWidget is UI-only. Submit just shows a "Thank You" state. Ready to connect to a real booking API.
- **No real form backend**: ContactForm submit just shows success. Ready for Formspree/API integration.
- **Phone number**: `(555) 123-4567` / `tel:+15551234567` used throughout as placeholder.
- **Address**: 123 Wellness Ave, Suite 200, Springfield, IL 62704

## Build & Dev
```bash
npm run dev    # Dev server (port 3000)
npm run build  # Static build (all pages pre-rendered)
```

## What's Next / TODO
- [ ] Create Gamma presentation explaining site value + ROI to client
- [ ] Replace placeholder phone/address/email with real client info
- [ ] Add real service images to `/public/services/`
- [ ] Connect BookingWidget to real scheduling API (Calendly, Acuity, or custom)
- [ ] Connect ContactForm to form backend (Formspree, etc.)
- [ ] Embed real Google Maps on contact page
- [ ] Add real Google Reviews or connect to Google Places API
- [ ] Replace doctor SVG illustration in Hero with actual photo
- [ ] Set up deployment (Vercel, Netlify, etc.)
