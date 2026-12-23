# Eco Food web

Next.js version of the Eco Food Android app. It uses the same Firebase project and the same collections
(`users`, `items`, `user_items/{uid}/items`, `orders`), so both apps share their data.

## Run

```
npm install
copy .env.example .env.local
npm run dev
```

Put the `current_key` from `app/google-services.json` in `NEXT_PUBLIC_FIREBASE_API_KEY`.

## Demo mode

Set `NEXT_PUBLIC_DEMO_MODE=1` in `.env.local` to run without Firebase. Everything is saved in the browser's
localStorage. Sign up with any email, or use the admin account `admin@gmail.com` / `demo1234`, which exists only
in demo mode.

## Where things are

- `src/lib/firebase-api.ts`: every Firebase call. `src/lib/demo-api.ts` is the demo version of the same interface.
- `src/app/(user)`: pages for customers. `src/app/admin`: pages for `admin@gmail.com`.
- Addresses, reviews, the default payment method and the cart are saved in the browser, not in Firebase.
