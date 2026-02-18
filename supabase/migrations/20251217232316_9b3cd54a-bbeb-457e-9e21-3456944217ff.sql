-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  email TEXT,
  account_type TEXT NOT NULL CHECK (account_type IN ('landlord', 'tenant', 'manager')),
  avatar_url TEXT,
  bank_name TEXT,
  account_number TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create properties table
CREATE TABLE public.properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  total_units INTEGER NOT NULL DEFAULT 1,
  property_type TEXT DEFAULT 'residential',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create property units table
CREATE TABLE public.property_units (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  unit_name TEXT NOT NULL,
  unit_type TEXT DEFAULT '2 Bedroom',
  rent_amount DECIMAL(12,2) NOT NULL,
  payment_frequency TEXT DEFAULT 'annual' CHECK (payment_frequency IN ('monthly', 'annual')),
  is_occupied BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create tenants table
CREATE TABLE public.tenants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  landlord_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  unit_id UUID REFERENCES public.property_units(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  trust_score INTEGER DEFAULT 1000,
  move_in_date DATE,
  move_out_date DATE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'evicted')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create rent payments table
CREATE TABLE public.rent_payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  amount DECIMAL(12,2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'partial', 'overdue')),
  payment_method TEXT,
  transaction_ref TEXT,
  receipt_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create maintenance requests table
CREATE TABLE public.maintenance_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  urgency TEXT DEFAULT 'medium' CHECK (urgency IN ('low', 'medium', 'high', 'urgent')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed', 'cancelled')),
  estimated_cost DECIMAL(10,2),
  actual_cost DECIMAL(10,2),
  before_photos TEXT[],
  after_photos TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create reminders table
CREATE TABLE public.reminders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  landlord_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  reminder_type TEXT NOT NULL CHECK (reminder_type IN ('rent_due', 'overdue', 'eviction')),
  message TEXT NOT NULL,
  sent_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rent_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Properties policies (landlords and managers can manage properties)
CREATE POLICY "Landlords can view their properties" ON public.properties FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Landlords can create properties" ON public.properties FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Landlords can update their properties" ON public.properties FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Landlords can delete their properties" ON public.properties FOR DELETE USING (auth.uid() = owner_id);

-- Property units policies
CREATE POLICY "View units of owned properties" ON public.property_units FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));
CREATE POLICY "Create units for owned properties" ON public.property_units FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));
CREATE POLICY "Update units of owned properties" ON public.property_units FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));
CREATE POLICY "Delete units of owned properties" ON public.property_units FOR DELETE 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));

-- Tenants policies
CREATE POLICY "Landlords can view their tenants" ON public.tenants FOR SELECT USING (auth.uid() = landlord_id OR auth.uid() = user_id);
CREATE POLICY "Landlords can create tenants" ON public.tenants FOR INSERT WITH CHECK (auth.uid() = landlord_id);
CREATE POLICY "Landlords can update tenants" ON public.tenants FOR UPDATE USING (auth.uid() = landlord_id);
CREATE POLICY "Landlords can delete tenants" ON public.tenants FOR DELETE USING (auth.uid() = landlord_id);

-- Rent payments policies
CREATE POLICY "View payments for owned properties" ON public.rent_payments FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.tenants WHERE id = tenant_id AND user_id = auth.uid()));
CREATE POLICY "Create payments for owned properties" ON public.rent_payments FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.tenants WHERE id = tenant_id AND user_id = auth.uid()));
CREATE POLICY "Update payments for owned properties" ON public.rent_payments FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));

-- Maintenance requests policies
CREATE POLICY "View maintenance for owned properties or tenant" ON public.maintenance_requests FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.tenants WHERE id = tenant_id AND user_id = auth.uid()));
CREATE POLICY "Create maintenance requests" ON public.maintenance_requests FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.tenants WHERE id = tenant_id AND (user_id = auth.uid() OR landlord_id = auth.uid())));
CREATE POLICY "Update maintenance requests" ON public.maintenance_requests FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM public.properties WHERE id = property_id AND owner_id = auth.uid()));

-- Reminders policies
CREATE POLICY "Landlords can manage reminders" ON public.reminders FOR ALL USING (auth.uid() = landlord_id);
CREATE POLICY "Tenants can view their reminders" ON public.reminders FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.tenants WHERE id = tenant_id AND user_id = auth.uid()));

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, account_type)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'account_type', 'tenant')
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add update triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON public.properties FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_tenants_updated_at BEFORE UPDATE ON public.tenants FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_maintenance_updated_at BEFORE UPDATE ON public.maintenance_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();