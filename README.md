# Convirs Clone

Responsive Next.js 14 marketing-site clone based on the supplied Convirs homepage and mobile menu references.

## Run locally

```bash
npm install
npm run dev
```

## Customization

- Design tokens: `tailwind.config.ts`
- Reusable page copy, navigation, contact details and cards: `lib/constants.ts`
- Sections: `components/sections/`
- Set `NEXT_PUBLIC_BOOKING_URL` in `.env.local` to attach CTAs to a booking tool.

The booking URL is intentionally a clearly marked placeholder until a live booking provider is supplied.
