# Physicstos — University Physics

A complete digital university-physics textbook: 44 chapters, 259 topics, voice video lessons, practice questions and step-by-step numericals.

## Put it online with GitHub Pages (free)

Hosting it at its own web address lets people install it on a phone and read it fully offline.

1. Install **GitHub Desktop** (desktop.github.com) and sign in.
2. File → New repository. Name it `physicstos`, then create it.
3. Repository → Show in Explorer/Finder. Copy everything from this folder into it.
4. In GitHub Desktop, write a summary such as "Add Physicstos", press **Commit to main**, then **Publish repository** (untick "Keep this code private" if your plan needs a public repo for Pages).
5. On github.com open the repository → **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
6. After a minute or two the site is live at `https://<your-username>.github.io/physicstos/`.

(The browser upload page on github.com takes at most 100 files at a time, which is why GitHub Desktop is easier here.)

## Install on a phone

- **Android (Chrome):** open the site → menu (⋮) → **Install app** / **Add to Home screen**.
- **iPhone/iPad (Safari):** open the site → Share → **Add to Home Screen**.
- **Computer (Chrome/Edge):** the install icon in the address bar.

## Read offline

Open the **App** button (download arrow, top right) → **Save the whole book for offline**. Pages, figures and questions save at once; the voice lessons add about 109 MB.

## Run it on your own computer

In this folder run `python3 -m http.server 8000`, then open http://localhost:8000.

## Updating

If you change any file, open `sw.js` and bump `VER` (for example `pt-v1` → `pt-v2`) so installed copies pick up the change.
