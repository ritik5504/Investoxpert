# InvestoXpert – Real Estate Homepage

A responsive real estate website prototype developed as part of the **InvestoXpert Frontend Development Technical Assignment**.

The project recreates the InvestoXpert homepage based on the provided Figma design, focusing on visual accuracy, responsive layouts, reusable components, and Next.js App Router architecture.

## 🔗 Project Links

- **Live Demo:** [Add your deployed website URL]
- **GitHub Repository:** [Add your GitHub repository URL]
- **Figma Design Reference:** [InvestoXpert Homepage Design](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1)

## 🚀 Features

- Responsive homepage for desktop, tablet, and mobile devices.
- Real estate landing page with multiple content sections.
- Property search interface with Buy, Rent, Commercial, and AI options.
- Featured property cards with category filters.
- City-wise real estate market sections.
- Market insights and recognition sections.
- Consultation and contact sections.
- Office locations and company statistics.
- Testimonial and event gallery sections.
- Reusable React components.
- Local image assets for optimized and consistent presentation.
- Property search results with query-based filtering.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and App Router |
| React | Component-based UI development |
| TypeScript | Type safety and maintainable code |
| JavaScript | Interactive functionality |
| Tailwind CSS / CSS | Styling and responsive layouts |
| Next.js Image | Image optimization |
| Google Fonts (Poppins) | Typography |

## 📁 Project Structure

```text
investoxpert/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── properties/
│       └── page.tsx
│
├── components/
│   ├── BrandLogo.tsx
│   ├── FeaturedProjects.tsx
│   ├── Scroller.tsx
│   ├── SearchPanel.tsx
│   ├── SectionIcon.tsx
│   └── ui.tsx
│
├── lib/
│   └── data.ts
│
├── public/
│   └── img/
│       ├── investoxpert-logo.svg
│       └── [Homepage image assets]
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20.9 or later
- npm

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd investoxpert
```

3. Install dependencies:

```bash
npm ci
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser:

```text
http://localhost:3000
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run typecheck` | Checks TypeScript types |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |

## 🧩 Implementation Approach

### 1. Component-Based Architecture

The homepage is divided into reusable React components to maintain clean code, readability, and easier maintenance.

Major components include:

- `BrandLogo` – Shared brand identity.
- `SearchPanel` – Property search interface.
- `FeaturedProjects` – Featured property cards and filtering.
- `Scroller` – Horizontal event gallery.
- `SectionIcon` – Reusable SVG icons.
- `ui` – Shared image and section-heading components.

### 2. Next.js App Router

The project uses the Next.js App Router for file-system-based routing.

- `app/page.tsx` – Main homepage.
- `app/layout.tsx` – Root layout, fonts, metadata, and shared structure.
- `app/properties/page.tsx` – Property search results page.

### 3. Rendering Strategy: SSR, SSG and ISR

The homepage uses Next.js static prerendering with Incremental Static Regeneration (ISR).

The following configuration is used:

```tsx
export const revalidate = 3600;
```

This allows the homepage to be regenerated periodically rather than rendering the complete page on every request.

The project also uses Server Components by default wherever possible, while interactive features such as search controls, project filters, and the event gallery use Client Components.

**Understanding of SSR:**

Server-Side Rendering (SSR) generates HTML on the server for each incoming request. With Next.js App Router, dynamic routes can use request-time rendering when needed.

SSR can improve initial page delivery and SEO because users and search engines receive rendered HTML instead of relying entirely on client-side JavaScript.

### 4. Property Search Functionality

The property search interface submits search parameters through URL query strings.

Example:

```text
/properties?mode=Buy&type=Residential&q=gurgaon
```

The properties route reads these parameters on the server and filters the available sample property data.

Currently, the search functionality uses local sample data rather than a live property inventory API.

### 5. Responsive Design

The homepage uses responsive CSS layouts and breakpoints to support different screen sizes.

The main responsive breakpoints are:

- Desktop: Above 900px
- Tablet: 700px–900px
- Mobile: Below 700px

The layouts, grids, navigation, search interface, and content sections adapt to smaller screens.

## 🖥️ Available Routes

| Route | Description |
|---|---|
| `/` | InvestoXpert homepage |
| `/properties` | Property search results |

## ⚠️ Current Limitations

This project is a frontend prototype created for demonstration purposes.

- Property listings use static sample data.
- Rental and commercial property inventory is not connected.
- AI-powered property search is not integrated with an AI backend.
- No authentication or user account system is implemented.
- No live database or property management API is connected.
- Some navigation and project detail links use placeholder destinations.
- Business information, testimonials, and property details are demonstration content and require verification.

## 🔮 Future Improvements

- Integrate a real estate inventory API.
- Implement individual property detail pages.
- Add backend-powered property search and filtering.
- Integrate AI-powered property recommendations.
- Add authentication and user accounts.
- Connect contact forms to a backend service.
- Add automated testing and accessibility improvements.

## 👨‍💻 Developer

**Ritik Raj**

Full Stack Developer | Next.js | React | TypeScript | Node.js

- GitHub: https://github.com/ritik5504
- LinkedIn: https://www.linkedin.com/in/ritik5504/

---

**Developed as part of the InvestoXpert Frontend Development Technical Assignment.**