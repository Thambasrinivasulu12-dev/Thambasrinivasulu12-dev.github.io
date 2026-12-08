# Personal Portfolio Website — B.Tech ECE (2026) | Python & Software Developer

A modern, responsive, dark-theme personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for a **2026 B.Tech Electronics and Communication Engineering (ECE)** graduate from **Siddharth Institute of Engineering and Technology** seeking entry-level opportunities in **Python Development**, **Software Development**, and **IT Support**.

---

## Key Features

- **Dark & Light Mode Toggle**: Black, midnight navy, and purple gradient theme by default, with a persistent light mode switch (`localStorage`).
- **Animated Hero & Typing Effect**: Prominently displays your name, `"Hi, I'm a Python Developer."` animated role cycle, subtitle, profile image, and working action buttons (**Download Resume**, **View Projects**, **Contact Me**).
- **Reusable Component Architecture**: Single-source configuration in `js/data.js` rendered cleanly by `js/components.js`.
- **Technical Skills Showcase**: Interactive category filter tabs and animated proficiency meters for **Python**, **Django**, **SQL**, **HTML**, **CSS**, **Excel**, and **Git and GitHub**.
- **Featured Projects + Preview Modal**:
  - **StockPulse IMS — Inventory Management System** (Python, Django, SQLite, Bootstrap 5, Chart.js)
  - **JobConnect — Online Job Application Portal** (Python, Django, SQLite, JavaScript, Bootstrap 5)
  - Includes custom project previews, **View Project** detail modals, and GitHub links.
- **Education & Transparent Experience/Certifications**:
  - B.Tech in Electronics and Communication Engineering, **Siddharth Institute of Engineering and Technology** (Graduation Year: **2026**).
  - Dedicated **Experience & Certifications** section with zero fabricated entries and ready-to-edit arrays in `js/data.js`.
- **Functional Resume Download & Preview**: Direct PDF download plus in-browser PDF preview modal.
- **Interactive Contact Section**: One-click email copy, LinkedIn & GitHub links, and validated contact form.
- **SEO & Accessibility Ready**: Semantic HTML5 landmarks, Open Graph metadata, JSON-LD `Person` schema, keyboard-accessible modals (`Escape`), and `prefers-reduced-motion` support.

---

## Folder Structure

```text
portfolio/
├── index.html
├── README.md
├── vercel.json
├── css/
│   ├── styles.css
│   └── animations.css
├── js/
│   ├── data.js          # Edit your name, links, skills, projects & certs here
│   ├── components.js    # Reusable DOM component renderers
│   └── main.js          # Theme toggle, typing effect, modals, scroll spy, form
└── assets/
    ├── images/
    │   ├── favicon.svg
    │   ├── profile-avatar.svg
    │   ├── project-stockpulse.svg
    │   └── project-jobconnect.svg
    └── resume/
        └── Resume_2026_ECE_Python_Developer.pdf
```

---

## Personalizing Your Details

1. **Update Profile, Contact Links & Projects**:
   Open `js/data.js` and edit `window.PORTFOLIO_DATA.profile`:
   - `fullName` & `initials`
   - `email` & `emailHref`
   - `githubUrl` & `githubLabel`
   - `linkedinUrl` & `linkedinLabel`
   - *(Optional)* Add a [Formspree](https://formspree.io/) endpoint to `formEndpoint` for direct serverless form submissions (otherwise the form opens a pre-filled `mailto:` draft cleanly).
2. **Replace Profile Photo**:
   Save your photo as `assets/images/profile.jpg` (or `.png`) and update `profileImage: "assets/images/profile.jpg"` in `js/data.js`.
3. **Connect Your Real PDF Resume**:
   Replace `assets/resume/Resume_2026_ECE_Python_Developer.pdf` with your actual PDF resume (keep the filename, or update `resumeUrl` in `js/data.js` and `index.html`).
4. **Add Internships or Certifications Later**:
   Add entries to the `internships` and `certifications` arrays in `js/data.js` following the commented templates.

---

## Running Locally

Because the scripts load cleanly in order without requiring a bundler, you can run the site in two ways:

### Option 1: Using Python's Built-in HTTP Server (Recommended)
```powershell
cd C:\Users\acer\.gemini\antigravity\scratch\portfolio
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

### Option 2: VS Code Live Server
1. Open the `portfolio` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

---

## Deploying Online (Free)

### Option A: Deploy with GitHub Pages
1. Create a new GitHub repository (e.g., `portfolio` or `<your-username>.github.io`).
2. Push this project to GitHub:
   ```powershell
   cd C:\Users\acer\.gemini\antigravity\scratch\portfolio
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Your live portfolio URL will appear in 1–2 minutes.

### Option B: Deploy with Vercel
1. Push your `portfolio` folder to a GitHub repository (or install the Vercel CLI with `npm i -g vercel`).
2. **Via Vercel Dashboard**: Go to [vercel.com](https://vercel.com), click **Add New → Project**, import your GitHub repository, leave the Build Command empty (static site), and click **Deploy**.
3. **Via Vercel CLI**:
   ```powershell
   cd C:\Users\acer\.gemini\antigravity\scratch\portfolio
   vercel
   ```
   Follow the prompts to deploy immediately.
