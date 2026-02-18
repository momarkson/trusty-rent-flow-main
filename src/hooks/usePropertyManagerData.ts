import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type Property = Tables<'properties'>;
type Tenant = Tables<'tenants'>;
type RentPayment = Tables<'rent_payments'>;
type MaintenanceRequest = Tables<'maintenance_requests'>;
type PropertyUnit = Tables<'property_units'>;

interface PropertyWithStats extends Property {
  units_count: number;
  occupied_count: number;
  collected_amount: number;
  expected_amount: number;
  maintenance_count: number;
}

interface TenantWithDetails extends Tenant {
  property_name?: string;
  unit_name?: string;
  latest_payment?: RentPayment;
}

interface MaintenanceWithDetails extends MaintenanceRequest {
  tenant_name?: string;
  property_name?: string;
  unit_name?: string;
}

interface LedgerEntry {
  id: string;
  tenant_name: string;
  property_name: string;
  unit_name: string;
  amount: number;
  type: 'rent' | 'partial' | 'withdrawal';
  date: string;
  status: string;
  ref: string;
}

export const usePropertyManagerData = (userId: string | undefined) => {
  const [properties, setProperties] = useState<PropertyWithStats[]>([]);
  const [tenants, setTenants] = useState<TenantWithDetails[]>([]);
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceWithDetails[]>([]);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // For PM, fetch properties they own (in a real app, there would be a PM-landlord relationship table)
        // For now, PM can see their own properties
        const { data: propertiesData, error: propertiesError } = await supabase
          .from('properties')
          .select('*')
          .eq('owner_id', userId);

        if (propertiesError) throw propertiesError;

        if (!propertiesData || propertiesData.length === 0) {
          setLoading(false);
          return;
        }

        const propertyIds = propertiesData.map(p => p.id);

        // Fetch all units
        const { data: unitsData, error: unitsError } = await supabase
          .from('property_units')
          .select('*')
          .in('property_id', propertyIds);

        if (unitsError) throw unitsError;

        // Fetch all tenants
        const { data: tenantsData, error: tenantsError } = await supabase
          .from('tenants')
          .select('*')
          .in('property_id', propertyIds);

        if (tenantsError) throw tenantsError;

        // Fetch all payments
        const { data: paymentsData, error: paymentsError } = await supabase
          .from('rent_payments')
          .select('*')
          .in('property_id', propertyIds)
          .order('created_at', { ascending: false });

        if (paymentsError) throw paymentsError;

        // Fetch maintenance requests
        const { data: maintenanceData, error: maintenanceError } = await supabase
          .from('maintenance_requests')
          .select('*')
          .in('property_id', propertyIds)
          .order('created_at', { ascending: false });

        if (maintenanceError) throw maintenanceError;

        // Calculate property stats
        const propertiesWithStats: PropertyWithStats[] = propertiesData.map(property => {
          const propertyUnits = (unitsData || []).filter(u => u.property_id === property.id);
          const propertyTenants = (tenantsData || []).filter(t => t.property_id === property.id);
          const propertyPayments = (paymentsData || []).filter(p => p.property_id === property.id);
          const propertyMaintenance = (maintenanceData || []).filter(m => m.property_id === property.id);

          const occupiedUnits = propertyUnits.filter(u => u.is_occupied).length;
          const collectedAmount = propertyPayments
            .filter(p => p.status === 'paid')
            .reduce((sum, p) => sum + Number(p.amount), 0);
          const expectedAmount = propertyUnits.reduce((sum, u) => sum + Number(u.rent_amount), 0);
          const pendingMaintenance = propertyMaintenance.filter(
            m => m.status === 'pending' || m.status === 'in_progress'
          ).length;

          return {
            ...property,
            units_count: propertyUnits.length,
            occupied_count: occupiedUnits,
            collected_amount: collectedAmount,
            expected_amount: expectedAmount,
            maintenance_count: pendingMaintenance,
          };
        });

        setProperties(propertiesWithStats);

        // Enrich tenants
        const enrichedTenants: TenantWithDetails[] = (tenantsData || []).map(tenant => {
          const property = propertiesData.find(p => p.id === tenant.property_id);
          const unit = (unitsData || []).find(u => u.id === tenant.unit_id);
          const latestPayment = (paymentsData || []).find(p => p.tenant_id === tenant.id);

          return {
            ...tenant,
            property_name: property?.name,
            unit_name: unit?.unit_name,
            latest_payment: latestPayment,
          };
        });
        setTenants(enrichedTenants);

        // Enrich maintenance
        const enrichedMaintenance: MaintenanceWithDetails[] = (maintenanceData || []).map(request => {
          const tenant = (tenantsData || []).find(t => t.id === request.tenant_id);
          const property = propertiesData.find(p => p.id === request.property_id);
          const unit = (unitsData || []).find(u => u.id === tenant?.unit_id);

          return {
            ...request,
            tenant_name: tenant?.full_name,
            property_name: property?.name,
            unit_name: unit?.unit_name,
          };
        });
        setMaintenanceRequests(enrichedMaintenance);

        // Create ledger entries
        const ledgerEntries: LedgerEntry[] = (paymentsData || []).map(payment => {
          const tenant = (tenantsData || []).find(t => t.id === payment.tenant_id);
          const property = propertiesData.find(p => p.id === payment.property_id);
          const unit = (unitsData || []).find(u => u.id === tenant?.unit_id);

          return {
            id: payment.id,
            tenant_name: tenant?.full_name || 'Unknown',
            property_name: property?.name || '-',
            unit_name: unit?.unit_name || '-',
            amount: Number(payment.amount),
            type: payment.status === 'partial' ? 'partial' : 'rent',
            date: new Date(payment.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            }),
            status: payment.status || 'pending',
            ref: payment.transaction_ref || `TRX-${payment.id.slice(0, 8)}`,
          };
        });
        setLedger(ledgerEntries);

      } catch (err) {
        console.error('Error fetching property manager data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  // Calculate totals
  const totals = {
    totalProperties: properties.length,
    totalUnits: properties.reduce((sum, p) => sum + p.units_count, 0),
    totalOccupied: properties.reduce((sum, p) => sum + p.occupied_count, 0),
    totalCollected: properties.reduce((sum, p) => sum + p.collected_amount, 0),
    totalExpected: properties.reduce((sum, p) => sum + p.expected_amount, 0),
    totalMaintenance: properties.reduce((sum, p) => sum + p.maintenance_count, 0),
  };

  return {
    properties,
    tenants,
    maintenanceRequests,
    ledger,
    totals,
    loading,
    error,
  };
};
