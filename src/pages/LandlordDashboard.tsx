import React, { useState } from 'react';
import { 
  Bell, Search, Plus, ArrowRight, ChevronRight, MoreVertical,
  Building2, Users, Wallet, AlertTriangle, Wrench, TrendingUp,
  Send, Download, Calendar, Filter, Eye, Phone, MessageSquare,
  Settings, HelpCircle, LogOut, Moon, Shield, Star, Share2,
  CreditCard, X, Copy, Clock, CheckCircle2, FileText, Camera,
  ChevronLeft, ArrowLeft, Loader2
} from 'lucide-react';
import { MobileShell, MobileHeader, MobileContent } from '@/components/MobileShell';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { useLandlordData } from '@/hooks/useLandlordData';

interface LandlordDashboardProps {
  onSignOut?: () => void;
}

export const LandlordDashboard: React.FC<LandlordDashboardProps> = ({ onSignOut }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [showAddTenantModal, setShowAddTenantModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showTenantListScreen, setShowTenantListScreen] = useState(false);
  const [showPropertiesScreen, setShowPropertiesScreen] = useState(false);
  const [showMaintenanceScreen, setShowMaintenanceScreen] = useState(false);
  const [showSettingsScreen, setShowSettingsScreen] = useState(false);
  const [showChatScreen, setShowChatScreen] = useState<string | null>(null);
  const [showReceivedTenantsScreen, setShowReceivedTenantsScreen] = useState(false);
  const [showOverdueTenantsScreen, setShowOverdueTenantsScreen] = useState(false);

  const { user, profile } = useAuth();
  const { tenants, maintenanceRequests, payments, properties, stats, loading } = useLandlordData(user?.id);

  // Transform data for display
  const displayTenants = tenants.map(t => {
    const latestPayment = t.latest_payment;
    let status = 'upcoming';
    if (latestPayment) {
      if (latestPayment.status === 'paid') status = 'paid';
      else if (latestPayment.status === 'overdue') status = 'overdue';
      else if (latestPayment.status === 'partial') status = 'partial';
    }
    return {
      id: t.id,
      name: t.full_name,
      unit: t.unit_name || 'No unit',
      property: t.property_name || 'Unknown',
      amount: latestPayment ? Number(latestPayment.amount) : 0,
      dueDate: latestPayment ? new Date(latestPayment.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-',
      status,
      score: t.trust_score || 1000,
      avatar: null,
    };
  });

  const displayMaintenance = maintenanceRequests.map(m => ({
    id: m.id,
    title: m.title,
    tenant: m.tenant_name || 'Unknown',
    unit: m.unit_name || 'Unknown',
    urgency: m.urgency || 'medium',
    status: m.status || 'pending',
    date: new Date(m.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    category: m.category,
  }));

  const renderContent = () => {
    if (loading) {
      return (
        <MobileContent className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </MobileContent>
      );
    }

    if (showTenantListScreen) return <TenantListScreen tenants={displayTenants} onBack={() => setShowTenantListScreen(false)} onAddTenant={() => setShowAddTenantModal(true)} />;
    if (showPropertiesScreen) return <PropertiesScreen properties={properties} onBack={() => setShowPropertiesScreen(false)} onAddProperty={() => setShowAddPropertyModal(true)} />;
    if (showMaintenanceScreen) return <MaintenanceScreen requests={displayMaintenance} onBack={() => setShowMaintenanceScreen(false)} />;
    if (showSettingsScreen) return <SettingsScreen onBack={() => setShowSettingsScreen(false)} />;
    if (showChatScreen) return <ChatScreen contact={showChatScreen} onBack={() => setShowChatScreen(null)} />;
    if (showReceivedTenantsScreen) return <ReceivedTenantsScreen tenants={displayTenants.filter(t => t.status === 'paid')} onBack={() => setShowReceivedTenantsScreen(false)} />;
    if (showOverdueTenantsScreen) return <OverdueTenantsScreen tenants={displayTenants.filter(t => t.status === 'overdue')} onBack={() => setShowOverdueTenantsScreen(false)} />;

    switch (activeTab) {
      case 'home': return <HomeTab 
        profile={profile}
        tenants={displayTenants}
        maintenanceRequests={displayMaintenance}
        stats={stats}
        onAddProperty={() => setShowAddPropertyModal(true)} 
        onAddTenant={() => setShowAddTenantModal(true)}
        onWithdraw={() => setShowWithdrawModal(true)}
        onViewMaintenance={() => setShowMaintenanceScreen(true)}
        onViewReceived={() => setShowReceivedTenantsScreen(true)}
        onViewOverdue={() => setShowOverdueTenantsScreen(true)}
      />;
      case 'messages': return <MessagesTab tenants={displayTenants} onOpenChat={(name) => setShowChatScreen(name)} />;
      case 'finance': return <FinanceTab stats={stats} payments={payments} onWithdraw={() => setShowWithdrawModal(true)} />;
      case 'reminders': return <RemindersTab />;
      case 'more': return <MoreTab 
        onTenantList={() => setShowTenantListScreen(true)}
        onProperties={() => setShowPropertiesScreen(true)}
        onMaintenance={() => setShowMaintenanceScreen(true)}
        onSettings={() => setShowSettingsScreen(true)}
      />;
      default: return <HomeTab 
        profile={profile}
        tenants={displayTenants}
        maintenanceRequests={displayMaintenance}
        stats={stats}
        onAddProperty={() => setShowAddPropertyModal(true)} 
        onAddTenant={() => setShowAddTenantModal(true)}
        onWithdraw={() => setShowWithdrawModal(true)}
        onViewMaintenance={() => setShowMaintenanceScreen(true)}
        onViewReceived={() => setShowReceivedTenantsScreen(true)}
        onViewOverdue={() => setShowOverdueTenantsScreen(true)}
      />;
    }
  };

  return (
    <MobileShell>
      {renderContent()}
      {!showTenantListScreen && !showPropertiesScreen && !showMaintenanceScreen && !showSettingsScreen && !showChatScreen && !showReceivedTenantsScreen && !showOverdueTenantsScreen && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} userType="landlord" />
      )}
      
      {/* Modals */}
      {showAddPropertyModal && <AddPropertyModal onClose={() => setShowAddPropertyModal(false)} />}
      {showAddTenantModal && <AddTenantModal onClose={() => setShowAddTenantModal(false)} properties={properties} />}
      {showWithdrawModal && <WithdrawModal onClose={() => setShowWithdrawModal(false)} />}
    </MobileShell>
  );
};

