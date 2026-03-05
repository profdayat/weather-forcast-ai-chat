<p align="center">
  <img src="public/weather-icon.svg" alt="Weather Forecast AI" width="80" height="80" />
</p>

<h1 align="center">🌤️ Weather Forecast AI Chat</h1>

<p align="center">
  <strong>Real-time weather forecasting app with AI-powered chat assistant</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-3.4-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue.js" />
  <img src="https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Gemini_AI-2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/Pinia-2.1-FFC800?style=for-the-badge&logo=pinia&logoColor=white" alt="Pinia" />
</p>

<p align="center">
  <img src="preview.png" alt="Weather Forecast AI Chat Preview" width="600" />
</p>

---

## 📖 About

**Weather Forecast AI Chat** is a modern, responsive weather forecasting web application built with Vue.js 3 and powered by Google Gemini AI. It provides real-time weather data with an intelligent AI chat assistant that can answer weather-related questions, give activity suggestions, and provide personalized advice based on current weather conditions.

### ✨ Why This Project?

- 🧠 Combines **weather data** with **AI intelligence** for smart, context-aware conversations
- 🎨 Beautiful **glassmorphism** UI design with dark mode support
- ⚡ Lightning-fast performance powered by **Vite** and **Vue 3 Composition API**
- 🌍 Uses **free, open-source APIs** — no expensive weather API subscriptions required!

---

## 🚀 Features

### 🌡️ Weather Dashboard
- **Current weather** display with temperature, feels like, humidity, wind speed & direction
- **Hourly forecast** for the next 48 hours
- **7-day daily forecast** with high/low temperatures
- **Detailed weather metrics**: UV index, pressure, cloud cover, sunrise/sunset, precipitation

### 🤖 AI Chat Assistant
- Powered by **Google Gemini 2.5 Flash** model
- **Context-aware** — the AI knows your current weather conditions
- **Quick suggestion buttons** for common weather questions
- Chat history with **auto-scroll** and **typing indicator**
- Graceful error handling with helpful messages

### 🔍 Location Search
- Search for any city worldwide with **autocomplete suggestions**
- **Geolocation** support — use your current location with one click
- **Reverse geocoding** for location name resolution
- Remembers your **last searched location**

### 🎨 UI/UX
- **Glassmorphism** design with frosted glass effects
- **Dark/Light mode** with smooth transitions
- **Fully responsive** — looks great on mobile, tablet, and desktop
- **Smooth animations** — fade-in, slide-up, floating weather icons
- Custom **weather icons** for every condition (sunny, cloudy, rainy, stormy, snowy)
- Beautiful **gradient accents** and hover effects

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Vue.js 3** | Frontend framework with Composition API & `<script setup>` |
| **Vite 5** | Next-gen build tool for blazing fast development |
| **Pinia** | State management for weather & chat data |
| **TailwindCSS 3** | Utility-first CSS framework |
| **Google Gemini AI** | AI-powered chat assistant (Gemini 2.5 Flash) |
| **Open-Meteo API** | Free weather data & geocoding (no API key needed!) |
| **Axios** | HTTP client for API requests |

---

## 📁 Project Structure

