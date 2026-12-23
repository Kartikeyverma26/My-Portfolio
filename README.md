# Kartikey Verma · Developer Portfolio

A single-page React portfolio with five projects you can try in the browser. Move a shipment through TradeX, publish a result in EduResult, or check out a library book. Each preview uses sample records, so you can experiment without an account.

[Live website](https://myportfolio-silk-nine-11.vercel.app/) ? [Project gallery](#projects) · [Screenshots](#screenshots) · [Run locally](#run-locally) · [Resume](public/Kartikey_Verma_Resume.pdf)

![Portfolio home with Kartikey Verma's introduction and an illustrated stack connecting React, Spring Boot and MySQL](docs/screenshots/home.png)

## Projects

| Project | Try it | How it runs |
| --- | --- | --- |
| [TradeX](https://github.com/Kartikeyverma26/TradeX) | Search for EX-101, ship the order and mark it delivered. | React preview |
| [EduResult](https://github.com/Kartikeyverma26/EduResult) | Search by student or course and toggle publication status. | React preview |
| Library Management System | Find a title or author, check out a book and return it. | React preview |
| [Notes & Tasks](https://github.com/Kartikeyverma26/Notes-Tasks) | Schedule and edit a task, then reload to see it again. | [Browser app](public/demos/notes) with local storage |
| [Stone Paper Scissors](https://github.com/Kartikeyverma26/Stone-Paper-Scissors) | Play against the computer and track the score. | [Browser game](public/demos/game) |

The three **Try preview** dialogs reset when closed. **Live demo** opens a standalone HTML, CSS and JavaScript app in a new tab. The technology icons on each card describe the original project.

## Screenshots

Select an image to open it at full size.

| About | Technical skills |
| --- | --- |
| [![Profile, background and coding practice](docs/screenshots/about.png)](docs/screenshots/about.png) | [![Six skill groups with technology icons](docs/screenshots/skills.png)](docs/screenshots/skills.png) |
| **Education and resume** | **Contact** |
| [![Degree progress, Java training and resume actions](docs/screenshots/education.png)](docs/screenshots/education.png) | [![Contact links and message form](docs/screenshots/contact.png)](docs/screenshots/contact.png) |

<details>
<summary>All five project cards</summary>

![Project gallery featuring TradeX, EduResult, Library Management System, Notes and Tasks, and Stone Paper Scissors](docs/screenshots/projects.png)

</details>

<details>
<summary>Mobile home and TradeX preview</summary>

<a href="docs/screenshots/mobile-home.png"><img src="docs/screenshots/mobile-home.png" width="260" alt="Mobile navigation and hero layout"></a>
<a href="docs/screenshots/trade-preview.png"><img src="docs/screenshots/trade-preview.png" width="460" alt="TradeX sample order search and shipment actions"></a>

</details>

## Run locally

Use Node.js 22 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio, previews, downloads and browser demos work without EmailJS credentials.

### Configure the contact form

1. Copy [.env.example](.env.example) to `.env.local` in the repository root.
2. Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS account.
3. Configure the email template to use `{{user_name}}`, `{{user_email}}`, `{{subject}}` and `{{message}}`. The subject is optional.
4. Restart Vite after changing local variables. For production, set the same variables before building.

Vite includes `VITE_` values in the browser bundle. Use the EmailJS public key here. Keep private keys and account passwords out of the project.

### Build and preview

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` at the root of a static host. The resume links use an absolute path from the site root. The portfolio requires no separate application server or database.

## How it works

React 18 and React DOM render the page. Vite 6 builds the app. Tailwind CSS 4 and custom CSS handle layout, colors and motion. React Icons supplies the icon set. The hero uses inline SVG and CSS animations, and section reveals use Intersection Observer. Reduced-motion preferences disable the continuous effects.

```mermaid
flowchart LR
    Data[portfolioData.js] --> React[React portfolio]
    React --> Sections[Profile, skills and education]
    React --> Cards[Project cards]
    Cards --> Samples[Sample dialogs in React]
    Cards --> Demos[Standalone browser demos]
    Demos -->|Notes and Tasks| Storage[Browser local storage]
    React --> Form[Contact form]
    Form --> Email[EmailJS]
```

### Contact form behavior

```mermaid
sequenceDiagram
    participant User as Visitor
    participant Form as Contact form
    participant Service as EmailJS
    User->>Form: Submit valid fields
    Form->>Service: Send form using the configured template
    alt Request succeeds
        Service-->>Form: Success
        Form-->>User: Show confirmation and clear fields
    else Request fails
        Service-->>Form: Error
        Form-->>User: Keep the message and offer direct email
    end
```

[Contact.jsx](src/components/sections/Contact.jsx) disables submission while a request is pending and uses Sonner for status messages.

## Updating the portfolio

| Change | Where to edit |
| --- | --- |
| Skills, project metadata, education and social links | [portfolioData.js](src/data/portfolioData.js) |
| Introduction, biography and section copy | [Section components](src/components/sections) |
| Project preview records and actions | [ProjectDemo.jsx](src/components/sections/ProjectDemo.jsx) |
| Profile photo and training certificate | [src/assets](src/assets) |
| Project card images | [public/projects](public/projects) |
| Resume | Replace [the PDF](public/Kartikey_Verma_Resume.pdf) using the same filename, or update both [Navbar](src/components/layout/Navbar.jsx) and [Education](src/components/sections/Education.jsx). |
| Theme and responsive layouts | [src/index.css](src/index.css) |
| README screenshots | [docs/screenshots](docs/screenshots) |

## Author

Kartikey Verma ? [GitHub](https://github.com/Kartikeyverma26) ? [LinkedIn](https://www.linkedin.com/in/kartikey-verma-1121302b6/)

## Project cover credits

- [TradeX on Pexels](https://www.pexels.com/photo/aerial-shot-of-a-container-ship-21050923/)
- [EduResult on Pexels](https://www.pexels.com/photo/friends-throwing-their-graduation-caps-7972743/)
- [Library Management System on Pexels](https://www.pexels.com/photo/books-in-shelves-in-library-2908976/)
- [Notes & Tasks on Pexels](https://www.pexels.com/photo/organized-workspace-with-to-do-checklist-37116245/)
- [Stone Paper Scissors on Pexels](https://www.pexels.com/photo/rocks-in-paper-and-scissor-12091110/)
