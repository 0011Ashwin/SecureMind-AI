# Gemini Analysis Dashboard

## Features
- Real-time data visualization
- Interactive analytics dashboard
- Integration with Gemini AI models
- Support for multiple data sources
- Customizable graph configurations

## Installation
To install the project dependencies:
```bash
npm install
```

Set `GEMINI_API_KEY` in `.env.local` to your Gemini API key.

To start the development server:
```bash
npm run dev
```

## Tech Stack
- React
- TypeScript
- Vite
- Vitest
- Mermaid.js

## Project Structure
```mermaid
graph TD
    A[Root] --> B[components]
    A --> C[pages]
    A --> D[utils]
    B --> E[Dashboard]
    B --> F[Chart]
    C --> G[Home]
    C --> H[Analytics]
    D --> I[helpers]
    D --> J[constants].
```