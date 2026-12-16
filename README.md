# Thinking.in — React website starter

A responsive React + Vite company website and future application landing page.

## Run locally
1. Install Node.js 20+.
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

## Build
Run `npm run build`. The production website is generated in `dist/`.

## Deploy free with Cloudflare Pages
1. Push this project to a GitHub repository.
2. Sign in to Cloudflare and open Workers & Pages.
3. Create a Pages project and connect the GitHub repository.
4. Framework preset: Vite
5. Build command: `npm run build`
6. Build output directory: `dist`
7. Deploy.

## Connect thinking.in
In your Pages project, open Custom domains > Set up a custom domain and enter `thinking.in` (also add `www.thinking.in` if desired). Follow Cloudflare's instructions to add the domain and update the nameservers at Hostinger if Cloudflare asks you to. DNS changes can take time to propagate.

## Important before launch
- Replace `hello@thinking.in` with the email address you actually use, if different.
- The contact form opens the visitor's email app; it does not store or send messages itself.
- Replace placeholder company/product copy with your final legal company name, address and product details.
- This is the public marketing site. Add authentication and a separate protected app route/backend when you are ready. Do not put secrets or API keys in frontend code.
