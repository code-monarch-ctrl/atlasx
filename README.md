# AtlasX — Country Intelligence Platform

A futuristic country discovery and analytics platform powered by the REST Countries API.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool & dev server
- **TailwindCSS** — Utility-first styling
- **Framer Motion** — Animations
- **Axios** — API requests
- **React Icons** — Icon library

## Features

- 🌍 Live country data from REST Countries API (250+ countries)
- 🔍 Real-time search by name, capital, or region
- 🗂️ Filter by region (Africa, Americas, Asia, Europe, Oceania)
- ↕️ Sort by name or population
- 📊 Global statistics dashboard
- 🔎 Detailed country modal with flag, coat of arms, languages, currencies, timezones, borders
- ❤️ Save favorite countries (persisted in localStorage)
- ⚖️ Compare up to 4 countries side-by-side
- 🌙 Dark / Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations throughout

## Project Structure

```
src/
  components/
    Navbar.jsx          # Sticky glassmorphism navbar
    Hero.jsx            # Animated hero section
    SearchFilter.jsx    # Search, filter, sort toolbar
    CountriesGrid.jsx   # Responsive grid with pagination
    CountryCard.jsx     # Individual country card
    CountryModal.jsx    # Detailed country modal
    StatsSection.jsx    # World statistics panel
    ComparePanel.jsx    # Country comparison table
    SkeletonCard.jsx    # Loading skeleton
    Footer.jsx          # Footer
  context/
    ThemeContext.jsx    # Dark/light mode
    FavoritesContext.jsx # Saved countries
  hooks/
    useCountries.js    # Data fetching + filtering
  services/
    api.js             # Axios API client
```
