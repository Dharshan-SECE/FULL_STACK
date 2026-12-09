# Student Management System

## Deploy the backend to Render

Create a Node.js Web Service from this repository and set its root directory to
`SMS/backend`. Use `npm ci` as the build command and `npm start` as the start
command. Set the health check path to `/health`.

Configure these environment variables in Render (do not upload a `.env` file):

- `NODE_ENV=production`
- `MONGO_URL` — MongoDB connection string
- `JWT_SECRET` — a long, randomly generated secret
- `CLIENT_URL` — the Vercel site origin; multiple origins can be comma-separated
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `GEMINI_API_KEY`

Render provides `PORT`. The service binds to `0.0.0.0` and uses the configured
port.

## Deploy the frontend to Vercel

Set the project root directory to `SMS/Frontend`. Use `npm run build` as the
build command and `dist` as the output directory. Set `VITE_API_URL` to the
Render service's origin, without a trailing slash or API path. The included
`vercel.json` sends frontend routes to the SPA entry point.

The backend's `CLIENT_URL` must include the deployed frontend origin so API and
Socket.IO requests are accepted. For local development, the Vite server proxies
`/api` and `/socket.io` to port 5000; override this with
`VITE_API_PROXY_TARGET` if needed.

## Validate locally

Run `npm ci`, `npm run lint`, and `npm run build` from `SMS/Frontend`. Run
`npm ci`, `npm test`, and `npm start` from `SMS/backend`. Backend tests use
`MONGO_TEST_URL` when provided; it must point to a disposable database whose
name ends in `_test`. Otherwise, tests use the local `sms_test` database.
