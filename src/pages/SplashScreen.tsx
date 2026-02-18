import React, { useEffect, useState } from 'react';
import kiatakeLogo from '@/assets/kiatake-logo.svg';

interface SplashScreenProps {
  onComplete: () => void;
  duration?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, duration = 2500 }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), duration - 500);
    const completeTimer = setTimeout(onComplete, duration);
    
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, duration]);

  return (
    <div className={`min-h-[100dvh] w-full max-w-[430px] mx-auto gradient-hero flex flex-col items-center justify-center transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      {/* Logo Animation */}
      <div className="animate-float">
        <div className="w-28 h-28 bg-primary-foreground rounded-3xl p-5 shadow-elevated mb-6">
          <img src={kiatakeLogo} alt="Kiatake" className="w-full h-full" />
        </div>
      </div>
      
      {/* Brand Name */}
      <h1 className="text-4xl font-bold text-primary-foreground mb-2 animate-fade-in">
        Kiatake
      </h1>
      <p className="text-primary-foreground/70 text-sm animate-fade-in stagger-2">
        Property Management Made Trustworthy
      </p>

      {/* Loading indicator */}
      <div className="mt-12 flex gap-2 animate-fade-in stagger-3">
        <div className="w-2 h-2 rounded-full bg-primary-foreground/50 animate-pulse" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-primary-foreground/50 animate-pulse" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-primary-foreground/50 animate-pulse" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
};
