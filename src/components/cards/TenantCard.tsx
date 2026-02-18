import React from 'react';
import { Phone, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface TenantCardProps {
  name: string;
  unit: string;
  property: string;
  rentStatus: 'paid' | 'pending' | 'overdue';
  rentAmount: number;
  dueDate: string;
  avatar?: string;
  phone?: string;
  onCall?: () => void;
  onMessage?: () => void;
  onClick?: () => void;
}

export const TenantCard: React.FC<TenantCardProps> = ({
  name,
  unit,
  property,
  rentStatus,
  rentAmount,
  dueDate,
  avatar,
  onCall,
  onMessage,
  onClick,
}) => {
  const statusConfig = {
    paid: {
      label: 'Paid',
      color: 'bg-success/10 text-success border-success/20',
      icon: CheckCircle,
    },
    pending: {
      label: 'Pending',
      color: 'bg-warning/10 text-warning border-warning/20',
      icon: AlertTriangle,
    },
    overdue: {
      label: 'Overdue',
      color: 'bg-destructive/10 text-destructive border-destructive/20',
      icon: AlertTriangle,
    },
  };

  const status = statusConfig[rentStatus];
  const StatusIcon = status.icon;

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div 
      onClick={onClick}
      className="bg-card rounded-2xl p-4 shadow-card border border-border transition-all duration-300 hover:shadow-elevated cursor-pointer"
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="relative">
          {avatar ? (
            <img src={avatar} alt={name} className="w-12 h-12 rounded-xl object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">{initials}</span>
            </div>
          )}
          <div className={cn(
            "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card",
            rentStatus === 'paid' ? 'bg-success' : rentStatus === 'pending' ? 'bg-warning' : 'bg-destructive'
          )} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{name}</h3>
          <p className="text-sm text-muted-foreground truncate">{unit} • {property}</p>
        </div>

        {/* Status Badge */}
        <div className={cn(
          "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border",
          status.color
        )}>
          <StatusIcon size={12} />
          {status.label}
        </div>
      </div>

      {/* Rent Details */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Monthly Rent</p>
          <p className="text-lg font-bold text-foreground">₦{rentAmount.toLocaleString()}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Due Date</p>
          <p className="text-sm font-medium text-foreground">{dueDate}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
        <Button 
          variant="soft" 
          size="sm" 
          className="flex-1"
          onClick={onCall}
        >
          <Phone size={16} />
          Call
        </Button>
        <Button 
          variant="soft-accent" 
          size="sm" 
          className="flex-1"
          onClick={onMessage}
        >
          <MessageSquare size={16} />
          Message
        </Button>
      </div>
    </div>
  );
};
