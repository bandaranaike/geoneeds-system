# Tech Stack

## Backend (PHP)
- **Framework:** Laravel 12.0
- **PHP Version:** 8.4
- **Database:** MariaDB (Local/Production), SQLite (Testing/Dev fallback)
- **Authentication:** Laravel Fortify (Headless)
- **File Storage:** Local (Private for reports)
- **Reporting:** PDF Generation (Planned: `barryvdh/laravel-dompdf`)
- **Testing:** Pest 4

## Frontend (React/TypeScript)
- **Framework:** React 19.2 (Vite-powered)
- **Communication:** Inertia.js 2.0 (v2 Features: Deferred props, flash data)
- **Styling:** 
  - Tailwind CSS 4.2 (New @theme block and @source directives)
  - OKLCH Color Palette (Advanced perceptually uniform colors)
- **Routing:** Laravel Wayfinder (Type-safe action and named routes)
- **Icons:** Lucide React
- **UI Components:** Shadcn UI (Radix Primitives)
- **Maps:** Leaflet/Mapbox (Planned for project visualization)

## Tooling
- **Formatting:** Laravel Pint (Backend), Prettier (Frontend)
- **Linting:** ESLint 9.0
- **Bundling:** Vite 7.0
- **DevOps:** pnpm 10.x
- **Environment:** Managed Linux Environment (Permissions optimized for `eranda:eranda`)
