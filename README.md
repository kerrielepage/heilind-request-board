# Heilind Request Board — Netlify version

This version stores your requests and notes in Netlify Blobs (a real cloud data
store), not in browser storage. Any device that opens your Netlify URL sees the
same live data — no more browser-wipe or duplicate-file data loss.

## Deploy it via GitHub (no software installs needed)

This project does NOT include node_modules — Netlify's build servers install
everything automatically from package.json when it builds. You only need a
web browser for every step below.

1. Create a free account at github.com if you don't already have one.
2. Create a new repository (the "+" icon top-right → "New repository"). Give
   it a name like `heilind-request-board`. Leave it Public or Private, either
   works.
3. On the new repo's page, click "uploading an existing file" (or "Add file"
   → "Upload files"). Drag in every file and folder from this project
   (netlify.toml, package.json, README.md, the `netlify` folder, and the
   `public` folder). Commit the upload.
4. Go to app.netlify.com and log in. Click "Add new site" → "Import an
   existing project" → choose GitHub → authorize if asked → select your new
   repository.
5. Netlify will read netlify.toml automatically and show the correct build
   settings already filled in. Click Deploy.
6. Wait for the build to finish (a minute or two). You'll get a live URL like
   `https://your-site-name.netlify.app`.

## Strongly recommended: set an access code

Anyone with your URL can currently open the board. Since this holds real
work-request data, set a passcode:

1. In the Netlify dashboard, go to your site → **Site configuration** →
   **Environment variables**.
2. Add a variable named `RB_PASSCODE` with a value you choose (e.g. a short
   phrase only you know).
3. Go to the **Deploys** tab and click **Trigger deploy** → **Deploy site**
   so the function picks up the new variable.
4. Next time you open the board (on any device), it'll ask for that code once
   and remember it on that device afterward.

## Updating the board later

If you ever want me to add features, I'll hand you updated files — just
re-upload the changed files to your GitHub repo (same "Add file → Upload
files" flow, GitHub will ask if you want to replace them) and Netlify will
automatically redeploy. Your data lives in Netlify Blobs separately from the
code, so redeploying never touches your existing requests/notes.

## Backups

Even with a real backend, it's good practice to click **Export backup**
occasionally and keep that JSON file somewhere safe (email, OneDrive) —
belt-and-suspenders in case anything ever goes wrong with the Netlify site
itself.
