import React from 'react';
import { Clock, Wrench, CheckCircle2, AlertCircle, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MaintenanceCardProps {
  id: string;
  title: string;
  description: string;
  property: string;
  unit: string;
  tenant: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  images?: string[];
  onClick?: () => void;
}

export const MaintenanceCard: React.FC<MaintenanceCardProps> = ({
  title,
  description,
  property,
  unit,
  tenant,
  status,
  priority,
  createdAt,
  images,
  onClick,
}) => {
  const statusConfig = {
    pending: { label: 'Pending', color: 'bg-warning/10 text-warning', icon: Clock },
    'in-progress': { label: 'In Progress', color: 'bg-primary/10 text-primary', icon: Wrench },
    completed: { label: 'Completed', color: 'bg-success/10 text-success', icon: CheckCircle2 },
  };

  const priorityConfig = {
    low: { label: 'Low', color: 'text-muted-foreground' },
    medium: { label: 'Medium', color: 'text-warning' },
    high: { label: 'High', color: 'text-accent' },
    urgent: { label: 'Urgent', color: 'text-destructive' },
  };

  const statusInfo = statusConfig[status];
  const priorityInfo = priorityConfig[priority];
  const StatusIcon = statusInfo.icon;

  return (
    <div 
      onClick={onClick}
      className="bg-card rounded-2xl p-4 shadow-card border border-border transition-all duration-300 hover:shadow-elevated cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
          statusInfo.color
        )}>
          <StatusIcon size={12} />
          {statusInfo.label}
        </div>
        <div className={cn("flex items-center gap-1 text-xs font-medium", priorityInfo.color)}>
          <AlertCircle size={12} />
          {priorityInfo.label} Priority
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{description}</p>

      {/* Location */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <span className="bg-muted px-2 py-1 rounded-md">{property}</span>
        <span>•</span>
        <span>{unit}</span>
        <span>•</span>
        <span>{tenant}</span>
      </div>

      {/* Images Preview */}
      {images && images.length > 0 && (
        <div className="flex gap-2 mb-3">
          {images.slice(0, 3).map((img, idx) => (
            <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted">
              <img src={img} alt="" className="w-full h-full object-cover" />
              {idx === 2 && images.length > 3 && (
                <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                  <span className="text-primary-foreground text-sm font-semibold">+{images.length - 3}</span>
                </div>
              )}
            </div>
          ))}
          {images.length === 0 && (
            <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
              <Camera size={20} className="text-muted-foreground" />
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          <Clock size={12} className="inline mr-1" />
          {createdAt}
        </p>
        {status !== 'completed' && (
          <Button variant="soft" size="sm" onClick={(e) => e.stopPropagation()}>
            Update Status
          </Button>
        )}
      </div>
    </div>
  );
};
