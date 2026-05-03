import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/layouts/MainLayout";
import { SplashScreen } from "./components/screens/SplashScreen";
import { LanguageSelection } from "./components/screens/LanguageSelection";
import { Onboarding } from "./components/screens/Onboarding";
import { LoginScreen } from "./components/screens/LoginScreen";
import { HomeDashboard } from "./components/screens/HomeDashboard";
import { ProfileSetup } from "./components/screens/ProfileSetup";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { CropRecommendationInput } from "./components/screens/CropRecommendationInput";
import { CropRecommendationResult } from "./components/screens/CropRecommendationResult";
import { CropCalendar } from "./components/screens/CropCalendar";
import { DiseaseDetectionCamera } from "./components/screens/DiseaseDetectionCamera";
import { ImageUpload } from "./components/screens/ImageUpload";
import { DiseaseResult } from "./components/screens/DiseaseResult";
import { NearbyAgro } from "./components/screens/NearbyAgro";
import { YieldPredictionInput } from "./components/screens/YieldPredictionInput";
import { YieldResult } from "./components/screens/YieldResult";
import { WeatherDashboard } from "./components/screens/WeatherDashboard";
import { MarketPrice } from "./components/screens/MarketPrice";
import { NotificationsScreen } from "./components/screens/NotificationsScreen";
import { VoiceAssistant } from "./components/screens/VoiceAssistant";
import { HistoryScreen } from "./components/screens/HistoryScreen";
import { FeedbackScreen } from "./components/screens/FeedbackScreen";
import { SettingsScreen } from "./components/screens/SettingsScreen";
import { OfflineMode } from "./components/screens/OfflineMode";
import { HelpSupport } from "./components/screens/HelpSupport";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/language",
    element: <LanguageSelection />,
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/profile-setup",
    element: <ProfileSetup />,
  },
  {
    path: "/app",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomeDashboard /> },
      { path: "profile", element: <ProfileScreen /> },
      { path: "crop-recommendation", element: <CropRecommendationInput /> },
      { path: "crop-recommendation/result", element: <CropRecommendationResult /> },
      { path: "crop-calendar", element: <CropCalendar /> },
      { path: "disease-detection", element: <DiseaseDetectionCamera /> },
      { path: "disease-detection/upload", element: <ImageUpload /> },
      { path: "disease-detection/result", element: <DiseaseResult /> },
      { path: "nearby-agro", element: <NearbyAgro /> },
      { path: "yield-prediction", element: <YieldPredictionInput /> },
      { path: "yield-prediction/result", element: <YieldResult /> },
      { path: "weather", element: <WeatherDashboard /> },
      { path: "market", element: <MarketPrice /> },
      { path: "notifications", element: <NotificationsScreen /> },
      { path: "voice-assistant", element: <VoiceAssistant /> },
      { path: "history", element: <HistoryScreen /> },
      { path: "feedback", element: <FeedbackScreen /> },
      { path: "settings", element: <SettingsScreen /> },
      { path: "offline", element: <OfflineMode /> },
      { path: "help", element: <HelpSupport /> },
    ],
  },
]);
