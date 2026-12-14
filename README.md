# Portfolio

A clean, minimal personal portfolio website built with React + Vite.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customizing content

Everything is in one file — **`src/data/portfolioData.js`**:

- `personalInfo` — name, title, bio, location, email
- `skills` — categories and items (add/remove categories freely)
- `experience` — work history with bullets
- `education` — school, degree, GPA, coursework
- `projects` — title, description, tech stack, GitHub/demo links
- `socialLinks` — GitHub, LinkedIn, email

## Activating the contact form (EmailJS)

1. Create a free account at [emailjs.com](https://emailjs.com)
2. Create a **Service** and a **Template** in the dashboard
3. Create a `.env` file in the project root:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Open `src/components/sections/Contact.jsx` and uncomment the `emailjs.sendForm` block

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder.
