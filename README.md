# Kartikey Verma | Personal Portfolio

A modern, responsive personal portfolio built with **React, Vite, and Tailwind CSS**. Designed to showcase my technical skills, academic background, projects, and development journey through a clean and interactive interface.

## ✨ Features

- **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- **Modern UI** – Clean dark theme with smooth animations and transitions.
- **Hero Section** – Personal introduction and professional highlights.
- **Skills Showcase** – Technical skills organized into categories.
- **Education** – Academic background and qualifications.
- **Projects** – Selected projects with descriptions, technologies, and links.
- **Contact Form** – EmailJS-powered contact form for direct communication.
- **Social Links** – Quick access to GitHub, LinkedIn, and email.
- **Toast Notifications** – Real-time feedback for contact form submissions.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI development |
| Vite 6 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive design |
| EmailJS | Contact form integration |
| React Icons | Icon library |
| Sonner | Toast notifications |

## 📁 Project Structure

```text
Portfolio/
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

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kartikeyverma26/My-Portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd My-Portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite, usually `http://localhost:5173`.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate an optimized production build |
| `npm run preview` | Preview the production build locally |

## ⚙️ Customization

Portfolio content is primarily managed through:

`src/data/portfolioData.js`

The file contains the following exports:

| Export | Description |
|---|---|
| `personalInfo` | Personal details, introduction, and profile information |
| `skills` | Technical skills organized by category |
| `experience` | Professional experience entries |
| `education` | Academic qualifications and details |
| `projects` | Project descriptions, technologies, images, and links |
| `socialLinks` | GitHub, LinkedIn, and email links |

The main application layout is defined in `src/App.jsx`.

Reusable components are organized into:

- `src/components/sections/` – Portfolio sections.
- `src/components/layout/` – Shared layout components.
- `src/components/ui/` – Reusable UI elements.

## 📧 Contact Form Configuration

The contact form uses EmailJS to handle email submissions.

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Configure an email service and template.
3. Create a `.env` file in the project root.
4. Add the following environment variables:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

### Required Email Template Fields

| Field | Description |
|---|---|
| `user_name` | Sender's name |
| `user_email` | Sender's email address |
| `subject` | Message subject |
| `message` | Message content |

Restart the development server after updating environment variables.

**Security Note:** Never commit real credentials or secrets to GitHub. Variables prefixed with `VITE_` are exposed to client-side code and should not be considered private credentials.

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

The project can be deployed to static hosting platforms such as Vercel or Netlify.

## 👨‍💻 Author

**Kartikey Verma**

Full-Stack Developer | Computer Science Student

- GitHub: [@Kartikeyverma26](https://github.com/Kartikeyverma26)
- Portfolio: [Live Website](# Kartikey Verma | Personal Portfolio

A modern, responsive personal portfolio built with **React, Vite, and Tailwind CSS**. Designed to showcase my technical skills, academic background, projects, and development journey through a clean and interactive interface.

## ✨ Features

- **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- **Modern UI** – Clean dark theme with smooth animations and transitions.
- **Hero Section** – Personal introduction and professional highlights.
- **Skills Showcase** – Technical skills organized into categories.
- **Education** – Academic background and qualifications.
- **Projects** – Selected projects with descriptions, technologies, and links.
- **Contact Form** – EmailJS-powered contact form for direct communication.
- **Social Links** – Quick access to GitHub, LinkedIn, and email.
- **Toast Notifications** – Real-time feedback for contact form submissions.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI development |
| Vite 6 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive design |
| EmailJS | Contact form integration |
| React Icons | Icon library |
| Sonner | Toast notifications |

## 📁 Project Structure

```text
Portfolio/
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

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kartikeyverma26/My-Portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd My-Portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite, usually `http://localhost:5173`.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate an optimized production build |
| `npm run preview` | Preview the production build locally |

## ⚙️ Customization

Portfolio content is primarily managed through:

`src/data/portfolioData.js`

The file contains the following exports:

| Export | Description |
|---|---|
| `personalInfo` | Personal details, introduction, and profile information |
| `skills` | Technical skills organized by category |
| `experience` | Professional experience entries |
| `education` | Academic qualifications and details |
| `projects` | Project descriptions, technologies, images, and links |
| `socialLinks` | GitHub, LinkedIn, and email links |

The main application layout is defined in `src/App.jsx`.

Reusable components are organized into:

- `src/components/sections/` – Portfolio sections.
- `src/components/layout/` – Shared layout components.
- `src/components/ui/` – Reusable UI elements.

## 📧 Contact Form Configuration

The contact form uses EmailJS to handle email submissions.

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Configure an email service and template.
3. Create a `.env` file in the project root.
4. Add the following environment variables:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

### Required Email Template Fields

| Field | Description |
|---|---|
| `user_name` | Sender's name |
| `user_email` | Sender's email address |
| `subject` | Message subject |
| `message` | Message content |

Restart the development server after updating environment variables.

**Security Note:** Never commit real credentials or secrets to GitHub. Variables prefixed with `VITE_` are exposed to client-side code and should not be considered private credentials.

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

The project can be deployed to static hosting platforms such as Vercel or Netlify.

## 👨‍💻 Author

**Kartikey Verma**

Full-Stack Developer | Computer Science Student

- GitHub: [@Kartikeyverma26](https://github.com/Kartikeyverma26)
- Portfolio: [Live Website](https://myportfolio-silk-nine-11.vercel.app/)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/kartikey-verma-1121302b6/)

---

⭐ If you find this project useful, consider giving it a star!)
