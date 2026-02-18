import React from 'react';
import { MapPin, Users, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  name: string;
  address: string;
  units: number;
  occupiedUnits: number;
  rentCollected: number;
  totalRent: number;
  pendingMaintenance: number;
  image?: string;
  onClick?: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  name,
  address,
  units,
  occupiedUnits,
  rentCollected,
  totalRent,
  pendingMaintenance,
  image,
  onClick,
}) => {
  const occupancyRate = Math.round((occupiedUnits / units) * 100);
  const collectionRate = Math.round((rentCollected / totalRent) * 100);

  return (
    <div 
      onClick={onClick}
      className="bg-card rounded-2xl shadow-card overflow-hidden border border-border transition-all duration-300 hover:shadow-elevated cursor-pointer active:scale-[0.99]"
    >
      {/* Property Image */}
      <div className="relative h-32 bg-gradient-to-br from-primary/20 to-secondary/20">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
        )}
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          {pendingMaintenance > 0 ? (
            <div className="flex items-center gap-1 bg-warning/90 text-warning-foreground px-2.5 py-1 rounded-full text-xs font-semibold">
              <AlertCircle size={12} />
              {pendingMaintenance} issue{pendingMaintenance > 1 ? 's' : ''}
            </div>
          ) : (
            <div className="flex items-center gap-1 bg-success/90 text-success-foreground px-2.5 py-1 rounded-full text-xs font-semibold">
              <CheckCircle2 size={12} />
              All good
            </div>
          )}
        </div>
      </div>

      {/* Property Details */}
      <div className="p-4">
        <h3 className="font-bold text-foreground text-lg mb-1">{name}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin size={14} />
          <span className="truncate">{address}</span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Occupancy */}
          <div className="bg-muted/50 rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1">
              <Users size={12} />
              <span>Occupancy</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-foreground">{occupiedUnits}/{units}</span>
              <span className={cn(
                "text-xs font-semibold",
                occupancyRate >= 80 ? "text-success" : occupancyRate >= 50 ? "text-warning" : "text-destructive"
              )}>
                {occupancyRate}%
              </span>
            </div>
          </div>

          {/* Rent Collection */}
          <div className="bg-muted/50 rounded-xl p-3">
            <div className="text-muted-foreground text-xs mb-1">Rent Collected</div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-foreground">₦{(rentCollected / 1000).toFixed(0)}k</span>
              <span className={cn(
                "text-xs font-semibold",
                collectionRate >= 80 ? "text-success" : collectionRate >= 50 ? "text-warning" : "text-destructive"
              )}>
                {collectionRate}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
