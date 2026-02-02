# Kefko Travel Website

A modern travel agency website for **Kefko Travel** in Addis Ababa, Ethiopia. Built with Next.js 16 and featuring flights, hotels, tours, car rentals, and visa assistance.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Home** – Hero section, services overview, promotions carousel, and contact banner
- **Services** – Flights, hotels, tours, car rentals, and visa assistance
- **Promotions** – Deals and special offers
- **Booking** – Trip booking form with date picker and validation
- **About** – Company information
- **Contact** – Get in touch

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Components:** shadcn/ui (Radix UI)
- **Forms:** React Hook Form, Zod validation
- **Analytics:** Vercel Analytics

## Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later
- [pnpm](https://pnpm.io/) (recommended) or npm

## Getting Started

### Install dependencies

```bash
pnpm install
```

Or with npm:

```bash
npm install
```

### Run development server

```bash
pnpm dev
```

Or with npm:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
pnpm build
```

### Start production server

```bash
pnpm start
```

## Available Scripts

| Command       | Description                          |
| ------------- | ------------------------------------ |
| `pnpm dev`    | Start development server             |
| `pnpm build`  | Build for production                 |
| `pnpm start`  | Start production server              |
| `pnpm lint`   | Run ESLint                           |

## Project Structure

```
├── app/                 # Next.js App Router pages
│   ├── about/
│   ├── booking/
│   ├── contact/
│   ├── promotions/
│   ├── services/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── booking/         # Booking form components
│   ├── home/            # Home page sections
│   ├── layout/          # Header, footer
│   └── ui/              # shadcn/ui components
├── hooks/
├── lib/
└── public/
```

## License

Private project.
