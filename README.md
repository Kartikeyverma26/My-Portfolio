# Portfolio

A responsive personal portfolio website built with React, Vite, and Tailwind CSS. It includes a hero section, profile information, skills, education, projects, and a contact form.

## Features

- Responsive single-page layout
- Dark portfolio theme with animated section entrances
- Skills organized by category
- Education and project cards
- GitHub, LinkedIn, email, and resume links
- Contact form powered by EmailJS
- Toast notifications for form submission status

## Tech stack

- React 18
- Vite 6
- Tailwind CSS 4
- EmailJS Browser SDK
- React Icons
- Sonner

## Prerequisites

- Node.js 18 or newer
- npm

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL printed by Vite (normally [http://localhost:5173](http://localhost:5173)).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Customizing the portfolio

Most portfolio content is stored in [`src/data/portfolioData.js`](src/data/portfolioData.js).

| Export | Purpose |
| --- | --- |
| `personalInfo` | Name, title, tagline, bio, location, email, and avatar initials |
| `skills` | Skill categories and their items |
| `experience` | Work experience entries |
| `education` | Schools, degrees, years, and GPA |
| `projects` | Project titles, descriptions, technologies, images, and links |
| `socialLinks` | GitHub, LinkedIn, and email links |

Projects can use a local image path or a remote image URL. Set `demo` to an empty string when a live demo is not available. Set `github` to `#` when a repository link is not available.

The main page layout is composed in [`src/App.jsx`](src/App.jsx). Section components are in [`src/components/sections/`](src/components/sections/), and shared layout components are in [`src/components/layout/`](src/components/layout/).

## Contact form setup

The contact form uses EmailJS. Create an EmailJS account, service, and email template, then add the following values to a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Configure the EmailJS template to accept these form fields:

| Field name | Used for |
| --- | --- |
| `user_name` | Sender's name |
| `user_email` | Sender's email |
| `subject` | Message subject |
| `message` | Message body |

Restart the development server after changing `.env`.

> Do not commit real EmailJS credentials or other secrets. Vite exposes variables prefixed with `VITE_` to browser code, so these values should not be treated as server-side secrets.

## Production build

Create the production build:

```bash
npm run build
```

The generated files are written to `dist/`. Deploy the contents of this folder to any static hosting service. To test the build locally:

```bash
npm run preview
```

If your hosting provider requires a different build command or output directory, use `npm run build` and `dist`, respectively.

## Project structure

```text
.
├── public/
│   └── Kartikey-Verma.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
