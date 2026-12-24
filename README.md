# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Portfolio configuration

The supplied GitHub and LinkedIn profiles are configured as public defaults.
Optional contact details can be set in `.env.local` using `.env.example`.

The contact form posts to the Vercel serverless function at `/api/contact`.
For deployment, set `GMAIL_USER` to the destination Gmail address and
`GMAIL_APP_PASSWORD` to a Gmail App Password in the Vercel project's server-side
Environment Variables. Never use a regular Gmail password or a `VITE_` variable
for this secret. Do not commit credentials or paste them into chat. The function
uses Nodemailer and only returns success after Gmail accepts the message; the
visitor's address is used as `Reply-To`.

The plain Vite development server does not run Vercel functions. Use
`vercel dev` for local end-to-end form testing after configuring local
server-side environment variables.

Project deployment URLs and screenshot paths are listed in
`src/homepages/Projects.jsx`; real homepage screenshots live in
`public/images/projects/`. Quran, education and dashboard deployments currently
require Vercel sign-in, so their screenshots are marked unavailable rather than
showing a Vercel login page as a project preview.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
