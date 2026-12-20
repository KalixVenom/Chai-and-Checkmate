# Chai & Checkmate — Pakistani Chess Club Website

A zero-build, logo-matched static website for **Chai & Checkmate** (`Chai AND Checkmate` on Chess.com), a virtual Pakistani chess community.

## Pages Included
- `index.html` — Club hero, **Monthly Podium (Top 3 across all formats)**, live rankings preview, interactive arenas showcase, recent/upcoming tournaments, and co-founders spotlight.
- `rankings.html` — Full rating-wise leaderboard (`Overall`, `Rapid`, `Blitz`, `Bullet`, `Daily`, `Puzzles`), tier filters, search, player profile cards, and **1-click Live Chess.com API Sync**.
- `tournaments.html` — Daily, Monthly, and Occasional schedule & past results across `Bullet`, `Blitz`, `Rapid`, and `Freestyle (Chess960)`, full standings modals, and the live-calculated **Monthly Podium Race**.
- `puzzles.html` — **28 engine-verified playable chess puzzles** across `Tactics`, `Traps`, `Openings`, `Middlegames`, `Checkmate`, `Endgames`, and `Strategy` with click/drag-and-drop, legal moves, promotions, sound effects, hints, streaks, and coach breakdowns.
- `bot.html` — Dedicated **DIESEL Bot Arena** hosting Chai & Checkmate's custom MOD-built bot (`bot/custom-bot.html`) with three strengths (**2500**, **3000**, **3500**), Restart, Open Full Page, and Fullscreen mode.
- `community.html` — Verified story of Chai & Checkmate, co-founders (**xCr3p** & **Venom**), six pillars, rating-tier structure, and fair-play rules.
- `media-contact.html` — Social/media channels, club highlights, downloadable brand assets (`logo.png`, `logo.jpg`, exact color swatches), and an interactive contact/join message composer.

## How to Customize in 2 Minutes
1. **Mount Your Custom Bot HTML:** Replace `bot/custom-bot.html` with the HTML file built by Chai & Checkmate MODs (or drag-and-drop it on `bot.html` to preview immediately).
2. **Connect Live Chess.com Club Rankings:** Click **Sync / Data** in the top bar (or edit `meta.chessComClubSlug` in `assets/js/data.js`) and enter your Chess.com club slug. Ratings fetch straight from Chess.com's public API.
3. **Update Contact / Social Links / Tournament Results:** Either edit `assets/js/data.js` directly or use **Sync / Data → Club Links → Export JSON**.
4. **Verify Puzzles (optional):** All puzzles in `assets/js/puzzles-data.js` are verified against `assets/js/chess-core.js` with zero illegal moves.

## Local Preview & Hosting
Double-click `index.html` directly — or serve with Python:
```bash
python -m http.server 8000
```
Deploy free in seconds on **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages** (no build command needed).