```
weather-forcast-ai-chat/
├── public/
│   └── weather-icon.svg          # App favicon
├── src/
│   ├── assets/
│   │   └── main.css              # Global styles & Tailwind config
│   ├── components/
│   │   ├── chat/
│   │   │   ├── AiChatWidget.vue  # AI chat floating widget
│   │   │   ├── ChatInput.vue     # Chat input with send button
│   │   │   └── ChatMessage.vue   # Individual chat message bubble
│   │   ├── common/
│   │   │   ├── AppHeader.vue     # Top navigation bar
│   │   │   ├── AppFooter.vue     # Footer component
│   │   │   ├── ErrorMessage.vue  # Error display with retry
│   │   │   └── LoadingSpinner.vue # Loading state spinner
│   │   └── weather/
│   │       ├── CurrentWeather.vue # Main temperature display
│   │       ├── DailyForecast.vue  # 7-day forecast cards
│   │       ├── HourlyForecast.vue # Hourly forecast slider
│   │       ├── SearchLocation.vue # City search with autocomplete
│   │       ├── WeatherDetails.vue # Detailed weather metrics
│   │       └── WeatherIcon.vue    # Dynamic weather icons
│   ├── composables/
│   │   ├── useGemini.js          # AI chat logic & state
│   │   ├── useGeolocation.js     # Browser geolocation API
│   │   ├── useLocalStorage.js    # Theme & data persistence
│   │   └── useWeather.js         # Weather data fetching & state
│   ├── services/
│   │   ├── geminiApi.js          # Google Gemini API integration
│   │   ├── geocodingApi.js       # Open-Meteo Geocoding API
│   │   └── weatherApi.js         # Open-Meteo Weather API
│   ├── stores/
│   │   ├── chatStore.js          # Pinia store for chat state
│   │   └── weatherStore.js       # Pinia store for weather data
│   ├── utils/
│   │   ├── constants.js          # App config & API endpoints
│   │   ├── dateUtils.js          # Date formatting helpers
│   │   └── weatherCodes.js       # WMO weather code mappings
│   ├── App.vue                   # Root application component
│   └── main.js                   # App entry point
├── index.html                    # HTML entry point
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── package.json                  # Dependencies & scripts
├── .env.example                  # Environment variables template
└── .gitignore                    # Git ignore rules
```

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Google Gemini API Key** (free) — [Get one here](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/profdayat/weather-forcast-ai-chat.git
   cd weather-forcast-ai-chat
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Gemini API key:

   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser** and visit `http://localhost:3000` 🎉

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, ready for deployment.

### Preview Production Build

```bash
npm run preview
```

---

## 🌐 API Reference

This project uses **two external APIs**:

### 1. Open-Meteo Weather API (Free, No API Key)

- **Base URL**: `https://api.open-meteo.com/v1`
- **Docs**: [open-meteo.com](https://open-meteo.com/)
- Provides: Current weather, hourly & daily forecasts
- Rate limit: Fair use, no hard limit

### 2. Open-Meteo Geocoding API (Free, No API Key)

- **Base URL**: `https://geocoding-api.open-meteo.com/v1`
- Provides: City search, location coordinates

### 3. Google Gemini AI API (Free Tier Available)

- **Model**: `gemini-2.5-flash`
- **Docs**: [ai.google.dev](https://ai.google.dev/)
- Provides: AI chat responses with weather context
- Free tier: Generous request limits

---

## 🎨 Design System

The app uses a carefully crafted design system:

| Element | Description |
|---|---|
| **Colors** | Custom primary blue palette + weather-specific colors (sunny gold, rainy blue, etc.) |
| **Typography** | [Inter](https://fonts.google.com/specimen/Inter) font family |
| **Cards** | Glassmorphism with `backdrop-blur` and semi-transparent backgrounds |
| **Animations** | Fade-in, slide-up, floating icons, bounce loading indicators |
| **Dark Mode** | Full dark mode support with smooth color transitions |
| **Responsive** | Mobile-first design with breakpoints for tablet & desktop |

---

## 📸 Screenshots

<details>
<summary>🌞 Light Mode</summary>

> Weather dashboard with glassmorphism cards, gradient accents, and floating AI chat widget.

</details>

<details>
<summary>🌙 Dark Mode</summary>

> Full dark mode with smooth color transitions and preserved glassmorphism effects.

</details>

<details>
<summary>🤖 AI Chat Widget</summary>

> Context-aware AI chat that understands your current weather conditions and provides personalized advice.

</details>

<details>
<summary>📱 Mobile View</summary>

> Fully responsive layout optimized for mobile screens.

</details>

---

## 🧩 Key Implementation Details

### Composables Pattern (Vue 3)
The app follows Vue 3's **Composition API** best practices by extracting reusable logic into composables:
- `useWeather()` — Manages weather data fetching, caching, and reactive state
- `useGemini()` — Handles AI chat initialization, message sending, and history
- `useGeolocation()` — Wraps browser Geolocation API with loading/error states
- `useLocalStorage()` — Persistent theme preference and location data

### Context-Aware AI
The Gemini AI integration is **context-aware** — it receives the current weather data as part of its prompt, allowing it to give relevant, personalized responses like:
- *"It's currently 32°C and sunny in Jakarta. Perfect weather for outdoor activities!"*
- *"With 85% humidity, I'd recommend staying hydrated and wearing breathable fabrics."*

### Weather Code Mapping
WMO weather codes are mapped to human-readable descriptions and appropriate icons, supporting conditions like clear sky, fog, drizzle, rain, snow, and thunderstorms.

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) — Free weather & geocoding API
- [Google Gemini AI](https://ai.google.dev/) — AI-powered chat capabilities
- [Vue.js](https://vuejs.org/) — Progressive JavaScript framework
- [TailwindCSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Vite](https://vitejs.dev/) — Next generation frontend tooling

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/profdayat">profdayat</a>
</p>

<p align="center">
  ⭐ Star this repo if you found it useful!
</p>
