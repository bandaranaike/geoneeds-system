# Coding Conventions

## PHP / Backend
- **Strict Typing:** Always use explicit return type declarations and parameter types.
- **Form Requests:** Use Form Request classes (`php artisan make:request`) for validation.
- **Eloquent:** Prefer Eloquent relationships over raw queries.
- **Constructor Property Promotion:** Use PHP 8+ constructor property promotion.
- **Formatting:** Run `vendor/bin/pint` before finalizing changes.
- **Testing:** Every feature or bug fix must have a corresponding Pest test.
- **Enums:** Use TitleCase for Enum keys.
- **Artisan:** Use `php artisan make:*` for consistency.

## React / Frontend
- **Functional Components:** Use React functional components with TypeScript.
- **Inertia:** Use `usePage`, `useForm`, and `router` from `@inertiajs/react`.
- **Styling:** Use Tailwind CSS 4 utility classes (CVA for complex components).
- **Routing:** Use Wayfinder functions for type-safe routes/actions (e.g., `import Login from '@/actions/...'; Login();`).
- **Icons:** Prefer Lucide React.
- **Naming:** PascalCase for components, camelCase for props and variables.
- **Types:** Define interfaces/types for props and common data structures.

## General
- **File Names:** Kebab-case for folders and non-class files, PascalCase for classes and components.
- **Secrets:** Never log, print, or commit sensitive credentials.
- **Clean Code:** Prioritize readability and long-term maintainability.
