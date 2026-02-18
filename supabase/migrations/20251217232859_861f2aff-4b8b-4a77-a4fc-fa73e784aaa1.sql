-- Add rent_payment_id to reminders to track which payment a reminder is for
ALTER TABLE public.reminders 
ADD COLUMN rent_payment_id uuid REFERENCES public.rent_payments(id) ON DELETE CASCADE;

-- Add index for efficient queries
CREATE INDEX idx_reminders_rent_payment_id ON public.reminders(rent_payment_id);
CREATE INDEX idx_reminders_reminder_type ON public.reminders(reminder_type);

-- Add reminder_enabled field to tenants for opt-out capability
ALTER TABLE public.tenants 
ADD COLUMN reminder_enabled boolean DEFAULT true;

-- Create a table to track landlord reminder settings
CREATE TABLE public.reminder_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  landlord_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  auto_reminders_enabled boolean DEFAULT true,
  days_before_reminder integer DEFAULT 3,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.reminder_settings ENABLE ROW LEVEL SECURITY;

-- RLS policies for reminder_settings
CREATE POLICY "Landlords can manage their reminder settings"
ON public.reminder_settings
FOR ALL
USING (auth.uid() = landlord_id)
WITH CHECK (auth.uid() = landlord_id);

-- Add trigger for updated_at
CREATE TRIGGER update_reminder_settings_updated_at
BEFORE UPDATE ON public.reminder_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();