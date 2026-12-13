# Mohamad Alshiekh — Professional Portfolio

A responsive, static HTML/CSS/JavaScript portfolio using the **Midnight Security** design system. It presents Blue Team and SOC as the primary developing career direction, with application security, software quality, and mobile engineering as supporting areas.

## What's included

```text
portfolio-professional/
├── index.html
├── styles.css
├── main.js
├── README.md
├── scripts/
│   └── fetch-assets.sh
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── projects/
    │   ├── 101-toys-icon.svg
    │   ├── 101-toys-screen.svg
    │   ├── sakba-icon.svg
    │   ├── sakba-screen.svg
    │   ├── cryomain-icon.svg
    │   └── cryomain-screen.svg
    ├── certificates/
    │   └── tryhackme-pre-security-original.png
    ├── documents/
    │   ├── hcia-attendance-cover.svg
    │   ├── layer-experience-cover.svg
    │   ├── layer-recommendation-cover.svg
    │   └── layer-appreciation-cover.svg
    └── downloads/                  # Filled by the asset sync script
```

## 1. Run the website

No npm dependencies or build step are required.

```bash
cd portfolio-professional
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## 2. Add the original app screenshots and document scans

The ZIP includes original portfolio artwork and a genuine TryHackMe Pre Security certificate image supplied in this conversation. It also includes clearly labelled SVG fallback artwork so the site renders offline before the remaining image binaries are fetched.

To pull the exact original project icons, app screenshots, HCIA attendance scan, and Layer Technologies documents from the public source repository, run:

```bash
chmod +x scripts/fetch-assets.sh
./scripts/fetch-assets.sh
```

The script downloads unmodified binaries into `assets/downloads/`. The site detects those local files and automatically replaces the SVG fallback artwork with the original screenshots and document scans. This keeps the ZIP usable immediately while allowing the authentic source images to be added with one command.

The script deliberately does **not** download the edited Cyber Security 101 certificate image.

## Credentials are classified accurately

- **TryHackMe Pre Security** — completed learning path; the original supplied image is included unchanged, and the View PDF action opens the official certificate PDF.
- **HCIA / Syrian Computer Society** — 51-hour training attendance record. This is labelled as attendance/training, not as a professional certification.
- **Layer Technologies experience document** — employment evidence.
- **Layer Technologies recommendation letter** — professional reference.
- **Layer Technologies appreciation document** — recognition.

The Cyber Security 101 image previously edited to change the course title/date is not presented as an official credential. A certificate should remain exactly as issued by its provider. The site also does not claim CompTIA Security+ certification because a verifiable certificate was not available in the supplied files.

## Asset integrity and privacy

The portfolio styles and frames documents for presentation; it does not rewrite certificate text, issuer names, completion dates, serial numbers, signatures, or stamps. Before publishing employment letters or attendance documents publicly, check that you are comfortable exposing contact details, signatures, stamps, and document identifiers.

## Design and functionality

- Deep navy / charcoal foundation with restrained lime and cyan accents.
- Space Grotesk, Inter, and DM Mono typography with system fallbacks.
- Responsive desktop and mobile layouts.
- Dark/light theme toggle with preference persistence.
- Accessible navigation, keyboard focus states, skip link, and reduced-motion support.
- Project filters, section reveal animations, active navigation, scroll progress, and copy-email action.
- Project narratives distinguish documented individual contribution from overall product functionality.
- Certificate and professional document gallery with accurate document classifications.

## Publish to the existing GitHub repository

1. Back up your current `index.html`, `styles.css`, and `main.js`.
2. Copy this entire folder's contents into your repository root.
3. Keep the full `assets/` directory and `scripts/` directory.
4. Run the asset sync command above if you want all original screenshots and scans stored locally.
5. Test the site using the local server before publishing.

```bash
git add index.html styles.css main.js README.md assets scripts
git commit -m "Refactor portfolio and organize original project assets"
git push origin main
```

## Before publishing

- Confirm the public email address and every external project/store link.
- Confirm project descriptions and work dates match your actual responsibilities and documents.
- Add a current CV only after placing the approved PDF in the repository.
- Do not publish private client data, internal screenshots, or confidential project details.
