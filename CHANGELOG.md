# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.1.1] - 2026-12-07
### Changed
- Integrated the official Bytelens logo mark (`assets/icons/bytelens-mark.png`) into the navbar, welcome modal, changelog page, and browser favicon.
- Updated `README.md` with the official Bytelens logo (`assets/bytelens_logo.jpg`), project structure, current feature set, and clean non-emoji documentation.

## [v1.1.0] - 2026-12-07
### Changed
- Redesigned website theme (`index.html`, `changelog.html`, `css/styles.css`, `js/*`) from blue-purple-pink gradients to an editorial monochrome gallery palette (charcoal darkroom / warm stone paper) with restrained amber accents.
- Replaced all Unicode emojis across navigation, modals, panels, profile cards, chat, vault, and toast notifications with uniform inline SVG icons.
- Replaced fragile color-class DOM selectors for purchase, upload, and publish service actions with explicit element IDs.

## [v1.0.1] - 2026-07-14
### Fixed
- Improved mobile responsiveness across the entire website (navbar, modals, and hero section).
- Truncated Discord bot messages to prevent `Invalid Form Body` errors.
- Removed unused `discloud.config` file.
