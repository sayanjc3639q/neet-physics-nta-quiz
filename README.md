# NEET Physics CBT — NTA Practice Portal

An intermediate NEET Physics practice quiz web application with an **NTA CBT–style interface**, teacher question/student management, and **Firebase Realtime Database** BaaS support (with automatic `localStorage` fallback).

## Features
- **Simple Firebase BaaS ID/Password Login:** Matches user ID & password directly against `users/` in Firebase Realtime Database (or demo `localStorage` users: `student1 / neet2024`, `sir / physics123`)
- **NTA CBT Exam UI:**
  - Physics MCQs with `+4 / -1` NEET marking scheme and countdown timer
  - Color-coded Question Palette (`Answered`, `Not Answered`, `Not Visited`, `Marked for Review`, `Answered & Marked`)
  - `Save & Next`, `Save & Mark for Review`, `Clear Response`, `Mark for Review & Next`, and `Previous`
- **Teacher (Sir) Dashboard:** Add/delete Physics questions, create student ID/password logins, and view submitted student scores
- **Scorecard & Review:** Detailed per-question answer key and formula explanations

## Firebase Setup
Update `js/firebase-config.js` with your Firebase Realtime Database credentials (`apiKey`, `authDomain`, `databaseURL`, `projectId`). If left as placeholders, the app runs seamlessly in local demo mode.

## Deployment
Configured for static hosting via `netlify.toml` and `.nojekyll` (GitHub Pages).
