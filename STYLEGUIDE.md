# Styleguide — Portfolio-Website (Moritz Bertz)

Referenzdokument für die Weiterentwicklung von **moritzbertz.github.io** (Digitale Bewerbungs-Visitenkarte & Portfolio für Systemintegration & Automatisierung).

## Leitbild & Grundprinzipien

- **Visuelle Richtung:** *Clean Tech / Modern Infrastructure* – präzise Linien, großzügiger Weißraum, klares Raster, ruhige Typografie und gezielte Interaktivität statt überladener Retro-/IDE-Metaphern.
- **Kein Framework, kein Build-Step:** Reines semantisches HTML5, modernes CSS3 und Vanilla-ES6-JavaScript. Direkt auf GitHub Pages deploybar.
- **Icons:** Gestochen scharfe Inline-SVGs statt externer Icon-Font-CDNs (kein Font-Flash, minimale externe Requests).
- **Performance & Motion:** Animationen primär über `transform` und `opacity` bzw. `requestAnimationFrame()`. `prefers-reduced-motion: reduce` wird global und in JS respektiert.
- **Datenschutz:** Nie private Adresse, Telefonnummer oder Geburtsdatum auf die öffentliche Seite übernehmen – ausschließlich öffentlich-berufliche Kontakt- und Profilangaben.

## Farbsystem (Dark-First + Light Mode)

Gesteuert über `data-theme="dark"` (Standard) und `data-theme="light"` auf `<html>` (Persistenz über `localStorage`, ohne Flash beim Laden per Inline-Script im `<head>`):

| Token | Dark Mode | Light Mode | Rolle |
|---|---|---|---|
| `--bg` | `#090B10` | `#F8FAFC` | Seitenhintergrund (Deep Obsidian / Cool Off-White) |
| `--surface` / `--surface-solid` | `rgba(17,21,30,0.78)` / `#11151E` | `rgba(255,255,255,0.88)` / `#FFFFFF` | Karten, Panels, Modals |
| `--text` / `--text-secondary` | `#F1F5F9` / `#94A3B8` | `#0F172A` / `#475569` | Primärer & sekundärer Text |
| `--accent` | `#38BDF8` (Glacier Blue) | `#0284C7` (Deep Glacier) | Interaktive Akzente, Fokus, Pipeline-Flow |
| `--status` | `#34D399` (Signal-Smaragd) | `#059669` (Emerald) | „Open to Work“-Status, erfolgreiche Ergebnisse |
| `--border` / `--border-strong` | `rgba(148,163,184,0.14/0.26)` | `rgba(15,23,42,0.10/0.20)` | Präzise `1px`-Hairline-Rahmen |

## Typografie

- **`Sora`** – Display- & Sektionsüberschriften, Kartentitel, KPI-Zahlen.
- **`Inter`** – Fließtext, Projektbeschreibungen, Werdegang, Formularfelder.
- **`JetBrains Mono`** – Gezielt und sparsam für Eyebrows, Metadaten, Zeiträume, Tech-Chips, Pipeline-Timer und Kompetenz-Badges.

## Sektionsstruktur & Komponenten

1. **Sticky Glass-Navbar (`.site-header`):** Marken-Monogramm, 5 Navigationslinks mit Scroll-Spy, Theme-Toggle, Kontakt-CTA und responsiver Mobile-Drawer (`<= 960px`, Touch-Ziele `>= 44×44px`).
2. **Hero & Interaktive 3D-Visitenkarte (`#about`):**
   - Links: Live-Status-Pill, Positionierung, 4 Kern-Highlights und primäre CTAs (IHK-Projekt, Lebenslauf-PDF unter `assets/cv/Moritz_Bertz_CV.pdf`, Kontakt).
   - Rechts: Pointer-reaktive 3D-Tilt-Karte (`.vcard`) mit Spotlight-Sheen und Flip-Mechanismus zwischen Profil-Vorderseite (`images/profile-pic.jpg` mit `image-orientation: from-image`) und Recruiter-Quick-Specs-Rückseite (One-Click-E-Mail-Copy, Kennzahlen, Social/CV-Links).
3. **Flaggschiff — IHK-IaC-Pipeline-Simulator (`#flagship`):**
   - 4 Impact-KPI-Karten (`~3 h → 145 s`, `15 Server`, `< 2 Min.`, `100 % · 40 h`).
   - Interaktiver 5-Phasen-Simulator (`PIPELINE_STAGES` in `script.js`): Phasen einzeln anklickbar oder als `requestAnimationFrame`-Zeitraffer bis `145 s` abspielbar, synchronisiert mit Fortschrittsbalken und Detail-Inspector.
   - Cover-Vorschau, Cloud-Agnostik-Hinweis und direkte Modals/Downloads für Architekturdiagramm, Timeline, `Projektdokumentation.pdf` und `Praesentation.pptx`.
4. **Weitere Praxisprojekte (`#projects`):** Filterbares 7er-Grid (`Alle`, `Infrastruktur`, `Netzwerk`, `Automatisierung & Web`) mit einheitlichem Detail-Modal (`PROJECTS_DATA` in `script.js`), inkl. direktem Aufruf der `AD Documentation.html` im Modal.
5. **Kompetenzen (`#skills`):** 4 Bento-Cluster-Karten mit 12 aufklappbaren Bereichen und klaren Reifegrad-Badges (`Schwerpunkt`, `Praxis-erprobt`, `Grundlagen`, `Verhandlungssicher`) statt willkürlicher Prozentbalken, inkl. „Alle Details öffnen/schließen“-Toggle.
6. **Werdegang (`#experience`):** Dual-Timeline für Berufserfahrung (6 Stationen) und Bildung (4 Stationen) mit View-Filter (`Komplett` / `Berufserfahrung` / `Bildung`).
7. **Kontakt (`#contact`):** Direkt-Karten (E-Mail mit One-Click-Copy + Toast, LinkedIn, GitHub) neben dem asynchronen Formspree-Formular.
8. **Einheitliches Modal-System (`ModalManager`):** Lazy-Loading von Iframes (`data-src`), Body-Scroll-Lock, Backdrop-Klick, `Escape`-Taste und Fokus-Rückgabe.

## Verifikation vor Auslieferung

- Lokaler Static-Server + Browser-Verifikation (Playwright/Chromium) in **Dark Mode** und **Light Mode**.
- Viewports: Desktop (`1440px`), Tablet (`768px`), Mobile (`375px` & `390px`), `scrollWidth <= innerWidth` (0 horizontaler Overflow), `0` Konsolen- oder Netzwerkfehler.
- Visuelle Prüfung der Screenshots (insbesondere `profile-pic.jpg`-Orientierung, Kontraste im Light & Dark Mode, Pipeline-Simulator, Modals).
