import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SplashScreen } from '@/pages/SplashScreen';
import { Onboarding } from '@/pages/Onboarding';
import { AuthScreens } from '@/pages/AuthScreens';
import { LandlordDashboard } from '@/pages/LandlordDashboard';
import { TenantDashboard } from '@/pages/TenantDashboard';
import { PropertyManagerDashboard } from '@/pages/PropertyManagerDashboard';
import { useAuth, AccountType } from '@/hooks/useAuth';

type AppState = 'splash' | 'onboarding' | 'auth' | 'dashboard';

const Index = () => {
  const location = useLocation();
  const { isAuthenticated, profile, loading, signOut } = useAuth();
  
  // Start at auth if coming from /auth route
  const initialState: AppState = location.pathname === '/auth' ? 'auth' : 'splash';
  const [appState, setAppState] = useState<AppState>(initialState);
  const [selectedUserType, setSelectedUserType] = useState<'landlord' | 'tenant' | 'manager' | null>(
    location.pathname === '/auth' ? 'landlord' : null
  );

  // Handle authentication state changes
  useEffect(() => {
    if (!loading) {
      if (isAuthenticated && profile) {
        setAppState('dashboard');
      } else if (appState === 'dashboard') {
        // User logged out
        setAppState('onboarding');
      }
    }
  }, [isAuthenticated, profile, loading]);

  const handleSplashComplete = () => {
    if (isAuthenticated && profile) {
      setAppState('dashboard');
    } else {
      setAppState('onboarding');
    }
  };

  const handleSelectUserType = (type: 'landlord' | 'tenant' | 'manager') => {
    setSelectedUserType(type);
    setAppState('auth');
  };

  const handleAuthSuccess = () => {
    // Auth state listener will handle the redirect to dashboard
    // Just in case, we set it here too
    setAppState('dashboard');
  };

  const handleBackToOnboarding = () => {
    setSelectedUserType(null);
    setAppState('onboarding');
  };

  // Get account type from profile or selected type
  const accountType = profile?.account_type as AccountType | undefined;

  // Show loading during initial auth check
  if (loading && appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Splash Screen
  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Onboarding
  if (appState === 'onboarding') {
    return (
      <Onboarding 
        onSelectUserType={handleSelectUserType}
        onLogin={() => {
          setSelectedUserType('landlord'); // Default to landlord for login
          setAppState('auth');
        }}
      />
    );
  }

  // Auth Screens
  if (appState === 'auth' && selectedUserType) {
    return (
      <AuthScreens
        userType={selectedUserType}
        onBack={handleBackToOnboarding}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  // Dashboards - based on actual account type from database
  if (appState === 'dashboard' && isAuthenticated) {
    if (accountType === 'tenant') {
      return <TenantDashboard onSignOut={signOut} />;
    }
    if (accountType === 'manager') {
      return <PropertyManagerDashboard onSignOut={signOut} />;
    }
    // Default to landlord
    return <LandlordDashboard onSignOut={signOut} />;
  }

  // Fallback - show onboarding
  return (
    <Onboarding 
      onSelectUserType={handleSelectUserType}
      onLogin={() => {
        setSelectedUserType('landlord');
        setAppState('auth');
      }}
    />
  );
};

export default Index;
