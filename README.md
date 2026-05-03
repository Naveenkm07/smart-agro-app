# 🌱 Smart Agro App

Welcome to **Smart Agro App**, a modern, feature-rich agriculture companion designed to empower farmers and agricultural enthusiasts with AI-driven insights, localized weather, crop management tools, and real-time market data.

This project was built with a mobile-first, highly aesthetic UI based on a premium [Figma design](https://www.figma.com/design/PvnfB3sRCMbn1O4CwQ09WB/Design-smart-agriculture-app).

---

## ✨ Features

- **📸 AI Disease Detection:** Upload or take a picture of a crop to instantly identify diseases, gauge severity, and receive actionable treatment recommendations and product links.
- **📅 Crop Calendar:** Get comprehensive sowing, watering, and harvesting timelines for seasonal crops like Rice, Wheat, Cotton, and Sugarcane.
- **📈 Yield Prediction:** Enter your soil quality, rainfall, and farm size to predict expected crop yields using AI models.
- **🌦️ Weather Dashboard:** Stay ahead of the climate with real-time 7-day weather forecasts, rainfall predictions, and temperature maps.
- **🏪 Nearby Agro Stores:** Discover local fertilizer and seed stores directly from the app.
- **📊 Market Prices:** Check daily commodity rates to ensure you get the best price for your harvest.
- **🎙️ Voice Assistant:** Multilingual voice assistant for hands-free queries while out in the field.
- **🌐 Offline Mode:** Keep essential farming data accessible even without an active internet connection.
- **🌍 Multilingual:** Easily switch between languages like English, Hindi, Kannada, Tamil, and Telugu to suit regional farmers.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 & Vite
- **Routing:** React Router v7
- **Styling:** Tailwind CSS & Radix UI Primitives
- **Icons:** Lucide React
- **Animations:** Motion / Tailwind CSS animations

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Naveenkm07/smart-agro-app.git
   cd smart-agro-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` to see the application running.

---

## 📁 Project Structure

The project is structured with scalability and component reuse in mind:

```text
src/
├── app/
│   ├── components/
│   │   ├── layouts/       # Main navigation and app shells
│   │   ├── screens/       # Full-page feature views (Dashboard, Weather, Disease, etc.)
│   │   ├── shared/        # Reusable UI components (Spinners, Empty States)
│   │   └── ui/            # Base Radix + Tailwind components
│   ├── App.tsx            # Root component injecting the router
│   └── routes.tsx         # Comprehensive application routing
├── styles/                # Global CSS, theme variables, and fonts
└── main.tsx               # Entry point
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

---

## 📜 License

This project is licensed under the MIT License.