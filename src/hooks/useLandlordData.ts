import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type Property = Tables<'properties'>;
type Tenant = Tables<'tenants'>;
type RentPayment = Tables<'rent_payments'>;
type MaintenanceRequest = Tables<'maintenance_requests'>;
type PropertyUnit = Tables<'property_units'>;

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

export const useLandlordData = (userId: string | undefined) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [units, setUnits] = useState<PropertyUnit[]>([]);
  const [tenants, setTenants] = useState<TenantWithDetails[]>([]);
  const [payments, setPayments] = useState<RentPayment[]>([]);
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceWithDetails[]>([]);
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

        // Fetch properties
        const { data: propertiesData, error: propertiesError } = await supabase
          .from('properties')
          .select('*')
          .eq('owner_id', userId);

        if (propertiesError) throw propertiesError;
        setProperties(propertiesData || []);

        if (!propertiesData || propertiesData.length === 0) {
          setLoading(false);
          return;
        }

        const propertyIds = propertiesData.map(p => p.id);

        // Fetch units for all properties
        const { data: unitsData, error: unitsError } = await supabase
          .from('property_units')
          .select('*')
          .in('property_id', propertyIds);

        if (unitsError) throw unitsError;
        setUnits(unitsData || []);

        // Fetch tenants for this landlord
        const { data: tenantsData, error: tenantsError } = await supabase
          .from('tenants')
          .select('*')
          .eq('landlord_id', userId);

        if (tenantsError) throw tenantsError;

        // Fetch rent payments for all properties
        const { data: paymentsData, error: paymentsError } = await supabase
          .from('rent_payments')
          .select('*')
          .in('property_id', propertyIds)
          .order('due_date', { ascending: false });

        if (paymentsError) throw paymentsError;
        setPayments(paymentsData || []);

        // Enrich tenants with property/unit names and latest payment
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

        // Fetch maintenance requests for all properties
        const { data: maintenanceData, error: maintenanceError } = await supabase
          .from('maintenance_requests')
          .select('*')
          .in('property_id', propertyIds)
          .order('created_at', { ascending: false });

        if (maintenanceError) throw maintenanceError;

        // Enrich maintenance with tenant/property names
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

      } catch (err) {
        console.error('Error fetching landlord data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  // Calculate stats
  const stats = {
    totalExpectedRent: payments
      .filter(p => p.status === 'pending' || p.status === 'overdue')
      .reduce((sum, p) => sum + Number(p.amount), 0),
    totalReceivedRent: payments
      .filter(p => p.status === 'paid')
      .reduce((sum, p) => sum + Number(p.amount), 0),
    totalOverdueRent: payments
      .filter(p => p.status === 'overdue')
      .reduce((sum, p) => sum + Number(p.amount), 0),
    totalProperties: properties.length,
    totalUnits: units.length,
    totalTenants: tenants.length,
    pendingMaintenance: maintenanceRequests.filter(r => r.status === 'pending' || r.status === 'in_progress').length,
  };

  return {
    properties,
    units,
    tenants,
    payments,
    maintenanceRequests,
    stats,
    loading,
    error,
    refetch: () => {
      if (userId) {
        setLoading(true);
      }
    },
  };
};
