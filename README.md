# Wildlife Photo Coach

Tutorials, checklists and an AI photo checker (Gemini 3.5 Flash via OpenRouter) for the STU1023 wildlife photography assignments, written for the realme 16 Pro+ 5G.

```
public/        the web app (index.html, style.css, app.js, illustrations.js)
api/chat.js    serverless function: adds the secret key and calls OpenRouter
server.js      local dev server (no dependencies)
.env           YOUR SECRETS, local only, never committed (listed in .gitignore)
.env.example   template to copy
vercel.json    deploy settings
```

The OpenRouter key is only ever read from the `OPENROUTER_API_KEY` environment variable by `api/chat.js`. It is not in any file in `public/`, so it is not sent to visitors.

## Run locally

1. Put your key in `.env` (copy `.env.example` if it does not exist):
   ```
   OPENROUTER_API_KEY=sk-or-v1-...
   OPENROUTER_MODEL=google/gemini-3.5-flash
   ACCESS_CODE=
   ```
2. Start it (needs Node 18 or newer):
   ```
   npm run dev
   ```
3. Open http://localhost:3000 (do not open `index.html` by double-clicking: the AI check needs the server).

## Push to GitHub

```
git init
git add .
git status        # check that .env is NOT listed
git commit -m "Wildlife Photo Coach"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

If `.env` ever appears in `git status`, stop and do not commit. If a key is ever pushed by mistake, delete it on openrouter.ai/keys and create a new one.

## Deploy on Vercel (free)

1. vercel.com ▸ **Add New ▸ Project** ▸ import the GitHub repo. Leave the framework as **Other**.
2. **Settings ▸ Environment Variables**, add:
   - `OPENROUTER_API_KEY` = your key
   - `OPENROUTER_MODEL` = `google/gemini-3.5-flash`
   - `ACCESS_CODE` = a short password of your choice (recommended)
3. Deploy. Open the URL on your phone or PC.

Notes:
- **Set `ACCESS_CODE`.** Without it, anyone who finds the URL can spend your OpenRouter credits. Visitors enter the code once in the app's ⚙ Settings.
- Vercel limits a request to about 4.5 MB. The app shrinks photos before sending (about 0.5 MB each), so 3 photos fit.
- Photos you check are sent to OpenRouter. Original files are never changed or stored by this app.
- Netlify or Cloudflare would work too, but `api/chat.js` would need small changes to their function format.
