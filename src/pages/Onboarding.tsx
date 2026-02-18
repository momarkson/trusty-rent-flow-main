import React, { useState } from 'react';
import { Building2, Users, UserCog, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { Button } from '@/components/ui/button';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { cn } from '@/lib/utils';

interface OnboardingProps {
  onSelectUserType: (type: 'landlord' | 'tenant' | 'manager') => void;
  onLogin: () => void;
}

const onboardingSlides = [
  {
    title: 'Replace Unreliable Caretakers',
    description: 'Digitise your property management with a transparent system that tracks everything automatically.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=400&fit=crop&q=80',
  },
  {
    title: 'Automated Rent Collection',
    description: 'Tenants pay directly to your account. Get instant notifications and auto-generated receipts.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=400&fit=crop&q=80',
  },
  {
    title: 'Trust & Transparency',
    description: 'Photo/video proof, maintenance tracking, and verified records for every transaction.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop&q=80',
  },
];

const userTypes = [
  {
    id: 'landlord' as const,
    title: 'Landlord',
    description: 'Manage properties, track rent, and monitor tenants',
    icon: Building2,
  },
  {
    id: 'tenant' as const,
    title: 'Tenant',
    description: 'Pay rent, request maintenance, access receipts',
    icon: Users,
  },
  {
    id: 'manager' as const,
    title: 'Property Manager',
    description: 'Oversee multiple properties professionally',
    icon: UserCog,
  },
];

export const Onboarding: React.FC<OnboardingProps> = ({ onSelectUserType, onLogin }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAccountSelect, setShowAccountSelect] = useState(false);
  const [selectedType, setSelectedType] = useState<'landlord' | 'tenant' | 'manager' | null>(null);

  const nextSlide = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setShowAccountSelect(true);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  if (showAccountSelect) {
    return (
      <MobileShell>
        {/* Header */}
        <div className="bg-primary px-5 pt-12 pb-8 rounded-b-[2rem] relative overflow-hidden">
          <div className="relative">
            <div className="w-14 h-14 bg-primary-foreground rounded-xl p-2.5 shadow-elevated mb-5">
              <img src={kiatakeLogo} alt="Kiatake" className="w-full h-full" />
            </div>
            
            <h1 className="text-2xl font-bold text-primary-foreground mb-1">
              Get Started
            </h1>
            <p className="text-primary-foreground/80 text-sm">
              Select your account type to continue
            </p>
          </div>
        </div>

        {/* Account Type Selection */}
        <div className="px-5 py-6 flex-1">
          <div className="space-y-3">
            {userTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;

              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={cn(
                    "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left",
                    isSelected 
                      ? "border-primary bg-primary/5 shadow-soft" 
                      : "border-border bg-card hover:border-primary/30"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                      isSelected ? "bg-primary" : "bg-muted"
                    )}>
                      <Icon size={22} className={isSelected ? "text-primary-foreground" : "text-muted-foreground"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{type.title}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                      isSelected ? "border-primary bg-primary" : "border-muted-foreground/30"
                    )}>
                      {isSelected && <CheckCircle2 size={14} className="text-primary-foreground" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Continue Button */}
          <Button
            size="xl"
            className="w-full mt-6"
            disabled={!selectedType}
            onClick={() => selectedType && onSelectUserType(selectedType)}
          >
            Create Account
            <ChevronRight size={20} />
          </Button>

          {/* Login Link */}
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <button onClick={onLogin} className="text-primary font-semibold hover:underline">
                Log In
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 pb-6 text-center">
          <p className="text-xs text-muted-foreground">
            By continuing, you agree to our{' '}
            <span className="text-primary font-medium">Terms</span> and{' '}
            <span className="text-primary font-medium">Privacy Policy</span>
          </p>
        </div>
      </MobileShell>
    );
  }

  const slide = onboardingSlides[currentSlide];

  return (
    <MobileShell className="flex flex-col">
      {/* Skip Button */}
      <div className="absolute top-4 right-4 z-10">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setShowAccountSelect(true)}
          className="text-muted-foreground"
        >
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        {/* Image */}
        <div className="w-64 h-64 rounded-[2rem] overflow-hidden mb-8 shadow-elevated">
          <img 
            src={slide.image} 
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold text-foreground text-center mb-3">
          {slide.title}
        </h2>
        <p className="text-muted-foreground text-center leading-relaxed">
          {slide.description}
        </p>
      </div>

      {/* Navigation */}
      <div className="px-8 pb-8">
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {onboardingSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                idx === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted"
              )}
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          {currentSlide > 0 && (
            <Button variant="outline" size="lg" onClick={prevSlide}>
              <ChevronLeft size={20} />
            </Button>
          )}
          <Button size="lg" className="flex-1" onClick={nextSlide}>
            {currentSlide === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </MobileShell>
  );
};