import React from 'react';
import { Home, MessageSquare, Wallet, Bell as BellIcon, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  id: string;
  badge?: number;
}

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userType: 'landlord' | 'tenant' | 'manager';
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, userType }) => {
  const landlordItems: NavItem[] = [
    { icon: <Home size={22} />, label: 'Home', id: 'home' },
    { icon: <MessageSquare size={22} />, label: 'Messages', id: 'messages', badge: 3 },
    { icon: <Wallet size={22} />, label: 'Finance', id: 'finance' },
    { icon: <BellIcon size={22} />, label: 'Reminders', id: 'reminders' },
    { icon: <Menu size={22} />, label: 'More', id: 'more' },
  ];

  const tenantItems: NavItem[] = [
    { icon: <Home size={22} />, label: 'Home', id: 'home' },
    { icon: <MessageSquare size={22} />, label: 'Messages', id: 'messages' },
    { icon: <Wallet size={22} />, label: 'Payments', id: 'payments' },
    { icon: <Menu size={22} />, label: 'More', id: 'more' },
  ];

  const items = userType === 'tenant' ? tenantItems : landlordItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto">
      <div className="bg-card/95 backdrop-blur-xl border-t border-border px-2 py-2 shadow-elevated safe-bottom">
        <div className="flex items-center justify-around">
          {items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all duration-300 min-w-[60px]",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={cn(
                  "text-[10px] font-medium",
                  isActive && "font-semibold"
                )}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
