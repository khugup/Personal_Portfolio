// src/main.jsx
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import ReactGA from "react-ga4";
import "./index.css";

import App from "./App.jsx";
import SplashScreen from "./components/SplashScreen.jsx";

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

if (GA_MEASUREMENT_ID) {
  ReactGA.send({ hitType: "pageview", page: window.location.pathname });
}

function GAListener() {
  const location = useLocation();
  useEffect(() => {
    if (GA_MEASUREMENT_ID) {
      ReactGA.send({ hitType: "pageview", page: location.pathname });
    }
  }, [location]);

  return null;
}

function Root() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <StrictMode>
      <BrowserRouter>
        <GAListener />
        {showSplash ? <SplashScreen /> : <App />}
      </BrowserRouter>
    </StrictMode>
  );
}

createRoot(document.getElementById("root")).render(<Root />);