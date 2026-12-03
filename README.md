# Aman Pujara — Developer Portfolio

Personal developer portfolio for **Aman Pujara**, a BCA graduate (Graphic Era Deemed to be University, Dehradun) and aspiring Full Stack Developer based in **Greater Noida, Uttar Pradesh, India**, focusing on **Java, Spring Boot, React, JavaScript, and MySQL**.

- **Repository**: https://github.com/kartikvermajs/aman-pujara-portfolio
- **Live URL (GitHub Pages)**: https://kartikvermajs.github.io/aman-pujara-portfolio/ *(requires GitHub Pages → Source: GitHub Actions enabled in repository settings)*

---

## Sections & Features

- **Neumorphism (Soft UI) & Dark/Light Theme**: Tactile extruded and inset Soft UI surfaces across a single continuous canvas with a persistent Dark / muted-Light theme toggle (`ThemeContext`).
- **Hero & Introduction**: Professional introduction, circular Neumorphic portrait frame, Greater Noida location, and quick actions (**Explore My Work**, **Download Resume**, **Contact Me**).
- **About Me**: Academic background (BCA, 2023–2026, CGPA 7.5), prior corporate experience at Aptara, and Full Stack Development focus.
- **Professional Experience**: Former Employee at **Aptara** (PPC Department, 3 months) working on XML-based content publishing workflows, structured journal content, quality checking, and a documented career transition into software development.
- **Interactive Skills**: Category-filtered Soft UI skill pill cards with click-to-inspect details across **Frontend**, **Backend**, **Database**, **Tools**, and **Additional Experience** (XML, Structured Content Publishing, Quality Checking).
- **Projects Showcase**: Custom visual previews and interactive detail modals for:
  - **AI Expense Tracker** (Java, Spring Boot, Spring Security JWT, MySQL, React, Tailwind CSS, Recharts)
  - **Jarvis AI Assistant** (Python, Flask, Flask-SocketIO, Gemini API, SpeechRecognition, HTML/CSS/JS)
  - **Personal Developer Portfolio** (React, Vite, JavaScript, Tailwind CSS, Framer Motion)
  - **Java DSA & SQL Learning** (Java, DSA, SQL, MySQL, JDBC)
- **GitHub Repositories**: Direct links to public repositories under `@amanpujara333-png`.
- **Education & Certifications**: Graphic Era (Deemed to be University) BCA details plus MongoDB University and NPTEL IIT certifications.
- **Currently Exploring Opportunities**: Target roles in Software Development, Java Development, Full Stack Development, and Software Engineering Trainee positions.
- **Resume & Contact**: Direct PDF download/preview, clickable `mailto:` link (`amanpujara333@gmail.com`), one-click email copy, LinkedIn/GitHub links, and a Neumorphic contact form (`Name`, `Email`, `Message`, `Send Message`).

---

## Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Lucide React
- **Linting & Tooling**: Oxlint, PostCSS/Tailwind v4 custom `@custom-variant light`

---

## Project Structure

```text
aman-pujara-portfolio/
├── .github/workflows/
│   └── deploy.yml                # GitHub Pages CI/CD deployment workflow
├── public/
│   ├── favicon.svg               # Site icon
│   ├── profile.jpg               # Profile headshot
│   └── resume.pdf                # Downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky navigation, mobile drawer & theme toggle
│   │   ├── ParticlesBackground.jsx # Subtle canvas particle network
│   │   ├── Hero.jsx              # Intro, circular portrait frame & CTA buttons
│   │   ├── About.jsx             # Academic & career background
│   │   ├── Experience.jsx        # Aptara PPC / XML experience & transition
│   │   ├── Skills.jsx            # Category-filtered Soft UI skill pill cards
│   │   ├── Projects.jsx          # Project cards grid
│   │   ├── ProjectPreview.jsx    # Custom visual previews per project
│   │   ├── ProjectModal.jsx      # Project architecture & details modal
│   │   ├── GitHubSection.jsx     # Public GitHub repository links
│   │   ├── Education.jsx         # BCA degree & certifications
│   │   ├── Opportunities.jsx     # Career availability section
│   │   ├── ResumeSection.jsx     # Resume download & modal preview
│   │   ├── Contact.jsx           # Direct contact cards & Neumorphic message form
│   │   ├── Footer.jsx            # Footer & scroll-to-top
│   │   └── Icons.jsx             # Brand SVG icons
│   ├── context/
│   │   └── ThemeContext.jsx      # Dark/Light theme provider
│   ├── data/
│   │   ├── personalData.js       # Profile info, bio, and social links
│   │   ├── experienceData.js     # Aptara experience data
│   │   ├── skillsData.js         # Categorized skills data
│   │   ├── projectsData.js       # Project details & links
│   │   ├── githubData.js         # Featured GitHub repositories
│   │   └── educationData.js      # Degree & certifications data
│   ├── App.jsx
│   ├── index.css                 # Tailwind v4 custom light variant & Soft UI utilities
│   └── main.jsx
├── index.html                    # SEO & Open Graph metadata
├── package.json
└── vite.config.js
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Lint & build production bundle
npm run lint
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

### GitHub Pages (Included Workflow)
1. Open **Settings → Pages** in `kartikvermajs/aman-pujara-portfolio`.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes to:
   `https://kartikvermajs.github.io/aman-pujara-portfolio/`

### Vercel
1. Import `kartikvermajs/aman-pujara-portfolio` in [Vercel](https://vercel.com).
2. Keep the default Vite settings (`npm run build`, output directory `dist`) and deploy.
