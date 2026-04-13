# Smart Travel Explorer

A production-level Single Page Application (SPA) that lets users explore countries around the world. Built with React 19, Vite, TailwindCSS v4, and Framer Motion. 

Uses the [REST Countries API](https://restcountries.com/) as the data source.

## Features

- **Explore Page**: Grid of countries with search, region filtering, and client-side pagination.
- **Debounced Search**: Optimized search input to reduce unnecessary API calls.
- **Details Page**: Comprehensive country details including borders, currencies, languages, and a link to Google Maps.
- **Favorites System**: Save and persist your favorite countries using `localStorage`.
- **Dark Mode**: Fully implemented dark mode with user preference persistence.
- **Animations**: Smooth page transitions and micro-interactions powered by Framer Motion.
- **Responsive Design**: Mobile-first premium UI built with TailwindCSS v4.
- **Error Handling**: Graceful error and empty states for robust user experience.

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: TailwindCSS v4
- **Routing**: React Router v7
- **Animations**: Framer Motion
- **Networking**: Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18+)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Building for Production

```bash
npm run build
```

## Deployment

This project is configured for deployment on Vercel. A `vercel.json` file is included to ensure client-side routing works correctly.

1. Create a new project on Vercel
2. Connect your Git repository
3. Vercel will automatically detect Vite and configure the build settings (`npm run build` and `dist` output directory)
4. Deploy!
