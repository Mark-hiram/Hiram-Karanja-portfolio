# Hiram Karanja Wangari — Personal Portfolio

A responsive, bilingual (**English / Kiswahili**) personal portfolio website for **Hiram Karanja Wangari**, BSc Mathematics and Computer Science graduate from Meru University of Science and Technology. Built with React, TypeScript, Tailwind CSS, GSAP, and ScrollTrigger.

## Features

- **Sticky Navigation & Live Clock**: Single-row navigation (`Home`, `Skills`, `Gallery`, `My Story`, `Contact`) with a live local time and date readout, mobile drawer menu, and an **EN | SW** language toggle.
- **Top Scroll Progress Bar**: A GSAP ScrollTrigger-driven progress bar pinned to the top edge of the viewport.
- **Hanging Pull-Cord Theme Switch**: An interactive top-right cord that stretches, bounces back with elastic GSAP physics, and toggles between light and dark modes (with drag, click, and keyboard support).
- **Hero with Ring-Bound Flip Calendar**: Introduces Hiram and flips through core roles (`Software Developer`, `Data Analyst`, `Maths Tutor`) with 3D `rotateX` mechanics alongside an arched graduation portrait.
- **Interactive Arched Doors**: Three coloured arched doors (`Skills`, `Gallery`, `Certificates`) with brass nameplates and handles. Hovering peeks inside; clicking swings the door open, zooms through the doorway into a focused room view, and provides a **Back to the doors** control.
- **Skills & Capabilities**: Organized overview of coding, machine learning, data analysis, IoT/CCTV systems, graphical design, and languages.
- **Certificates & Document Previews**: Displays verified academic, ALX Africa, Cisco Networking Academy, JKF, and ICT recommendation PDFs in read-only mode with direct verification links and an inline document preview modal.
- **Gallery & Lightbox**: Geometric mathematical plates grid with a keyboard-accessible click-to-enlarge lightbox.
- **My Story Timeline**: Scroll-driven `"Let's go back in time"` section where the active year on the left updates as education and work milestones scroll past on the right.
- **Contact & Footer**: Direct email and phone actions plus one-click email copy.
- **Accessibility & Scroll Polish**: Keyboard navigable, GSAP ScrollTrigger section entrance animations, CSS proximity scroll snapping with sticky-header offset (`scroll-padding-top`), a **Back to top** button that appears after scrolling past the hero, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation**: GSAP & ScrollTrigger
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   └── assets/aistudio/          # Certificate PDFs and graduation photo
├── src/
│   ├── components/
│   │   ├── BackToTopButton.tsx   # Appears after scrolling past Hero
│   │   ├── CertificatesManager.tsx
│   │   ├── CertificatesSection.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── DoorsSection.tsx      # 3D arched doors directory
│   │   ├── GalleryPlate.tsx      # Inline SVG geometric diagrams
│   │   ├── GallerySection.tsx    # Grid + lightbox viewer
│   │   ├── HeroSection.tsx       # Flip calendar + graduation portrait
│   │   ├── MyStorySection.tsx    # Scroll-synced career timeline
│   │   ├── Navbar.tsx            # Sticky header, clock & EN/SW toggle
│   │   ├── ProjectsSection.tsx   # Hidden until real projects are added
│   │   ├── PullCordThemeSwitch.tsx
│   │   ├── RoomOverlay.tsx       # Zoomed room modal for doors
│   │   ├── ScrollProgressBar.tsx
│   │   └── SkillsSection.tsx
│   ├── context/
│   │   └── LanguageContext.tsx   # Persistent EN / SW state
│   ├── data/
│   │   ├── portfolioData.ts      # Profile, skills, certs, gallery, story
│   │   └── translations.ts       # English & Kiswahili copy
│   ├── hooks/
│   │   └── useSectionEntrance.ts # GSAP ScrollTrigger section fade/slide-up
│   ├── utils/
│   │   └── placeholders.ts       # Filters bracketed placeholder fields
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── metadata.json
└── package.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```

3. Type-check with TypeScript:
   ```bash
   npm run lint
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview the production build locally:
   ```bash
   npm run preview
   ```
