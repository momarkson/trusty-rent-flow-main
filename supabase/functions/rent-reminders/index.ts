import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface RentPayment {
  id: string;
  tenant_id: string;
  property_id: string;
  amount: number;
  due_date: string;
  status: string;
  tenant: {
    id: string;
    full_name: string;
    trust_score: number;
    landlord_id: string;
    reminder_enabled: boolean;
  };
  property: {
    name: string;
    location: string;
  };
}

interface ReminderType {
  type: string;
  daysFromDue: number;
  tone: 'gentle' | 'firm' | 'strong' | 'urgent';
}

const REMINDER_SCHEDULE: ReminderType[] = [
  { type: '3_days_before', daysFromDue: -3, tone: 'gentle' },
  { type: 'on_due_date', daysFromDue: 0, tone: 'gentle' },
  { type: '7_days_late', daysFromDue: 7, tone: 'firm' },
  { type: '14_days_late', daysFromDue: 14, tone: 'strong' },
  { type: '30_days_late', daysFromDue: 30, tone: 'urgent' },
];

async function generateReminderMessage(
  tenant: { full_name: string; trust_score: number },
  payment: { amount: number; due_date: string },
  property: { name: string },
  reminderType: ReminderType
): Promise<string> {
  const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
  
  if (!LOVABLE_API_KEY) {
    // Fallback to template messages if AI is not available
    return getFallbackMessage(tenant, payment, property, reminderType);
  }

  const trustLevel = tenant.trust_score >= 700 ? 'good' : tenant.trust_score >= 400 ? 'moderate' : 'poor';
  
  const prompt = `Generate a ${reminderType.tone} rent reminder message for a tenant.

Context:
- Tenant name: ${tenant.full_name}
- Property: ${property.name}
- Rent amount: ₦${payment.amount.toLocaleString()}
- Due date: ${new Date(payment.due_date).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}
- Reminder type: ${reminderType.type.replace(/_/g, ' ')}
- Tenant payment history: ${trustLevel} (trust score: ${tenant.trust_score}/1000)

Guidelines:
- Be professional and respectful
- For "gentle" tone: Friendly reminder, appreciative
- For "firm" tone: Clear about expectations, mention consequences
- For "strong" tone: Serious, mention late fees and potential actions
- For "urgent" tone: Final notice, mention legal implications
- Include the specific amount and due date
- Keep it concise (2-3 sentences max)
- Use Nigerian English style
- Do not include greeting or signature

Generate only the message body:`;

  try {
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are a professional property management assistant that writes clear, culturally appropriate rent reminders for Nigerian tenants.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 200,
      }),
    });

    if (!response.ok) {
      console.error('AI API error:', response.status);
      return getFallbackMessage(tenant, payment, property, reminderType);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || getFallbackMessage(tenant, payment, property, reminderType);
  } catch (error) {
    console.error('Error generating AI message:', error);
    return getFallbackMessage(tenant, payment, property, reminderType);
  }
}

function getFallbackMessage(
  tenant: { full_name: string },
  payment: { amount: number; due_date: string },
  property: { name: string },
  reminderType: ReminderType
): string {
  const amount = `₦${payment.amount.toLocaleString()}`;
  const dueDate = new Date(payment.due_date).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' });

  const messages: Record<string, string> = {
    '3_days_before': `Dear ${tenant.full_name}, this is a friendly reminder that your rent payment of ${amount} for ${property.name} is due on ${dueDate}. Please ensure timely payment.`,
    'on_due_date': `Dear ${tenant.full_name}, your rent payment of ${amount} for ${property.name} is due today (${dueDate}). Kindly make your payment to avoid any late fees.`,
    '7_days_late': `Dear ${tenant.full_name}, your rent payment of ${amount} for ${property.name} was due on ${dueDate} and is now 7 days overdue. Please make payment immediately to avoid additional charges.`,
    '14_days_late': `Dear ${tenant.full_name}, your rent payment of ${amount} for ${property.name} is now 14 days overdue. Late fees may apply. Please contact us immediately to discuss payment arrangements.`,
    '30_days_late': `FINAL NOTICE: Dear ${tenant.full_name}, your rent payment of ${amount} for ${property.name} is 30 days overdue. Immediate payment is required to avoid legal action. Contact us urgently.`,
  };

  return messages[reminderType.type] || messages['on_due_date'];
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    console.log('Running rent reminder check for:', today.toISOString());

    // Get all pending rent payments with tenant and property info
    const { data: payments, error: paymentsError } = await supabase
      .from('rent_payments')
      .select(`
        id,
        tenant_id,
        property_id,
        amount,
        due_date,
        status,
        tenant:tenants!rent_payments_tenant_id_fkey (
          id,
          full_name,
          trust_score,
          landlord_id,
          reminder_enabled
        ),
        property:properties!rent_payments_property_id_fkey (
          name,
          location
        )
      `)
      .eq('status', 'pending');

    if (paymentsError) {
      console.error('Error fetching payments:', paymentsError);
      throw paymentsError;
    }

    console.log(`Found ${payments?.length || 0} pending payments to check`);

    const remindersCreated: string[] = [];

    for (const payment of (payments || []) as unknown as RentPayment[]) {
      // Skip if tenant has reminders disabled
      if (!payment.tenant?.reminder_enabled) {
        console.log(`Skipping payment ${payment.id}: tenant reminders disabled`);
        continue;
      }

      // Check landlord's reminder settings
      const { data: settings } = await supabase
        .from('reminder_settings')
        .select('auto_reminders_enabled')
        .eq('landlord_id', payment.tenant.landlord_id)
        .single();

      if (settings && !settings.auto_reminders_enabled) {
        console.log(`Skipping payment ${payment.id}: landlord auto-reminders disabled`);
        continue;
      }

      const dueDate = new Date(payment.due_date);
      dueDate.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));

      // Find which reminder should be sent based on days difference
      for (const reminderType of REMINDER_SCHEDULE) {
        if (daysDiff === reminderType.daysFromDue) {
          // Check if this reminder was already sent
          const { data: existingReminder } = await supabase
            .from('reminders')
            .select('id')
            .eq('rent_payment_id', payment.id)
            .eq('reminder_type', reminderType.type)
            .single();

          if (existingReminder) {
            console.log(`Reminder ${reminderType.type} already sent for payment ${payment.id}`);
            continue;
          }

          // Generate AI-powered message
          const message = await generateReminderMessage(
            payment.tenant,
            payment,
            payment.property,
            reminderType
          );

          // Create the reminder
          const { error: insertError } = await supabase
            .from('reminders')
            .insert({
              tenant_id: payment.tenant_id,
              landlord_id: payment.tenant.landlord_id,
              rent_payment_id: payment.id,
              reminder_type: reminderType.type,
              message,
              sent_at: new Date().toISOString(),
            });

          if (insertError) {
            console.error(`Error creating reminder for payment ${payment.id}:`, insertError);
          } else {
            console.log(`Created ${reminderType.type} reminder for payment ${payment.id}`);
            remindersCreated.push(`${reminderType.type} for ${payment.tenant.full_name}`);
          }
        }
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Processed ${payments?.length || 0} payments`,
        remindersCreated,
        timestamp: new Date().toISOString(),
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in rent-reminders function:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
