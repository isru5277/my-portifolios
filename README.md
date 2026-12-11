# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Contact form setup

The contact form sends messages through [EmailJS](https://www.emailjs.com/).

1. Create an EmailJS service connected to your inbox.
2. Create an email template addressed to `israelyihun2@gmail.com`. Use `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, and `{{message}}` as template variables.
3. Copy `.env.example` to `.env.local` and set the service ID, template ID, and public key from your EmailJS account.
4. Restart the Vite development server after changing environment variables. Set the same variables in your deployment environment before publishing.

The public key is intended for browser use. Keep private credentials out of the frontend; configure the recipient in the EmailJS template and enable EmailJS protections such as domain restrictions and CAPTCHA/rate limiting where available.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
