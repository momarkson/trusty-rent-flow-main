import React from 'react';
import { cn } from '@/lib/utils';

interface MobileShellProps {
  children: React.ReactNode;
  className?: string;
  safeArea?: boolean;
}

export const MobileShell: React.FC<MobileShellProps> = ({ children, className, safeArea = true }) => {
  return (
    <div className={cn(
      "min-h-[100dvh] w-full max-w-[430px] mx-auto bg-background relative overflow-x-hidden",
      safeArea && "pb-safe pt-safe",
      className
    )}>
      {children}
    </div>
  );
};

interface MobileHeaderProps {
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'transparent';
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ 
  children, 
  className,
  variant = 'default'
}) => {
  const variants = {
    default: 'bg-card border-b border-border',
    primary: 'bg-primary text-primary-foreground',
    transparent: 'bg-transparent',
  };

  return (
    <header className={cn(
      "sticky top-0 z-50 px-4 py-3 flex items-center justify-between safe-top",
      variants[variant],
      className
    )}>
      {children}
    </header>
  );
};

interface MobileContentProps {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}

export const MobileContent: React.FC<MobileContentProps> = ({ 
  children, 
  className,
  padded = true 
}) => {
  return (
    <main className={cn(
      "flex-1 overflow-y-auto overflow-x-hidden pb-24",
      padded && "px-4 py-4",
      className
    )}>
      {children}
    </main>
  );
};

interface MobileFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const MobileFooter: React.FC<MobileFooterProps> = ({ children, className }) => {
  return (
    <footer className={cn(
      "fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto safe-bottom bg-card border-t border-border",
      className
    )}>
      {children}
    </footer>
  );
};
