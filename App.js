import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import './style.css';

/**
 * App Component Principal
 *
 * Controla la navegación entre:
 * 1. SplashScreen (animación inicial)
 * 2. LoginScreen (pantalla de inicio de sesión)
 */
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [logoMoved, setLogoMoved] = useState(false);

  // Handler cuando el splash completa su animación
  const handleSplashComplete = () => {
    setLogoMoved(true);
    // Pequeño delay para sincronizar transición
    setTimeout(() => {
      setShowSplash(false);
    }, 100);
  };

  return (
    <div className="app">
      {showSplash ? (
        <SplashScreen onComplete={handleSplashComplete} />
      ) : (
        <LoginScreen logoMoved={logoMoved} />
      )}
    </div>
  );
}
