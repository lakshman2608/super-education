import SplashPage from "../features/authentication/SplashPage.jsx";
import LearningApp from "../features/learning/LearningApp.jsx";
import { useState } from "react";

export default function App() {
  const [hasEnteredApp, setHasEnteredApp] = useState(false);

  if (!hasEnteredApp) {
    return <SplashPage onContinue={() => setHasEnteredApp(true)} />;
  }

  return <LearningApp onExit={() => setHasEnteredApp(false)} />;
}
