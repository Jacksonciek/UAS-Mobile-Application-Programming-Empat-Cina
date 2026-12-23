# Eco Food web

Next.js demo of the Eco Food Android app, shown inside an iPhone 17 Pro Max frame. On a real phone it fills the screen.
There is no server and no Firebase: accounts, items and orders are saved in the browser's localStorage.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000. Sign up with any email, or use the demo admin `admin@gmail.com` / `demo1234`.

To start again from the sample data, clear the site data in the browser.

## Where things are

- `src/lib/api.ts`: sample data and everything that reads or saves data.
- `src/app/(user)`: pages for customers. `src/app/admin`: pages for the admin.
