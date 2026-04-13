# Smart Travel Explorer

A highly interactive, production-ready React Single Page Application for exploring country data using the REST Countries API. Upgraded to feature senior-level optimizations, an advanced design system, and a custom reusable component library.

## 🚀 Key Features & Senior-Level Upgrades

### 1. Robust Architecture
- **State Management**: Centralized `FavoritesContext` and `ToastContext` providing a single source of truth across the app.
- **Error Boundaries**: React Class Component `<ErrorBoundary>` wrapping all routes to prevent full app crashes.
- **Performance Optimizations**: 
  - `React.lazy()` and `<Suspense>` for route-based code splitting.
  - `React.memo` for list items like `<CountryCard>`.
  - `useMemo` and `useCallback` to prevent unnecessary re-renders in heavy components like `ExplorePage`.
  - API Caching via in-memory `Map` with a 5-minute TTL to reduce redundant network waterfalls.

### 2. Custom Component System
A fully reusable, heavily typed (via props logic), and Tailwind-styled UI library:
- `<Button>`: Variants (primary, secondary, outline, ghost) and sizes.
- `<Input>`: Handles visual state for focused, disabled, and error contexts.
- `<Modal>`: Fully accessible generic modal with focus-trapping logic, body scroll locking, and Framer Motion entrance/exit animations.
- `<Toast>`: Stackable notification system for user feedback.

### 3. Accessibility (a11y)
- Full ARIA compliance (`aria-label`, `aria-hidden`, `aria-expanded`, `aria-invalid`, `role="button/search/article"`).
- Keyboard navigable modales and dropdowns.

### 4. Advanced Animations
- Smooth page transitions via `framer-motion` `<AnimatePresence>`.
- Scroll-Triggered animations using custom `IntersectionObserver` hook (`useScrollAnimation.js`).
- Staggered entrances for list items and feature grids.

## 💅 Design System

This app implements a custom design system mapped to semantic Tailwind CSS tokens:

### Typography
- **Heading**: `"Space Grotesk"` - Used for all `h1`-`h6` tags elements to provide a modern, numeric-friendly technical feel.
- **Body**: `"Inter"` - Used for all paragraphs and UI text for maximum legibility.

### Colors
- **Primary**: Indigo (`#6366f1`) - Main calls to action.
- **Accent**: Cyan (`#06b6d4`) - Secondary decorative elements.
- **Backgrounds**: Light (`#f8fafc`), Dark (`#0f172a`).

### Shadows & Depth
- **Glassmorphism**: Achieved using `.glass-card` (`bg-white/80 backdrop-blur-md`).
- Semantic shadow tokens defined in `index.css` (e.g. `--shadow-floating`, `--shadow-glowing`).

## 📁 Project Structure

```bash
src/
├── api/          # Axios instances and API services
├── components/   # UI Library
│   ├── layout/   # Navbar, Footer, PageTransitions
│   ├── shared/   # ErrorBoundary, Filters, Search
│   └── ui/       # Button, Card, Input, Modal, Toast
├── context/      # Theme, Favorites, Toast
├── hooks/        # Custom hooks (e.g., useCountries, useScrollAnimation)
├── pages/        # Lazy-loaded route components
└── utils/        # Formatters and pure functions
```

## 🛠️ Tech Stack
- Frontend: **React 19**
- Routing: **React Router v7**
- Styling: **Tailwind CSS v4**
- API Layer: **Axios**
- Animations: **Framer Motion**
- Icons: **Lucide React**
- Build Tool: **Vite**

## 🏃‍♂️ Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```
