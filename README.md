# Jeff Lupinski portfolio

The source code for [jefflupinski.com](https://jefflupinski.com).

## Local development

Use Node.js 20.19+, 22.13+, or 24+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

Run `npm run build` to build the site and `npm start` to serve it. The home page and custom 404 are prerendered. The Next.js server serves the build and optimizes project images on demand.
