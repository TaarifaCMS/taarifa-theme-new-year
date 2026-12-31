# Taarifa CMS — Winter & New Year Festive Theme (`new-year`)

A festive winter and New Year editorial theme for **Taarifa CMS**, built on top of the default layout grid (`fallbackTheme: "default"`) with a custom header override and winter color palette.

## Features

- **Winter Color Palette:** Deep sapphire-pine (`#0f2942`), warm gold accents (`#d97706`), and icy light background (`#f0f6fc`).
- **Multilingual Holiday Ribbon:** Automatic top greeting banner localized across all 4 built-in languages (`en`, `ru`, `sr`, `sr-Latn`).
- **Interactive Snowfall:** Lightweight pure CSS/JS falling snowflakes with a user toggle button (`❄️ Snow: ON / OFF`), `localStorage` persistence, and automatic disable support for `prefers-reduced-motion: reduce`.
- **Full Grid Compatibility:** Supports all core position module slots (`logo_top`, `auth_top`, `header_nav`, `under_top`, `left`, `component`, `right`, `bottom`, `footer_*`).

## Installation

### Option 1: Via Taarifa CMS Extensions Store (Recommended)
1. Open **Admin Panel -> Extensions** (`/admin/extensions`).
2. Locate **Winter & New Year Festive (`new-year`)** in the catalog and click **Install**.
3. Go to **Appearance / Theme Configurator** and activate the **`new-year`** theme.

### Option 2: Manual ZIP Installation
1. Download `theme-new-year-v1.0.0.zip` from the **Releases** section of this repository.
2. Upload the archive via the manual `.zip` uploader in `/admin/extensions` or extract it into `themes/new-year/`.

## Repository Structure

```text
taarifa-theme-new-year/
├── partials/
│   └── header.ejs          # Header override (holiday ribbon + snowfall)
├── tests/
│   └── theme.test.js       # Manifest and template validation tests
├── theme.json              # Theme manifest and layout grid configuration
└── package.json
```

## License

MIT
