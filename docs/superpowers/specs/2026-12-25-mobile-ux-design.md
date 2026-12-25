# Maya Translator — Mobile UX Improvement Design

**Date:** 2026-12-25
**Goal:** Fix PWA installability on Android and improve mobile navigation UX.

---

## Problem

After migrating to Netlify, the Android PWA has two issues:
1. Chrome shows "This app cannot be installed" — blocked by invalid manifest screenshot and missing `id` field
2. The mobile bottom tab bar crams 11 items into 56px height with 9px labels — unusable on small screens

---

## Solution Overview

1. **5-tab + More drawer navigation** — replace the 11-item tab bar with 5 permanent tabs and a bottom sheet drawer for the rest
2. **PWA manifest fix** — add `id` field and replace icon-as-screenshot with a proper portrait screenshot
3. **Visual polish** — slightly larger tab bar, icons, and labels for better thumb usability

**Desktop is unchanged.** All changes are mobile-only (`md:hidden`).

---

## Navigation Design

### Permanent tab bar (always visible, bottom of screen)

| Position | Label | Icon | Route |
|---|---|---|---|
| 1 | Home | 🏠 | `/` |
| 2 | Syllabary | 𐊀 | `/syllabary` |
| 3 | Dictionary | 📖 | `/dictionary` |
| 4 | Translate | ✏️ | `/transliterator` |
| 5 | More | ☰ | (opens drawer) |

Active tab highlighted in `maya-gold`. Inactive tabs in `maya-muted`.

### More drawer (bottom sheet)

Triggered by tapping the More tab. Contains:
- 2-column grid of remaining 7 pages: Calendar, Math, Name, Inscriptions, Sites, Quiz, Birthday
- Language toggle (ES/EN) at the bottom
- Semi-transparent dark overlay backdrop behind the sheet
- Closes on: tap outside, swipe down, or navigating to a page

The drawer uses `useState` for open/close — no external library needed.

If the current page is one of the drawer items (e.g. user is on `/calendar`), the More tab icon shows in `maya-gold` to indicate the active section is inside the drawer.

---

## PWA Manifest Fix

**File:** `public/manifest.json`

Changes:
1. Add `"id": "/"` — required by Chrome for reliable PWA identity across deployments
2. Replace the screenshots entry:
   - Current: points to `/icons/icon-512.png` (512×512 square — not a valid screenshot)
   - New: points to `/icons/screenshot-mobile.png` (390×844 portrait — matches Android phone)

**File:** `public/icons/screenshot-mobile.png`

A generated 390×844 PNG showing the app's home screen. Created using an HTML canvas or Node.js script at build time — no external tools needed. Content: dark background (`#0f0f1e`), "MAYA GLYPHS" title in gold, subtitle text, 3 feature cards outlined. This is a static file committed to the repo.

---

## Visual Polish (mobile only)

All changes in `src/components/Sidebar.jsx`, mobile nav section only:

| Element | Before | After |
|---|---|---|
| Tab bar height | `h-14` (56px) | `h-16` (64px) |
| Icon size | `text-lg` | `text-xl` |
| Label size | `text-[9px]` | `text-[10px]` |
| Main content bottom padding | `pb-14` or none | `pb-16` (matches new bar height) |

---

## Files Changed

| File | Change |
|---|---|
| `src/components/Sidebar.jsx` | Replace mobile nav with 5-tab bar + More drawer |
| `public/manifest.json` | Add `id` field, fix screenshot entry |
| `public/icons/screenshot-mobile.png` | New: 390×844 portrait screenshot for PWA install |

---

## Out of Scope

- Desktop sidebar: no changes
- Individual page layouts: no changes
- Service worker: already correct, no changes needed
- Any new features or content
