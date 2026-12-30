# Repository instructions

## Project context and learning goals

* This is a household-budgeting application. Users can manage the expenses, incomes and savings of a single household. 
* The project serves as a learning project for React and its surrounding ecosystem. 
  The maintainer is a software developer and architect with 10+ years od experience in Java and backend technologies, but is new to React and SPA applications.
  Though he is familiar with several concepts.
* The maintainer uses the following resources as a syllabus for learning: [Bulletproof React](https://github.com/alan2207/bulletproof-react/) and [React Handbook](https://reacthandbook.dev).
  These are not templates to follow blindly, but rather a source of ideas and concepts to explore and learn from.
* Optimize assistance for learning: explain relevant React and ecosystem concepts, the reasoning behind debugging conclusions, and the tradeoffs of suggested approaches.
  Do not make non-trivial changes without explaining what they teach and why they fit this codebase.
* Clearly distinguish improvements that are useful as learning exercises from changes the application currently needs. 
  Prefer incremental complexity that matches the application's current stage over prematurely introducing higher-level patterns.
* When several valid approaches exist, describe the meaningful tradeoffs and recommend one.
* Preserve opportunities for the developer to implement or reason through a solution when that better serves the learning goal.

## Tooling

* Tooling version is pinned in the repository. Use the versions specified in `.node-version` and `package-lock.json` to avoid unexpected breakages.
* Node `24.19.2` (see [node-version](../.node-version)), React `19.2`, Typescript `6.0.3` (see [ts config](../tsconfig.json)).
* Build tooling: Vite `8.3.4` (see [vite config](../vite.config.ts)).
* Testing: Vitest `5.0.3` (see [vitest config](../viteest.config.ts)).
  Tests are Vitest browser tests executed in headless Chromium through Playwright. 
* Linting and formatting: ESLint `10.12.0` (see [ESLint config](../eslint.config.ts).
* I18n: Lingui `6.13.0` (see [Lingui config](../lingui.config.ts)). The shared [Vite config](../vite.config.ts) enables Lingui's native macro transform for the app, Vitest, and Storybook.
* Component library: Mantine `9.7.1`.
* UI workflow: Storybook `10.2.8`.

## Commands

* Install dependencies with `npm ci`.
* Start the Vite development server with `npm run dev`; build the production bundle with `npm run build`.
* Run ESLint with `npm run lint -- --fix`. 
* For tests use `npm test` for watch mode, `npm test -- --run` for one full
  run, and `npm run coverage` for coverage. 
  Run one file with `npm test -- --run src/components/layouts/shell-header.test.tsx`, or one test
  by adding `--testNamePattern "renders logo"`.
* Run Storybook with `npm run storybook` and build it with `npm run build-storybook`.
* After changing translatable messages, run `npm run extract`, update the `src/locales/.../messages.po` translations, and run `npm run i18n:check` before committing the PO catalogs. CI runs the same non-mutating check for synchronization and missing translations.
  Vite compiles the imported PO catalogs automatically; do not generate or commit TypeScript catalogs.

## Structure

* `src/main.tsx` mounts `App`; `src/app.tsx` wraps the main application in the shared `AppProvider` and renders the router.
* `src/providers/provider.tsx` application provider that wraps the entire application with different global providers.
* Routes are maintained in `src/app/routes/app/routes.tsx`, configuration metadata in `src/config/paths.ts`, and the route tree is rendered in `src/router.tsx`.
  The root route renders `AppRoot`, which wraps child root in `ShellLayout`; the shell provides the shared header, navigation, and `<Outlet>` content area.
* `src/theme.ts` defines the shared Mantine theme, including custom container sizes and component defaults. 
  Application rendering, tests, and Storybook all consume this theme rather than creating local providers.
* Localization is dynamically loaded by `src/utils/i18n.ts`. Supported locale metadata lives in `locales`, while Lingui's catalog configuration lives in `lingui.config.ts`.
* Test set up and shared helpers are in `src/test-utils/setup.ts`. 
  The file exports a custom `render` helper that wraps components in the shared providers and theme, as well as the Vitest browser APIs and shared mock spies.

### Folder structure

For easy scalability and maintenance, organize most of the code within the features folder. 
Each feature folder should contain code specific to that feature, keeping things neatly separated. This approach helps prevent mixing feature-related code with shared components.
You don't need all of these folders for every feature. Only include the ones that are necessary for the feature.

```
src
|
+-- app               # application layer containing:
|   |                 # this folder might differ based on the meta framework used
|   +-- routes        # application routes / can also be pages
|   +-- app.tsx       # main application component
|   +-- provider.tsx  # application provider that wraps the entire application with different global providers - this might also differ based on meta framework used
|   +-- router.tsx    # application router configuration
+-- assets            # assets folder can contain all the static files such as images, fonts, etc.
|
+-- components        # shared components used across the entire application
|
+-- config            # global configurations, exported env variables etc.
|
+-- features          # feature based modules
|
+-- hooks             # shared hooks used across the entire application
|
+-- lib               # reusable libraries preconfigured for the application
|
+-- stores            # global state stores
|
+-- testing           # test utilities and mocks
|
+-- types             # shared types used across the application
|
+-- utils             # shared utility functions


src/features/awesome-feature
|
+-- api         # exported API request declarations and api hooks related to a specific feature
|
+-- assets      # assets folder can contain all the static files for a specific feature
|
+-- components  # components scoped to a specific feature
|
+-- hooks       # hooks scoped to a specific feature
|
+-- stores      # state stores for a specific feature
|
+-- types       # typescript types used within the feature
|
+-- utils       # utility functions for a specific feature
```

## Repository conventions

* Use the `@/` path alias for `src` imports and `@test-utils/` for shared test helpers. 
* TypeScript is strict and uses bundler module resolution; preserve
  type-only imports where applicable.
* TypeScript/TSX filenames and folders under `src` must be kebab-case. 
* ESLint also enforces ordered import groups, alphabetization within groups, and no import cycles.
* Mark user-visible text for Lingui extraction. ESLint warns about unlocalized strings in app sources, excluding stories, tests, and generated files.
* Component tests are colocated as `*.test.tsx` and run in an actual browser, not jsdom. 
  Import `render`, Vitest/browser APIs, and shared mock spies from `@test-utils/setup.ts`.
  The custom render helper supplies the shared Mantine theme and `env="test"`.
* Router-dependent component tests use React Router's `createRoutesStub`.
* Prefer browser locators and async assertions such as `await expect.element(locator)`; interactions use the exported `userEvent`. 
* Storybook stories are discovered beside source files as `*.stories.*` or MDX. 
* Global locale/theme behavior belongs in `.storybook/preview.tsx`, where the same `AppProvider` is already installed.