// Types
interface DisplayTenant {
  id: string;
  name: string;
  unit: string;
  property: string;
  amount: number;
  dueDate: string;
  status: string;
  score: number;
  avatar: any;
}

interface DisplayMaintenance {
  id: string;
  title: string;
  tenant: string;
  unit: string;
  urgency: string;
  status: string;
  date: string;
  category: string;
}

interface Stats {
  totalExpectedRent: number;
  totalReceivedRent: number;
  totalOverdueRent: number;
  totalProperties: number;
  totalUnits: number;
  totalTenants: number;
  pendingMaintenance: number;
}

// HOME TAB
interface HomeTabProps {
  profile: any;
  tenants: DisplayTenant[];
  maintenanceRequests: DisplayMaintenance[];
  stats: Stats;
  onAddProperty: () => void;
  onAddTenant: () => void;
  onWithdraw: () => void;
  onViewMaintenance: () => void;
  onViewReceived: () => void;
  onViewOverdue: () => void;
}

const HomeTab: React.FC<HomeTabProps> = ({ 
  profile, tenants, maintenanceRequests, stats, 
  onAddProperty, onAddTenant, onWithdraw, onViewMaintenance, onViewReceived, onViewOverdue 
}) => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTenants = statusFilter === 'all' 
    ? tenants 
    : tenants.filter(t => t.status === statusFilter);

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
    return `₦${amount.toLocaleString()}`;
  };

  const firstName = profile?.full_name?.split(' ')[0] || 'User';
  const initials = profile?.full_name?.split(' ').map((n: string) => n[0]).join('').slice(0, 2) || 'U';

  return (
    <>
      <MobileHeader variant="primary" className="pb-6 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-foreground/20 rounded-xl overflow-hidden">
            <div className="w-full h-full bg-secondary flex items-center justify-center text-primary-foreground font-bold">
              {initials}
            </div>
          </div>
          <div>
            <p className="text-primary-foreground/70 text-xs">Good morning</p>
            <h1 className="text-primary-foreground font-bold text-lg">{firstName}</h1>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10">
            <Search size={20} />
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10 relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
          </Button>
        </div>
      </MobileHeader>

      <MobileContent className="-mt-3">
        {/* Revenue Card */}
        <div className="bg-card rounded-2xl shadow-elevated p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground">Total Rent Income</p>
              <p className="text-2xl font-bold text-foreground">{formatAmount(stats.totalReceivedRent)}</p>
            </div>
            <Button onClick={onWithdraw} size="sm">
              Withdraw
            </Button>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <TrendingUp size={14} className="text-success" />
            <span className="text-success font-medium">{stats.totalTenants} tenants</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-card rounded-xl p-3 shadow-soft border border-border">
            <p className="text-[10px] text-muted-foreground mb-1">Expected</p>
            <p className="text-lg font-bold text-foreground">{formatAmount(stats.totalExpectedRent)}</p>
            <div className="flex items-center gap-1 mt-1">
              <Calendar size={10} className="text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">This month</span>
            </div>
          </div>
          <button onClick={onViewReceived} className="bg-success/10 rounded-xl p-3 text-left border border-success/20">
            <p className="text-[10px] text-success mb-1">Received</p>
            <p className="text-lg font-bold text-success">{formatAmount(stats.totalReceivedRent)}</p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowRight size={10} className="text-success" />
              <span className="text-[10px] text-success">View all</span>
            </div>
          </button>
          <button onClick={onViewOverdue} className="bg-destructive/10 rounded-xl p-3 text-left border border-destructive/20">
            <p className="text-[10px] text-destructive mb-1">Overdue</p>
            <p className="text-lg font-bold text-destructive">{formatAmount(stats.totalOverdueRent)}</p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowRight size={10} className="text-destructive" />
              <span className="text-[10px] text-destructive">View all</span>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3 mb-4">
          <Button onClick={onAddProperty} className="flex-1">
            <Plus size={18} />
            Add Property
          </Button>
          <Button onClick={onAddTenant} variant="outline" className="flex-1">
            <Users size={18} />
            Add Tenant
          </Button>
        </div>

        {/* Maintenance Alert */}
        {maintenanceRequests.length > 0 && (
          <button onClick={onViewMaintenance} className="w-full bg-warning/10 border border-warning/20 rounded-xl p-3 mb-4 text-left flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center shrink-0">
              <Wrench size={20} className="text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm">{maintenanceRequests.length} Maintenance Requests</p>
              <p className="text-xs text-muted-foreground truncate">
                {maintenanceRequests[0]?.title} - {maintenanceRequests[0]?.tenant}
              </p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground shrink-0" />
          </button>
        )}

        {/* Tenants List */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Tenants</h2>
            <div className="flex items-center gap-2">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs bg-muted rounded-lg px-2 py-1.5 border-0 outline-none"
              >
                <option value="all">All</option>
                <option value="overdue">Overdue</option>
                <option value="paid">Paid</option>
                <option value="upcoming">Upcoming</option>
              </select>
            </div>
          </div>

          {filteredTenants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users size={32} className="mx-auto mb-2 opacity-50" />
              <p>No tenants yet</p>
              <Button variant="link" onClick={onAddTenant} className="mt-2">Add your first tenant</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTenants.map((tenant) => (
                <TenantListItem key={tenant.id} tenant={tenant} />
              ))}
            </div>
          )}
        </div>
      </MobileContent>
    </>
  );
};

