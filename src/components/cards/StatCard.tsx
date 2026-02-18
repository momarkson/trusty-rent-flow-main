import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
    positive?: boolean;
  };
  variant?: 'default' | 'gradient' | 'accent' | 'success' | 'warning';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
  className,
}) => {
  const variants = {
    default: 'bg-card border border-border',
    gradient: 'gradient-primary text-primary-foreground',
    accent: 'bg-accent/10 border border-accent/20',
    success: 'bg-success/10 border border-success/20',
    warning: 'bg-warning/10 border border-warning/20',
  };

  const iconVariants = {
    default: 'bg-primary/10 text-primary',
    gradient: 'bg-primary-foreground/20 text-primary-foreground',
    accent: 'bg-accent/20 text-accent',
    success: 'bg-success/20 text-success',
    warning: 'bg-warning/20 text-warning',
  };

  const textColor = variant === 'gradient' ? 'text-primary-foreground' : 'text-foreground';
  const subtitleColor = variant === 'gradient' ? 'text-primary-foreground/70' : 'text-muted-foreground';

  return (
    <div className={cn(
      "rounded-2xl p-4 shadow-card transition-all duration-300 hover:shadow-elevated",
      variants[variant],
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "p-2.5 rounded-xl",
          iconVariants[variant]
        )}>
          <Icon size={20} />
        </div>
        {trend && (
          <div className={cn(
            "text-xs font-semibold px-2 py-1 rounded-full",
            trend.positive 
              ? "bg-success/20 text-success" 
              : "bg-destructive/20 text-destructive"
          )}>
            {trend.positive ? '+' : ''}{trend.value}%
          </div>
        )}
      </div>
      <p className={cn("text-sm font-medium mb-1", subtitleColor)}>{title}</p>
      <p className={cn("text-2xl font-bold tracking-tight", textColor)}>{value}</p>
      {subtitle && (
        <p className={cn("text-xs mt-1", subtitleColor)}>{subtitle}</p>
      )}
    </div>
  );
};
