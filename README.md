# Sachin Kumar — Developer Portfolio

A single-page personal portfolio built with React and Vite. It presents an introduction, background, skills, selected projects, timeline, and contact section in an animated, interactive layout.

## Sections

The main application composes the page from reusable components:

- **Hero:** name, animated typewriter introduction, and 3D visual scene.
- **About:** personal introduction.
- **Skills:** technical skills overview.
- **Projects:** selected project cards with descriptions, technology tags, and repository links.
- **Timeline:** experience/learning timeline.
- **Contact:** contact section and footer.

## Interaction and visual effects

- Intro/loading screen before the main page is shown.
- Smooth scrolling powered by Lenis.
- Animated section and card transitions with Framer Motion.
- GSAP-powered project-card tilt and pointer reflection effects.
- Three.js scene rendered through React Three Fiber and Drei.
- Theme toggle, custom cursor, and scroll progress indicator.

## Tech stack

- React 19
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- Lenis smooth scrolling
- Three.js, React Three Fiber, and Drei
- Lucide React

## Project structure

```text
.
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Timeline.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── Cursor.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── ScrollProgress.jsx
│   ├── three/             # Three.js scene components
│   ├── App.jsx             # Main page composition and smooth scroll
│   └── App.css
├── public/
├── package.json
└── README.md
```

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/furrysachin/portfolio.git
cd portfolio
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview a production build:

```bash
npm run preview
```

## Customization

Update the content in the section components under `src/components/`. Project cards and their displayed links are currently defined in `src/components/Projects.jsx`.

## Author

**Sachin Kumar**  
[GitHub](https://github.com/furrysachin) · [LinkedIn](https://www.linkedin.com/in/sachin-kumar-3476aa24a/)
