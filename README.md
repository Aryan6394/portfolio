# Aryan Singh — Portfolio

Static portfolio website styled with a dark tactical HUD aesthetic (`JetBrains Mono`, `Chakra Petch`, `Anton`), referencing [Aryan_Singh_Resume.pdf](./assets/Aryan_Singh_Resume.pdf).

## Deploy to `https://aryan6394.github.io/portfolio/`

1. Create a public GitHub repository named **`portfolio`** under `Aryan6394`.
2. Push the contents of this `portfolio/` folder to the `main` branch:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio deploy"
   git branch -M main
   git remote add origin https://github.com/Aryan6394/portfolio.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.

Your site will be live at **`https://aryan6394.github.io/portfolio/`** within a minute or two.

## Structure
- `index.html` — Single-page portfolio (`Hero`, `About`, `Projects`, `Research`, `Skills`, `Credits`, `Contact`)
- `styles.css` — Tactical HUD theme (void black, CRT dot-grid, blueprint guides, cyan/crimson/emerald accents)
- `script.js` — Scroll-spy nav, flanking rail progress indicators, skills filter, contact `mailto:` dispatcher
- `CV / RESUME` buttons open your Google Drive resume link in a new tab
