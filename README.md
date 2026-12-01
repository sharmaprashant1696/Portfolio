# Prashant Kumar Sharma — Data Scientist Portfolio

A futuristic, sophisticated personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Three.js, and EmailJS.

**Live Site:** https://sharmaprashant1696.github.io/Portfolio/

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/sharmaprashant1696/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the site.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Global layout with fonts & SEO
│   ├── page.tsx           # Home page (all sections)
│   ├── globals.css        # Tailwind + custom styles
│   └── [section]/         # Individual section routes
├── components/            # React components
│   ├── ui/               # Primitive components (Button, Card, Counter)
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Workflow.tsx
│   ├── AILab.tsx
│   ├── Education.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── Background3D.tsx
├── data/
│   └── site.ts           # Central configuration (ALL content here)
├── lib/
│   ├── withBasePath.ts   # Base path helper for GitHub Pages
│   └── emailjs.ts        # EmailJS configuration
├── hooks/
│   ├── useReducedMotion.ts
│   ├── useIsMobile.ts
│   ├── useWebGLSupport.ts
│   ├── useActiveSection.ts
│   └── useTilt.ts
public/
├── images/               # Downloaded images (hero, about, project screenshots)
├── logos/                # Brand logos (downloaded)
├── favicon.svg
└── .nojekyll
.github/workflows/
└── deploy.yml           # GitHub Actions deployment
scripts/
└── check-links.mjs      # Link verification script
```

---

## ⚙️ Configuration

### Central Data (`src/data/site.ts`)

**All personal data lives here.** Edit this file to update:

- Identity (name, role, tagline, location, contact)
- Professional summary & AI statement
- Skills (categories, items, logos)
- Experience (roles, companies, bullets)
- Projects (titles, descriptions, tech stacks, GitHub URLs, preview images)
- Workflow steps
- AI Lab content
- Education
- Certifications (titles, Credly URLs)
- SEO metadata
- Social links

> **Rule:** Never hard-code personal facts in components. Components read exclusively from `site.ts`.

### Environment Variables (`.env.local`)

```env
# EmailJS (required for contact form)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Base path for GitHub Pages
NEXT_PUBLIC_BASE_PATH=/Portfolio
```

---

## 📧 EmailJS Setup (Contact Form)

The contact form **actually sends emails** via EmailJS. Follow these steps:

### 1. Create EmailJS Account

1. Go to [emailjs.com](https://emailjs.com) and create a free account
2. Verify your email

### 2. Add Email Service

1. **Email Services → Add New Service → Gmail**
2. Connect `sharmaprashant1696@gmail.com`
3. Copy the **Service ID** → `NEXT_PUBLIC_EMAILJS_SERVICE_ID`

### 3. Create Email Template

1. **Email Templates → Create New Template**
2. Configure:
   - **To Email:** `sharmaprashant1696@gmail.com` (fixed, not a variable)
   - **From Name:** `{{from_name}}`
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `[Portfolio] {{subject}}`
   - **Body:**
     ```
     Sender Name: {{from_name}}
     Sender Email: {{from_email}}
     Subject: {{subject}}

     {{message}}
     ```
3. Save and copy **Template ID** → `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`

### 4. Get Public Key

1. **Account → General → Public Key**
2. Copy → `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

### 5. Configure Environment

```bash
# Local development
cp .env.example .env.local
# Edit .env.local with your three IDs

# GitHub Pages deployment
# Add the same three values as Repository Variables in GitHub:
# Settings → Secrets and variables → Actions → Variables
```

### 6. Security Recommendations

- In EmailJS dashboard, restrict allowed domains to:
  - `sharmaprashant1696.github.io`
  - `localhost` (for development)
- Enable CAPTCHA if available on your plan
- Note: The public key is visible in the browser by design. The honeypot, time-check, and 30-second cooldown provide abuse protection.
- Check the current free-plan monthly email limit.

### 7. Test

```bash
npm run dev
# Fill out the contact form and submit
# Check your email at sharmaprashant1696@gmail.com
```

---

## 🖼️ Assets Setup

### Required Images (download to `public/images/`)

| Image | Source URL | Destination | Notes |
|-------|------------|-------------|-------|
| Hero Portrait | `https://github.com/sharmaprashant1696/Portfolio/blob/main/Gemini_Generated_Image_tvldcutvldcutvld.png` | `public/images/hero-portrait.jpg` | 286×380 JPEG, display ≤380px tall |
| About Portrait | `https://raw.githubusercontent.com/sharmaprashant1696/Portfolio/main/2.png` | `public/images/about-portrait.jpg` | 1536×1024 JPEG (despite .png extension) |
| Project 5 - Screenshot 1 | `https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/1.Source%20data_Dashboard.png` | `public/images/projects/1.Source_data_Dashboard.png` | 1366×768 |
| Project 5 - Screenshot 2 | `https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/2.AMAZON_Dashboard.png` | `public/images/projects/2.AMAZON_Dashboard.png` | 1366×768 |
| Project 5 - Screenshot 3 | `https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/3.coffee_data_Dashboard.png` | `public/images/projects/3.coffee_data_Dashboard.png` | 1286×558 |

