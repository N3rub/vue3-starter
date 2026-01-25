# vue3-starter

This is a vue3 starter, developed with Vue 3, Vite, and TypeScript. The project is built with a focus on scalability, maintainability, and a high-quality developer experience.

## Project Setup

First, install the dependencies using pnpm:
```sh
pnpm install
```

### Environment Variables
Create a `.env` file in the root of the project by copying the example file:
```sh
cp .env.example .env
```
Then, fill in the necessary environment variables, such as the API endpoint URL.

### Development Server
To start the development server with hot-reload:
```sh
pnpm dev
```

### Build for Production
To type-check, compile, and minify the project for production:
```sh
pnpm build
```

---

## Project Architecture

This project follows a modular, scalable architecture inspired by Clean Architecture and Domain-Driven Design principles, adapted for the frontend.

The `src` directory is organized as follows:

- **`src/modules`**: This is the core of the application's business logic. Each subdirectory represents a **business domain** (e.g., `auth`, `users`, `reports`). This high-level grouping keeps related business logic together.
    - **`features` (inside a module)**: For further scalability, each module can contain a `features` directory. A "feature" is a specific **user-facing use case** (e.g., `edit-profile-form`). This pattern ensures that features are self-contained and easy to maintain or remove.

- **`src/shared`**: Contains all the reusable code that is not specific to any single business domain. This directory is crucial for avoiding code duplication and maintaining consistency.
    - **`components`**: Reusable, generic UI components (e.g., `Button`, `Input`, `Card`).
    - **`composables`**: Reusable Vue Composables (hooks) for stateful logic (e.g., `useFetch`, `useBreakpoints`).
    - **`lib`**: Utility functions, API clients, and other low-level libraries (e.g., `api.ts`, `utils.ts`).
    - **`service`**: Services that encapsulate business logic or API communication (e.g., `authService.ts`).
    - **`store`**: Global state management stores using Pinia.
    - **`layout`**: Application layout components (e.g., `SidebarLayout`, `AuthLayout`).

- **`src/router.ts`**: The main entry point for Vue Router, which aggregates modular routers from each business domain in `src/modules`.

- **`src/pages`**: Contains global, high-level pages like `404.vue`.

---

## Tech Stack & Tooling

- **Framework**: [Vue 3](https://vuejs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) (with [Rolldown](https://rolldown.rs/))
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **UI**: [Tailwind CSS](https://tailwindcss.com/) with a custom component system using `class-variance-authority`.
- **Form Validation**: [VeeValidate](https://vee-validate.logaretm.com/v4/) & [Zod](https://zod.dev/)
- **Testing**:
    - Unit/Component: [Vitest](https://vitest.dev/)
    - E2E: [Playwright](https://playwright.dev/)
- **Linting & Formatting**: ESLint, Prettier, Oxc.

### Running Tests

To run unit tests:
```sh
pnpm test:unit
```

To run end-to-end tests:
```sh
# Install browsers for the first run
npx playwright install

# Build the project first
pnpm build

# Run all e2e tests
pnpm test:e2e
```

### Linting

To lint and format the codebase:
```sh
pnpm lint
```
