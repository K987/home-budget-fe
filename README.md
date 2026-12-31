# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## App language

The app uses the first supported language from the provider override (used by
Storybook), the `?lang=` URL parameter, the saved picker selection, or the browser
language. Regional tags such as `hu-HU` use the Hungarian catalog (`hu`), and
English is the fallback. Only the language picker saves a preference.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Translations

After changing a translatable message, run `npm run extract` and update the
translations in `src/locales/*/messages.po`. Run `npm run i18n:check` to check for
catalog drift and missing translations without rewriting files; CI runs the same
check. Commit the PO catalogs only. Vite compiles them on import.
