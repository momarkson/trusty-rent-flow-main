import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type Property = Tables<'properties'>;
type Tenant = Tables<'tenants'>;
type RentPayment = Tables<'rent_payments'>;
type MaintenanceRequest = Tables<'maintenance_requests'>;
type PropertyUnit = Tables<'property_units'>;
type Profile = Tables<'profiles'>;

interface TenantFullData {
  tenant: Tenant | null;
  property: Property | null;
  unit: PropertyUnit | null;
  landlord: Profile | null;
  payments: RentPayment[];
  maintenanceRequests: MaintenanceRequest[];
  nextPayment: RentPayment | null;
}

export const useTenantData = (userId: string | undefined) => {
  const [data, setData] = useState<TenantFullData>({
    tenant: null,
    property: null,
    unit: null,
    landlord: null,
    payments: [],
    maintenanceRequests: [],
    nextPayment: null,
  });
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

        // Find tenant record for this user
        const { data: tenantData, error: tenantError } = await supabase
          .from('tenants')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        if (tenantError) throw tenantError;

        if (!tenantData) {
          setData({
            tenant: null,
            property: null,
            unit: null,
            landlord: null,
            payments: [],
            maintenanceRequests: [],
            nextPayment: null,
          });
          setLoading(false);
          return;
        }

        // Fetch property
        const { data: propertyData, error: propertyError } = await supabase
          .from('properties')
          .select('*')
          .eq('id', tenantData.property_id)
          .maybeSingle();

        if (propertyError) throw propertyError;

        // Fetch unit if exists
        let unitData = null;
        if (tenantData.unit_id) {
          const { data: unit, error: unitError } = await supabase
            .from('property_units')
            .select('*')
            .eq('id', tenantData.unit_id)
            .maybeSingle();

          if (unitError) throw unitError;
          unitData = unit;
        }

        // Fetch landlord profile
        const { data: landlordData, error: landlordError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', tenantData.landlord_id)
          .maybeSingle();

        if (landlordError) throw landlordError;

        // Fetch payments for this tenant
        const { data: paymentsData, error: paymentsError } = await supabase
          .from('rent_payments')
          .select('*')
          .eq('tenant_id', tenantData.id)
          .order('due_date', { ascending: false });

        if (paymentsError) throw paymentsError;

        // Find next/current payment (pending or overdue)
        const nextPayment = (paymentsData || []).find(
          p => p.status === 'pending' || p.status === 'overdue'
        ) || null;

        // Fetch maintenance requests for this tenant
        const { data: maintenanceData, error: maintenanceError } = await supabase
          .from('maintenance_requests')
          .select('*')
          .eq('tenant_id', tenantData.id)
          .order('created_at', { ascending: false });

        if (maintenanceError) throw maintenanceError;

        setData({
          tenant: tenantData,
          property: propertyData,
          unit: unitData,
          landlord: landlordData,
          payments: paymentsData || [],
          maintenanceRequests: maintenanceData || [],
          nextPayment,
        });

      } catch (err) {
        console.error('Error fetching tenant data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  return {
    ...data,
    loading,
    error,
  };
};
