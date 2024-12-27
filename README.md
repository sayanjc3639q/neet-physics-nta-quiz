# NEET Physics CBT — NTA Practice Portal

An intermediate NEET Physics practice quiz web application with a **tactile 3D NTA CBT–style interface**, **Practice Sets**, a **Live Exam** toggle controlled by Sir, and **Firebase Realtime Database** BaaS support (with automatic `localStorage` fallback).

## Features
- **Firebase BaaS + Env Credentials:** Place Firebase credentials in `.env.example` / `js/env.js` (`window.__ENV__`). Uses Firebase Realtime Database (`users/`, `practiceSets/`, `questions/`, `liveSetId`, `submissions/`) or falls back to `localStorage` demo mode (`student1 / neet2024`, `sir / physics123`).
- **Practice Sets & Live Exam:** Students can attempt any Practice Set or join the **LIVE EXAM** banner activated by Sir during exam time.
- **Tactile Fake-3D NTA UI & Icons:** Extruded 3D cards, pressable bevel buttons, inline SVG icons, `+4 / -1` marking, countdown timer, and color-coded Question Palette.
- **Teacher (Sir) Dashboard:** Create practice sets, toggle **Make Live / Stop Live**, add/delete questions per set, create student ID/password logins, and review student submissions.

## Deployment
Configured for static hosting via `netlify.toml` and `.nojekyll` (GitHub Pages).
