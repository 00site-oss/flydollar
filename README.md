# FlyDollar

Next.js (App Router) + Tailwind CSS v4 + TypeScript.

## Run

Needs Node.js 20.9 or newer, and internet access for the first install and the Google Font.

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production: `npm run build && npm start`

## Structure

- `app/` - layout, page, theme colors (`globals.css`)
- `components/` - sidebar (Header), balance and account (UserBar), home and section views, navigation, icons
- `lib/data.ts` - all demo text and numbers
- `public/logo.png` - logo

## Note

This is a front-end demo. There is no real login, balance or payment system,
and the log out button does nothing.