const TenantListItem: React.FC<{ tenant: DisplayTenant }> = ({ tenant }) => {
  const statusConfig = {
    paid: { label: 'Paid', color: 'bg-success/10 text-success border-success/20' },
    overdue: { label: 'Overdue', color: 'bg-destructive/10 text-destructive border-destructive/20' },
    upcoming: { label: 'Due Soon', color: 'bg-warning/10 text-warning border-warning/20' },
    partial: { label: 'Partial', color: 'bg-accent/10 text-accent border-accent/20' },
  };

  const scoreConfig = {
    high: { color: 'bg-success', label: 'Excellent' },
    medium: { color: 'bg-warning', label: 'Fair' },
    low: { color: 'bg-destructive', label: 'At Risk' },
  };

  const scoreLevel = tenant.score >= 700 ? 'high' : tenant.score >= 400 ? 'medium' : 'low';
  const status = statusConfig[tenant.status as keyof typeof statusConfig] || statusConfig.upcoming;

  return (
    <div className="bg-card rounded-xl p-3 shadow-soft border border-border">
      <div className="flex items-start gap-3">
        <div className="relative">
          <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              {tenant.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>
          </div>
          <div className={cn("absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card", scoreConfig[scoreLevel].color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <h3 className="font-semibold text-foreground text-sm truncate">{tenant.name}</h3>
            <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium border", status.color)}>
              {status.label}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{tenant.unit} • {tenant.property}</p>
          <div className="flex items-center justify-between mt-2">
            <div>
              <p className="text-xs text-muted-foreground">Amount Due</p>
              <p className="font-bold text-foreground">₦{tenant.amount.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Due Date</p>
              <p className="font-medium text-foreground text-sm">{tenant.dueDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// MESSAGES TAB
const MessagesTab: React.FC<{ tenants: DisplayTenant[]; onOpenChat: (name: string) => void }> = ({ tenants, onOpenChat }) => {
  const messages = tenants.slice(0, 5).map((t, idx) => ({
    id: t.id,
    name: t.name,
    message: idx === 0 ? 'Thank you for the quick response' : idx === 1 ? 'I will make the payment by Friday' : 'The issue has been resolved',
    time: idx === 0 ? '2m ago' : idx === 1 ? '1h ago' : '3h ago',
    unread: idx < 2,
  }));

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Messages</h1>
        <Button variant="ghost" size="icon">
          <Search size={20} />
        </Button>
      </MobileHeader>
      <MobileContent>
        <div className="bg-warning/10 border border-warning/20 rounded-xl p-3 mb-4">
          <p className="text-xs text-warning-foreground">
            <AlertTriangle size={12} className="inline mr-1" />
            Bank account details sent outside Kiatake virtual account will incur charges.
          </p>
        </div>

        {messages.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
            <p>No messages yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map((msg) => (
              <button 
                key={msg.id} 
                onClick={() => onOpenChat(msg.name)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                  <span className="text-primary-foreground font-bold text-sm">
                    {msg.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="font-semibold text-foreground text-sm">{msg.name}</h3>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{msg.message}</p>
                </div>
                {msg.unread && <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />}
              </button>
            ))}
          </div>
        )}
      </MobileContent>
    </>
  );
};

// CHAT SCREEN
const ChatScreen: React.FC<{ contact: string; onBack: () => void }> = ({ contact, onBack }) => {
  const [message, setMessage] = useState('');

  return (
    <>
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              {contact.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h1 className="font-bold text-foreground">{contact}</h1>
            <p className="text-xs text-muted-foreground">Tenant</p>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <Phone size={20} />
        </Button>
      </MobileHeader>
      <MobileContent className="flex flex-col">
        <div className="flex-1 space-y-3 pb-4">
          <div className="flex justify-start">
            <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%]">
              <p className="text-sm text-foreground">Thank you for the quick response on the AC repair!</p>
              <p className="text-xs text-muted-foreground mt-1">2:30 PM</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-primary rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
              <p className="text-sm text-primary-foreground">You're welcome! Let me know if you have any other issues.</p>
              <p className="text-xs text-primary-foreground/70 mt-1">2:32 PM</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 pt-4 border-t border-border">
          <Button variant="ghost" size="icon">
            <Camera size={20} />
          </Button>
          <Input 
            placeholder="Type a message..." 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1"
          />
          <Button size="icon">
            <Send size={18} />
          </Button>
        </div>
      </MobileContent>
    </>
  );
};

// FINANCE TAB
interface FinanceTabProps {
  stats: Stats;
  payments: any[];
  onWithdraw: () => void;
}

const FinanceTab: React.FC<FinanceTabProps> = ({ stats, payments, onWithdraw }) => {
  const formatAmount = (amount: number) => {
    if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `₦${(amount / 1000).toFixed(0)}K`;
    return `₦${amount.toLocaleString()}`;
  };

  const recentPayments = payments.slice(0, 5).map(p => ({
    name: 'Tenant Payment',
    type: 'Rent',
    amount: Number(p.amount),
    date: new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    status: p.status || 'pending',
  }));

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Finance</h1>
        <Button variant="ghost" size="icon">
          <MoreVertical size={20} />
        </Button>
      </MobileHeader>
      <MobileContent>
        {/* Virtual Account Card */}
        <div className="bg-primary rounded-2xl p-4 mb-4 text-primary-foreground">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-primary-foreground/70 text-xs">Total Rent Income</p>
              <p className="text-3xl font-bold">{formatAmount(stats.totalReceivedRent)}</p>
            </div>
            <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center">
              <Wallet size={24} />
            </div>
          </div>
          <div className="bg-primary-foreground/10 rounded-xl p-3 mb-3">
            <p className="text-xs text-primary-foreground/70 mb-1">Virtual Account</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Kiatake MFB</p>
                <p className="text-lg font-bold">1234567890</p>
              </div>
              <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Copy size={18} />
              </Button>
            </div>
          </div>
          <Button onClick={onWithdraw} className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            Withdraw to Bank
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Expected This Month</p>
            <p className="text-xl font-bold text-foreground">{formatAmount(stats.totalExpectedRent)}</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Received</p>
            <p className="text-xl font-bold text-success">{formatAmount(stats.totalReceivedRent)}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <button className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Clock size={20} className="text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground">History</span>
          </button>
          <button className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-accent" />
            </div>
            <span className="text-xs font-medium text-foreground">P&L</span>
          </button>
          <button className="bg-card rounded-xl p-4 border border-border flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <CreditCard size={20} className="text-success" />
            </div>
            <span className="text-xs font-medium text-foreground">Accounts</span>
          </button>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Recent Transactions</h2>
            <Button variant="ghost" size="sm" className="text-primary">View All</Button>
          </div>
          {recentPayments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Wallet size={32} className="mx-auto mb-2 opacity-50" />
              <p>No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentPayments.map((tx, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    tx.amount > 0 ? "bg-success/10" : "bg-muted"
                  )}>
                    {tx.amount > 0 ? <TrendingUp size={18} className="text-success" /> : <Send size={18} className="text-muted-foreground" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm">{tx.name}</p>
                    <p className="text-xs text-muted-foreground">{tx.type} • {tx.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("font-bold", tx.amount > 0 ? "text-success" : "text-foreground")}>
                      {tx.amount > 0 ? '+' : ''}₦{Math.abs(tx.amount).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{tx.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </MobileContent>
    </>
  );
};

// REMINDERS TAB
const RemindersTab: React.FC = () => {
  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Reminders</h1>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm">
            <Search size={20} />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Filter size={20} />
          </Button>
        </div>
      </MobileHeader>
      <MobileContent>
        {/* Month/Year Filter */}
        <div className="flex gap-2 mb-4">
          <select className="flex-1 bg-card border border-border rounded-xl px-3 py-2 text-sm">
            <option>December 2024</option>
            <option>November 2024</option>
          </select>
        </div>

        {/* Reminder Cards */}
        <div className="space-y-3">
          {[
            { tenant: 'Emeka Nwachukwu', type: 'overdue', days: 17, sent: 5, read: true },
            { tenant: 'Tunde Bakare', type: 'upcoming', days: 5, sent: 1, read: false },
          ].map((reminder, idx) => (
            <div key={idx} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xs">
                      {reminder.tenant.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{reminder.tenant}</h3>
                    <p className="text-xs text-muted-foreground">
                      {reminder.type === 'overdue' ? `${reminder.days} days overdue` : `Due in ${reminder.days} days`}
                    </p>
                  </div>
                </div>
                <span className={cn(
                  "text-xs px-2 py-1 rounded-full font-medium",
                  reminder.type === 'overdue' ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
                )}>
                  {reminder.type === 'overdue' ? 'Overdue' : 'Upcoming'}
                </span>
              </div>

              <div className="bg-muted/50 rounded-lg p-3 mb-3 text-sm text-muted-foreground">
                <p className="mb-1 font-medium text-foreground">Last reminder sent:</p>
                <p className="italic">"Your rent payment of ₦750,000 is now {reminder.days} days overdue. Please make payment immediately to avoid additional charges."</p>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span>{reminder.sent} reminders sent</span>
                <span className="flex items-center gap-1">
                  {reminder.read ? (
                    <>
                      <CheckCircle2 size={12} className="text-success" />
                      <span className="text-success">Read</span>
                    </>
                  ) : (
                    <>
                      <Clock size={12} />
                      <span>Pending</span>
                    </>
                  )}
                </span>
              </div>

              <div className="flex gap-2">
                <Button variant="soft" size="sm" className="flex-1">
                  <Send size={14} />
                  Send Reminder
                </Button>
                <Button variant="soft-accent" size="sm">
                  <FileText size={14} />
                  Eviction
                </Button>
              </div>
            </div>
          ))}
        </div>
      </MobileContent>
    </>
  );
};

// MORE TAB (Settings)
interface MoreTabProps {
  onTenantList: () => void;
  onProperties: () => void;
  onMaintenance: () => void;
  onSettings: () => void;
}

const MoreTab: React.FC<MoreTabProps> = ({ onTenantList, onProperties, onMaintenance, onSettings }) => {
  const menuItems = [
    { icon: Users, label: 'Tenant List', badge: 18, onClick: onTenantList },
    { icon: Building2, label: 'Properties', badge: 5, onClick: onProperties },
    { icon: Wrench, label: 'Maintenance', badge: 2, onClick: onMaintenance },
    { icon: Clock, label: 'Transaction History', onClick: () => {} },
    { icon: Settings, label: 'Settings', onClick: onSettings },
    { icon: CreditCard, label: 'Payment Settings', onClick: () => {} },
    { icon: Shield, label: 'Security Centre', onClick: () => {} },
    { icon: Moon, label: 'Themes', onClick: () => {} },
    { icon: HelpCircle, label: 'Help & Support', onClick: () => {} },
    { icon: Star, label: 'Rate Us', onClick: () => {} },
    { icon: Share2, label: 'Refer a Landlord', onClick: () => {} },
  ];

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">More</h1>
      </MobileHeader>
      <MobileContent>
        {/* Profile Card */}
        <div className="bg-card rounded-2xl p-4 border border-border mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-2xl font-bold">OA</span>
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground text-lg">Oluwaseun Adeleke</h2>
              <p className="text-sm text-muted-foreground">Landlord Account</p>
              <Button variant="soft" size="sm" className="mt-2">Edit Profile</Button>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-1">
          {menuItems.map((item, idx) => (
            <button 
              key={idx} 
              onClick={item.onClick}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                <item.icon size={20} className="text-muted-foreground" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">{item.label}</span>
              {item.badge && (
                <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
              <ChevronRight size={18} className="text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-destructive/10 transition-colors mt-4">
          <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
            <LogOut size={20} className="text-destructive" />
          </div>
          <span className="flex-1 text-left font-medium text-destructive">Sign Out</span>
        </button>
      </MobileContent>
    </>
  );
};

// SUB-SCREENS
const TenantListScreen: React.FC<{ tenants: DisplayTenant[]; onBack: () => void; onAddTenant: () => void }> = ({ tenants, onBack, onAddTenant }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Tenant List</h1>
      </div>
      <Button size="sm" onClick={onAddTenant}>
        <Plus size={16} />
        Add
      </Button>
    </MobileHeader>
    <MobileContent>
      <Input placeholder="Search by name, unit, phone..." className="mb-4" />
      <div className="space-y-3">
        {tenants.map((tenant) => (
          <TenantListItem key={tenant.id} tenant={tenant} />
        ))}
      </div>
    </MobileContent>
  </>
);

const PropertiesScreen: React.FC<{ properties: any[]; onBack: () => void; onAddProperty: () => void }> = ({ properties, onBack, onAddProperty }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Properties</h1>
      </div>
      <Button size="sm" onClick={onAddProperty}>
        <Plus size={16} />
        Add
      </Button>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-3">
        {properties.map((property) => (
          <div key={property.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building2 size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{property.name}</h3>
                <p className="text-sm text-muted-foreground">{property.total_units} units • {property.location}</p>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

const MaintenanceScreen: React.FC<{ requests: DisplayMaintenance[]; onBack: () => void }> = ({ requests, onBack }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Maintenance</h1>
      </div>
      <Button variant="ghost" size="icon">
        <Filter size={20} />
      </Button>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-3">
        {requests.map((req) => (
          <div key={req.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">{req.title}</h3>
                <p className="text-sm text-muted-foreground">{req.tenant} • {req.unit}</p>
              </div>
              <span className={cn(
                "text-xs px-2 py-1 rounded-full font-medium",
                req.urgency === 'urgent' || req.urgency === 'high' ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
              )}>
                {req.urgency}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{req.date}</span>
              <span className={cn(
                "text-xs font-medium",
                req.status === 'pending' ? "text-primary" : "text-success"
              )}>
                {req.status === 'pending' ? 'New' : 'In Progress'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

const SettingsScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Settings</h1>
      </div>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-1">
        {[
          { icon: Bell, label: 'Notifications' },
          { icon: Shield, label: 'Privacy & Security' },
          { icon: Moon, label: 'Appearance' },
          { icon: HelpCircle, label: 'Help Center' },
          { icon: FileText, label: 'Terms of Service' },
        ].map((item, idx) => (
          <button key={idx} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
              <item.icon size={20} className="text-muted-foreground" />
            </div>
            <span className="flex-1 text-left font-medium text-foreground">{item.label}</span>
            <ChevronRight size={18} className="text-muted-foreground" />
          </button>
        ))}
      </div>
    </MobileContent>
  </>
);

const ReceivedTenantsScreen: React.FC<{ tenants: DisplayTenant[]; onBack: () => void }> = ({ tenants, onBack }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Payments Received</h1>
      </div>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-3">
        {tenants.map((tenant) => (
          <div key={tenant.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center">
                <CheckCircle2 size={20} className="text-success" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{tenant.name}</h3>
                <p className="text-sm text-muted-foreground">{tenant.unit} • {tenant.property}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-success">₦{tenant.amount.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{tenant.dueDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

const OverdueTenantsScreen: React.FC<{ tenants: DisplayTenant[]; onBack: () => void }> = ({ tenants, onBack }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Overdue Payments</h1>
      </div>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-3">
        {tenants.map((tenant) => (
          <div key={tenant.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertTriangle size={20} className="text-destructive" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{tenant.name}</h3>
                <p className="text-sm text-muted-foreground">{tenant.unit} • {tenant.property}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-destructive">₦{tenant.amount.toLocaleString()}</p>
                <p className="text-xs text-destructive">Overdue</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

// MODALS
const AddPropertyModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
          <h1 className="font-bold text-lg text-foreground">Add Property</h1>
        </div>
        <span className="text-sm text-muted-foreground">Step {step}/2</span>
      </MobileHeader>
      <MobileContent>
        {step === 1 ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Property Name</label>
              <Input placeholder="e.g. Lekki Phase 1 Apartments" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Location</label>
              <Input placeholder="Enter property address" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Number of Units</label>
              <Input type="number" placeholder="e.g. 10" />
            </div>
            <Button className="w-full mt-4" onClick={() => setStep(2)}>
              Next
              <ChevronRight size={18} />
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Unit Types</label>
              <select className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm">
                <option>1 Bedroom</option>
                <option>2 Bedroom</option>
                <option>3 Bedroom</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Rent Amount (₦)</label>
              <Input type="number" placeholder="e.g. 850000" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Payment Frequency</label>
              <select className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm">
                <option>Monthly</option>
                <option>Annual</option>
              </select>
            </div>
            <div className="flex gap-3 mt-4">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button className="flex-1" onClick={onClose}>Save Property</Button>
            </div>
          </div>
        )}
      </MobileContent>
    </div>
  );
};

const AddTenantModal: React.FC<{ onClose: () => void; properties?: any[] }> = ({ onClose, properties = [] }) => {
  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
          <h1 className="font-bold text-lg text-foreground">Add Tenant</h1>
        </div>
      </MobileHeader>
      <MobileContent>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Full Name</label>
            <Input placeholder="Enter tenant's full name" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
            <Input type="tel" placeholder="e.g. 08012345678" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
            <Input type="email" placeholder="tenant@email.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Property</label>
            <select className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm">
              {properties.length > 0 ? properties.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              )) : <option>No properties</option>}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Unit</label>
            <Input placeholder="e.g. Unit 1A" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Rent Amount (₦)</label>
            <Input type="number" placeholder="e.g. 850000" />
          </div>
          <Button className="w-full mt-4" onClick={onClose}>
            <Send size={18} />
            Invite Tenant
          </Button>
        </div>
      </MobileContent>
    </div>
  );
};

const WithdrawModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
          <h1 className="font-bold text-lg text-foreground">Withdraw</h1>
        </div>
      </MobileHeader>
      <MobileContent>
        {step === 1 ? (
          <div className="space-y-4">
            <div className="bg-primary/10 rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
              <p className="text-3xl font-bold text-primary">₦24,500,000</p>
              <p className="text-xs text-muted-foreground mt-2">Min: ₦1,000 • Max: ₦10,000,000</p>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Amount (₦)</label>
              <Input type="number" placeholder="Enter amount" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Bank Account</label>
              <select className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm">
                <option>GTBank - 0123456789</option>
                <option>First Bank - 9876543210</option>
              </select>
            </div>
            <Button className="w-full mt-4" onClick={() => setStep(2)}>
              Continue
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center py-6">
              <p className="text-sm text-muted-foreground mb-2">Enter your transaction PIN</p>
              <div className="flex justify-center gap-3">
                {[1,2,3,4].map(i => (
                  <Input key={i} className="w-14 h-14 text-center text-2xl" maxLength={1} />
                ))}
              </div>
            </div>
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold">₦5,000,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span className="font-medium">GTBank - 0123456789</span>
              </div>
            </div>
            <Button className="w-full" onClick={onClose}>
              Confirm Withdrawal
            </Button>
          </div>
        )}
      </MobileContent>
    </div>
  );
};