### Open Graph Image

Create `public/images/og-image.png` (1200×630) with:
- Monogram "PS"
- "Prashant Kumar Sharma"
- "Data Scientist"

### Favicon

Already provided as `public/favicon.svg` (cyan "PS" on deep navy).

---

## 🏷️ Brand Logos

### Sourced from `simple-icons`

The following have official logos in `simple-icons` (automatically used):

- Python, NumPy, Pandas, Matplotlib, Scikit-learn, Tableau, Power BI
- Jupyter, Git, Ollama, Kaggle, OpenAI, Anthropic, IBM
- GitHub, LinkedIn

### Sourced from `@lobehub/icons`

AI brands available in `@lobehub/icons`:

- DeepSeek, Qwen, Gemma, ComfyUI, Flux, Claude

### Need Manual Download (`public/logos/`)

These have no reliable CDN logos — add manually and list below:

| Skill | Suggested Source |
|-------|------------------|
| Seaborn | https://seaborn.pydata.org/_static/logo-wide-lightbg.svg |
| VBA | Microsoft VBA logo |
| Excel Macros | Microsoft Excel logo |
| OpenCode | https://opencode.ai/logo.svg |
| Wan | https://github.com/Wan-Video/Wan2.1/raw/main/assets/logo.png |
| Microsoft Excel | Microsoft Fluent emoji |
| Visual Studio Code | VS Code official logo |

**To add:** Download SVG/PNG → `public/logos/{slug}.svg` → update `site.ts` slug to local path.

---

## 🛠️ Development Commands

```bash
# Development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Production build
npm run build

# Preview production build
npm start

# Verify all external links
npm run check-links
```

---

## 🚀 Deployment

### GitHub Pages (Primary)

1. Push to `main` branch
2. GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys automatically
3. Ensure these **Repository Variables** are set:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`
4. Site lives at: `https://sharmaprashant1696.github.io/Portfolio/`

### Vercel / Netlify (Alternative)

1. Import repository
2. Set Environment Variables (same three EmailJS vars)
3. Set `NEXT_PUBLIC_BASE_PATH=` (empty)
4. Deploy — works unchanged

---

## ♿ Accessibility & Performance

### Accessibility (WCAG AA)

- Semantic HTML5 (landmarks, headings, lists)
- Focus-visible outlines on all interactive elements
- ARIA labels, roles, and live regions
- `prefers-reduced-motion` respected (disables Lenis, parallax, particles, tilt, count-ups)
- Keyboard navigation (tabs, arrow keys in Workflow)
- Alt text on all content images
- Decorative elements marked `aria-hidden`
- Sufficient color contrast

### Performance

- Next.js static export (`output: 'export'`)
- Images: `unoptimized: true` for GitHub Pages compatibility
- Three.js: DPR capped at 1.5, ~1200 particles desktop / 400 mobile
- Dynamic imports with `ssr: false` for heavy 3D components
- Lazy loading for below-fold images
- GSAP contexts & ScrollTriggers cleaned up on unmount
- Framer Motion `whileInView` with `once: true` for section animations

---

## 🔧 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Animation | Framer Motion (component), GSAP + ScrollTrigger (scroll) |
| Smooth Scroll | Lenis |
| 3D | Three.js via @react-three/fiber & @react-three/drei |
| Email | @emailjs/browser |
| Icons | lucide-react, simple-icons, @lobehub/icons |
| Fonts | Space Grotesk, Inter, JetBrains Mono (via next/font) |

---

## 📝 Assumptions & Notes

1. **Internship dates:** Used exactly as provided (April–June 2026, 3 months)
2. **Course provider:** Not specified — omitted per rules
3. **System Analyst duration:** Calculated as "1 Year 2 Months" from April 2023 – May 2024
4. **SpaceX & Fraud Detection projects:** No verified GitHub URLs — no "View on GitHub" buttons shown
5. **Excel Dashboard repo:** `https://github.com/sharmaprashant1696/excel-dashboard` is empty — commented in `site.ts` to replace link when populated
6. **Phone number:** Displayed exactly as `7875496042` with `tel:` link (no country code added)
7. **Resume URL:** Single source of truth in config, used in Navbar, Hero, Mobile Menu, Footer
8. **Counters:** Only the four sourced quantities (3 months, 5 projects, 4 certs, 7 steps)
9. **AI Lab:** All tools framed as "explored/used" — no training/fine-tuning claims
10. **Certificate IDs:** Not displayed per requirements
11. **Open Graph image:** Placeholder created — replace with branded version
12. **Logos needing manual replacement:** Listed above — add to `public/logos/` when available

---

## 📄 License

MIT License — feel free to use as a template for your own portfolio.

---

## 🤝 Credits

- Design & Development: Custom implementation per specification
- Fonts: Google Fonts (Space Grotesk, Inter, JetBrains Mono)
- Icons: Lucide, Simple Icons, LobeHub Icons
- 3D: Three.js, React Three Fiber, React Three Drei
- Animations: Framer Motion, GSAP, Lenis
- Email: EmailJS