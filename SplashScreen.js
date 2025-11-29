import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

/**
 * SplashScreen Component
 *
 * Muestra el logo de Yoet con animaciones secuenciales:
 * 1. Fade-in del logo (0.6s)
 * 2. Movimiento hacia arriba del logo (0.7s)
 * 3. Transición a la pantalla de login
 */
const SplashScreen = ({ onComplete }) => {
  const [logoPhase, setLogoPhase] = useState('hidden'); // hidden -> visible -> moved

  useEffect(() => {
    // Fase 1: Pantalla negra por 300ms
    const timer1 = setTimeout(() => {
      setLogoPhase('visible'); // Inicia fade-in
    }, 300);

    // Fase 2: Después del fade-in (300ms + 600ms), mover logo arriba
    const timer2 = setTimeout(() => {
      setLogoPhase('moved');
    }, 900);

    // Fase 3: Después de mover (900ms + 700ms), completar splash
    const timer3 = setTimeout(() => {
      onComplete();
    }, 1600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="splash-screen">
      <div className={`splash-logo ${logoPhase}`}>
        <img
          src="/IMG_0953.jpeg"
          alt="Yoet Logo"
        />
      </div>
    </div>
  );
};

export default SplashScreen;
