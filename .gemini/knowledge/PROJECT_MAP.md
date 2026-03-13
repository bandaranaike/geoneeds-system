# Project Map

## Backend (PHP)
- `app/Models/`: 
  - `User.php`: Extended with `role` support (Admin/Client).
  - `Service.php`: Hydrogeological testing categories.
  - `Inquiry.php`: Client inquiry records.
  - `Project.php`: Sri Lanka wide completed surveys.
  - `Report.php`: User-specific data results (Water, Soil, etc.).
- `app/Http/Controllers/`: 
  - `PublicController.php`: Public-facing landing and service pages.
  - `InquiryController.php`: Inquiry submission handling.
- `app/Http/Requests/`: 
  - `InquiryRequest.php`: Validation rules for contact form.
- `database/migrations/`: Structured for correct foreign key ordering.
- `database/seeders/`: 
  - `ServiceSeeder.php`: High-quality professional content seeder.

## Frontend (React/TypeScript)
- `resources/js/pages/`: 
  - `Home.tsx`: Premium immersive landing page with inquiry form.
  - `Service/Show.tsx`: Detailed service exploration pages.
  - `Dashboard.tsx`: Authenticated user dashboard.
- `resources/js/actions/`: 
  - `App/Http/Controllers/InquiryController.ts`: Wayfinder-generated actions.
  - `App/Http/Controllers/PublicController.ts`: Wayfinder-generated actions.
- `resources/css/app.css`: 
  - Custom "Hydro-Mineral & Earth" theme using **OKLCH** palette.

## Key Directories
- `resources/js/components/ui/`: Standard UI components (Shadcn-style).
- `resources/js/layouts/`: Base layout templates.
- `storage/logs/`: Application logs (Permissions fixed for `www-data`).
- `tests/Feature/`: Pest 4 feature tests.
