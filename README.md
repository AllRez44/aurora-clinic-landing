# Aurora Clinic - Technical Landing Page & Portfolio Case

## Overview

Welcome to the **Aurora Clinic** project repository. This is not just a landing page for the Aurora Clinic product, but also a **Technical Portfolio Case Study** demonstrating an event-driven architecture designed for high-demand clinical triage systems. 

Aurora Clinic merges high-class design with resilient backend infrastructure concepts, solving major hospital operation issues like queue duplication, concurrency failures, and system latency.

## 🚀 Features

### Product Demonstration
- **Interactive Triage Mockups**: Visual representations of the scalable Dashboard, Patient Management, and Waiting Queue interfaces.
- **Ergonomics-Focused Design**: Implements medical design tokens with soft high contrast to reduce cognitive fatigue during long hospital shifts.

### Engineering & Architecture Highlights
- **Event-Driven Concepts**: Showcases the architecture for Sub-50ms WebSocket latency using Fastify.
- **Absolute ACID Consistency**: Highlights anti-duplication approaches using PostgreSQL `SKIP LOCKED`.
- **Bento Grid Metrics**: Displays real-world simulated metrics and technical stability.

### Application Capabilities
- **Internationalization (i18n)**: Fully supported in English (EN) and Portuguese (PT) with automatic browser language detection.
- **Responsive Layout**: Fluid design built with Tailwind CSS for seamless mobile and desktop experiences.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Internationalization**: `i18next`, `react-i18next`, `i18next-browser-languagedetector`
- **Build Tool**: Vite

## 📦 Getting Started

To run this project locally, simply follow these steps:

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/aurora-clinic.git
   ```

2. Navigate to the project directory:
   ```bash
   cd aurora-clinic
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000` (or your configured port).

## 🌍 Language Support

The application automatically detects your browser's language setting. You can also manually toggle between English and Portuguese using the localized language switcher in the top navigation bar.

## 📄 License

This project is an open-source technical demonstration applying modern architectural principles to health systems. Feel free to use it for reference or inspiration.

---
*Developed by Allan Resende.* with *Google AI Studio*
