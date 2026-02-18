import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Receipt, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentCardProps {
  type: 'incoming' | 'outgoing' | 'receipt';
  title: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  reference?: string;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({
  type,
  title,
  description,
  amount,
  date,
  status,
  reference,
}) => {
  const typeConfig = {
    incoming: { icon: ArrowDownLeft, color: 'bg-success/10 text-success' },
    outgoing: { icon: ArrowUpRight, color: 'bg-accent/10 text-accent' },
    receipt: { icon: Receipt, color: 'bg-primary/10 text-primary' },
  };

  const statusConfig = {
    completed: { label: 'Completed', color: 'text-success' },
    pending: { label: 'Pending', color: 'text-warning' },
    failed: { label: 'Failed', color: 'text-destructive' },
  };

  const TypeIcon = typeConfig[type].icon;

  return (
    <div className="bg-card rounded-xl p-4 shadow-soft border border-border transition-all duration-200 hover:shadow-card">
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center",
          typeConfig[type].color
        )}>
          <TypeIcon size={20} />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <h4 className="font-semibold text-foreground truncate">{title}</h4>
            <span className={cn(
              "font-bold",
              type === 'incoming' ? 'text-success' : 'text-foreground'
            )}>
              {type === 'incoming' ? '+' : '-'}₦{amount.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground truncate">{description}</p>
            <span className={cn("text-xs font-medium", statusConfig[status].color)}>
              {status === 'completed' && <CheckCircle2 size={12} className="inline mr-0.5" />}
              {statusConfig[status].label}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>{date}</span>
        {reference && <span>Ref: {reference}</span>}
      </div>
    </div>
  );
};
