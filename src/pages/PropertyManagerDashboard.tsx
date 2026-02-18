import React, { useState } from 'react';
import { 
  Bell, Search, Plus, ArrowRight, ChevronRight, MoreVertical, Filter,
  Building2, Users, Wallet, AlertTriangle, Wrench, TrendingUp, TrendingDown,
  Send, Download, Calendar, Eye, Phone, MessageSquare, FileText, Receipt,
  Settings, HelpCircle, LogOut, Moon, Shield, Star, Share2, BarChart3,
  CreditCard, Copy, Clock, CheckCircle2, X, ChevronLeft, PieChart,
  Home, List, UserCog, ClipboardList, DollarSign, AlertCircle
} from 'lucide-react';
import { MobileShell, MobileHeader, MobileContent } from '@/components/MobileShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { cn } from '@/lib/utils';

// Mock data for PM
const mockProperties = [
  { id: '1', name: 'Lekki Phase 1 Apartments', address: '25 Admiralty Way', units: 12, occupied: 10, collected: 8500000, expected: 10000000, maintenance: 2 },
  { id: '2', name: 'Victoria Island Complex', address: '14 Adeola Odeku St', units: 8, occupied: 8, collected: 16000000, expected: 16000000, maintenance: 0 },
  { id: '3', name: 'Ikeja GRA Estate', address: '5 Joel Ogunnaike St', units: 6, occupied: 5, collected: 3200000, expected: 4000000, maintenance: 1 },
  { id: '4', name: 'Surulere Heights', address: '22 Adeniran Ogunsanya', units: 10, occupied: 7, collected: 2800000, expected: 4200000, maintenance: 3 },
];

const mockTenants = [
  { id: '1', name: 'Chioma Okonkwo', property: 'Lekki Phase 1', unit: '4A', rent: 850000, status: 'paid', dueDate: 'Jan 1', score: 920, phone: '+234 801 234 5678' },
  { id: '2', name: 'Emeka Nwachukwu', property: 'Lekki Phase 1', unit: '2B', rent: 750000, status: 'overdue', dueDate: 'Dec 1', score: 580, phone: '+234 802 345 6789' },
  { id: '3', name: 'Aisha Ibrahim', property: 'VI Complex', unit: '6C', rent: 2000000, status: 'upcoming', dueDate: 'Dec 15', score: 780, phone: '+234 803 456 7890' },
  { id: '4', name: 'Tunde Bakare', property: 'Lekki Phase 1', unit: '3A', rent: 650000, status: 'partial', dueDate: 'Dec 20', score: 650, phone: '+234 804 567 8901' },
  { id: '5', name: 'Ngozi Eze', property: 'Ikeja GRA', unit: '1B', rent: 800000, status: 'paid', dueDate: 'Jan 5', score: 890, phone: '+234 805 678 9012' },
  { id: '6', name: 'Kunle Adeyemi', property: 'Surulere Heights', unit: '5D', rent: 420000, status: 'overdue', dueDate: 'Nov 25', score: 320, phone: '+234 806 789 0123' },
];

const mockLedger = [
  { id: '1', tenant: 'Chioma Okonkwo', property: 'Lekki Phase 1', unit: '4A', amount: 850000, type: 'rent', date: 'Dec 17, 2024', status: 'completed', ref: 'TRX-2024-1201' },
  { id: '2', tenant: 'Ngozi Eze', property: 'Ikeja GRA', unit: '1B', amount: 800000, type: 'rent', date: 'Dec 16, 2024', status: 'completed', ref: 'TRX-2024-1200' },
  { id: '3', tenant: 'Tunde Bakare', property: 'Lekki Phase 1', unit: '3A', amount: 325000, type: 'partial', date: 'Dec 15, 2024', status: 'partial', ref: 'TRX-2024-1199' },
  { id: '4', tenant: 'Withdrawal', property: '-', unit: '-', amount: -5000000, type: 'withdrawal', date: 'Dec 14, 2024', status: 'completed', ref: 'WTH-2024-0052' },
  { id: '5', tenant: 'Aisha Ibrahim', property: 'VI Complex', unit: '6C', amount: 2000000, type: 'rent', date: 'Dec 10, 2024', status: 'completed', ref: 'TRX-2024-1150' },
];

const mockMaintenance = [
  { id: '1', title: 'AC Not Cooling', property: 'Lekki Phase 1', unit: '4A', tenant: 'Chioma Okonkwo', urgency: 'high', status: 'in-progress', date: '2 days ago', category: 'HVAC', cost: 45000 },
  { id: '2', title: 'Leaking Pipe', property: 'VI Complex', unit: '3B', tenant: 'Aisha Ibrahim', urgency: 'urgent', status: 'pending', date: '5 hours ago', category: 'Plumbing', cost: 25000 },
  { id: '3', title: 'Broken Window', property: 'Surulere Heights', unit: '2A', tenant: 'Kunle Adeyemi', urgency: 'low', status: 'pending', date: '1 day ago', category: 'Structural', cost: 15000 },
  { id: '4', title: 'Electrical Fault', property: 'Ikeja GRA', unit: '1B', tenant: 'Ngozi Eze', urgency: 'high', status: 'completed', date: '3 days ago', category: 'Electrical', cost: 35000 },
];

type PMTab = 'overview' | 'ledger' | 'tenants' | 'maintenance' | 'reports' | 'more';

interface PropertyManagerDashboardProps {
  onSignOut?: () => void;
}

export const PropertyManagerDashboard: React.FC<PropertyManagerDashboardProps> = ({ onSignOut }) => {
  const [activeTab, setActiveTab] = useState<PMTab>('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />;
      case 'ledger': return <LedgerTab />;
      case 'tenants': return <TenantsTab />;
      case 'maintenance': return <MaintenanceTab />;
      case 'reports': return <ReportsTab />;
      case 'more': return <PMMoreTab />;
      default: return <OverviewTab />;
    }
  };

  return (
    <MobileShell>
      {renderContent()}
      <PMBottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </MobileShell>
  );
};

// PM Bottom Navigation
const PMBottomNav: React.FC<{ activeTab: PMTab; onTabChange: (tab: PMTab) => void }> = ({ activeTab, onTabChange }) => {
  const items = [
    { icon: <Home size={20} />, label: 'Overview', id: 'overview' as PMTab },
    { icon: <ClipboardList size={20} />, label: 'Ledger', id: 'ledger' as PMTab },
    { icon: <Users size={20} />, label: 'Tenants', id: 'tenants' as PMTab },
    { icon: <Wrench size={20} />, label: 'Maintenance', id: 'maintenance' as PMTab, badge: 3 },
    { icon: <BarChart3 size={20} />, label: 'Reports', id: 'reports' as PMTab },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto">
      <div className="bg-card/95 backdrop-blur-xl border-t border-border px-1 py-2 shadow-elevated safe-bottom">
        <div className="flex items-center justify-around">
          {items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-300",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[9px] font-bold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={cn("text-[9px] font-medium", isActive && "font-semibold")}>{item.label}</span>
                {isActive && <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

// OVERVIEW TAB
const OverviewTab: React.FC = () => {
  const totalExpected = mockProperties.reduce((sum, p) => sum + p.expected, 0);
  const totalCollected = mockProperties.reduce((sum, p) => sum + p.collected, 0);
  const totalUnits = mockProperties.reduce((sum, p) => sum + p.units, 0);
  const totalOccupied = mockProperties.reduce((sum, p) => sum + p.occupied, 0);
  const totalMaintenance = mockProperties.reduce((sum, p) => sum + p.maintenance, 0);

  return (
    <>
      <MobileHeader variant="primary" className="pb-6 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
            <UserCog size={20} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-primary-foreground/70 text-xs">Property Manager</p>
            <h1 className="text-primary-foreground font-bold text-lg">Dashboard</h1>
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
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-card rounded-xl p-3 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 size={16} className="text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Properties</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{mockProperties.length}</p>
            <p className="text-xs text-muted-foreground">{totalUnits} total units</p>
          </div>
          <div className="bg-card rounded-xl p-3 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                <Users size={16} className="text-success" />
              </div>
              <span className="text-xs text-muted-foreground">Occupancy</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{totalOccupied}/{totalUnits}</p>
            <p className="text-xs text-success font-medium">{Math.round((totalOccupied / totalUnits) * 100)}% occupied</p>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="bg-card rounded-xl p-4 shadow-card border border-border mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground">Total Collections</p>
              <p className="text-2xl font-bold text-foreground">₦{(totalCollected / 1000000).toFixed(1)}M</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Expected</p>
              <p className="text-lg font-semibold text-foreground">₦{(totalExpected / 1000000).toFixed(1)}M</p>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
              style={{ width: `${(totalCollected / totalExpected) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-success font-medium">{Math.round((totalCollected / totalExpected) * 100)}% collected</span>
            <span className="text-destructive font-medium">₦{((totalExpected - totalCollected) / 1000000).toFixed(1)}M outstanding</span>
          </div>
        </div>

        {/* Alerts */}
        {totalMaintenance > 0 && (
          <button className="w-full bg-warning/10 border border-warning/20 rounded-xl p-3 mb-4 text-left flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center shrink-0">
              <Wrench size={20} className="text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm">{totalMaintenance} Pending Requests</p>
              <p className="text-xs text-muted-foreground">Across all properties</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground shrink-0" />
          </button>
        )}

        {/* Properties List */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Properties Overview</h2>
            <Button size="sm">
              <Plus size={14} />
              Add
            </Button>
          </div>
          <div className="space-y-3">
            {mockProperties.map((property) => (
              <PropertyOverviewCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </MobileContent>
    </>
  );
};

const PropertyOverviewCard: React.FC<{ property: typeof mockProperties[0] }> = ({ property }) => {
  const collectionRate = Math.round((property.collected / property.expected) * 100);
  const occupancyRate = Math.round((property.occupied / property.units) * 100);

  return (
    <div className="bg-card rounded-xl p-4 shadow-soft border border-border">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{property.name}</h3>
          <p className="text-xs text-muted-foreground truncate">{property.address}</p>
        </div>
        {property.maintenance > 0 && (
          <span className="bg-warning/10 text-warning text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
            <AlertCircle size={10} />
            {property.maintenance}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-muted/50 rounded-lg p-2">
          <p className="text-xs text-muted-foreground">Units</p>
          <p className="font-bold text-foreground">{property.occupied}/{property.units}</p>
          <p className={cn("text-[10px] font-medium", occupancyRate >= 80 ? "text-success" : "text-warning")}>
            {occupancyRate}%
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-2">
          <p className="text-xs text-muted-foreground">Collected</p>
          <p className="font-bold text-foreground">₦{(property.collected / 1000000).toFixed(1)}M</p>
          <p className={cn("text-[10px] font-medium", collectionRate >= 80 ? "text-success" : collectionRate >= 50 ? "text-warning" : "text-destructive")}>
            {collectionRate}%
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-2">
          <p className="text-xs text-muted-foreground">Expected</p>
          <p className="font-bold text-foreground">₦{(property.expected / 1000000).toFixed(1)}M</p>
        </div>
      </div>
    </div>
  );
};

// LEDGER TAB
const LedgerTab: React.FC = () => {
  const [filterType, setFilterType] = useState('all');

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Rent Ledger</h1>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm">
            <Search size={20} />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Download size={20} />
          </Button>
        </div>
      </MobileHeader>
      <MobileContent>
        {/* Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {['all', 'rent', 'partial', 'withdrawal'].map((type) => (
            <Button
              key={type}
              variant={filterType === type ? 'default' : 'soft'}
              size="sm"
              onClick={() => setFilterType(type)}
              className="capitalize whitespace-nowrap"
            >
              {type === 'all' ? 'All Transactions' : type}
            </Button>
          ))}
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-success/10 rounded-xl p-3 border border-success/20">
            <p className="text-xs text-muted-foreground mb-1">Total Inflow</p>
            <p className="text-xl font-bold text-success">+₦30.5M</p>
            <p className="text-[10px] text-muted-foreground">This month</p>
          </div>
          <div className="bg-muted rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Total Outflow</p>
            <p className="text-xl font-bold text-foreground">-₦5.0M</p>
            <p className="text-[10px] text-muted-foreground">Withdrawals</p>
          </div>
        </div>

        {/* Ledger Entries */}
        <div className="space-y-2">
          {mockLedger
            .filter(entry => filterType === 'all' || entry.type === filterType)
            .map((entry) => (
            <div key={entry.id} className="bg-card rounded-xl p-3 border border-border">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  entry.amount > 0 ? "bg-success/10" : "bg-muted"
                )}>
                  {entry.amount > 0 ? (
                    <TrendingUp size={18} className="text-success" />
                  ) : (
                    <TrendingDown size={18} className="text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">{entry.tenant}</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.property !== '-' && `${entry.property} • ${entry.unit} • `}{entry.date}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className={cn("font-bold", entry.amount > 0 ? "text-success" : "text-foreground")}>
                    {entry.amount > 0 ? '+' : ''}₦{Math.abs(entry.amount).toLocaleString()}
                  </p>
                  <p className={cn(
                    "text-[10px] font-medium capitalize",
                    entry.status === 'completed' ? "text-success" : "text-warning"
                  )}>
                    {entry.status}
                  </p>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-border flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">{entry.ref}</span>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-primary text-xs">
                  <Receipt size={12} className="mr-1" />
                  Receipt
                </Button>
              </div>
            </div>
          ))}
        </div>
      </MobileContent>
    </>
  );
};

// TENANTS TAB
const TenantsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [propertyFilter, setPropertyFilter] = useState('all');

  const filteredTenants = mockTenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.property.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.unit.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tenant.status === statusFilter;
    const matchesProperty = propertyFilter === 'all' || tenant.property.includes(propertyFilter);
    return matchesSearch && matchesStatus && matchesProperty;
  });

  const uniqueProperties = [...new Set(mockTenants.map(t => t.property))];

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Tenant Management</h1>
        <Button size="sm">
          <Plus size={14} />
          Add
        </Button>
      </MobileHeader>
      <MobileContent>
        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search by name, property, unit..."
            className="pl-10 h-10 rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex-1 text-xs bg-card border border-border rounded-lg px-2 py-2"
          >
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
            <option value="upcoming">Upcoming</option>
            <option value="partial">Partial</option>
          </select>
          <select 
            value={propertyFilter}
            onChange={(e) => setPropertyFilter(e.target.value)}
            className="flex-1 text-xs bg-card border border-border rounded-lg px-2 py-2"
          >
            <option value="all">All Properties</option>
            {uniqueProperties.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="bg-card rounded-lg p-2 text-center border border-border">
            <p className="text-lg font-bold text-foreground">{mockTenants.length}</p>
            <p className="text-[10px] text-muted-foreground">Total</p>
          </div>
          <div className="bg-success/10 rounded-lg p-2 text-center border border-success/20">
            <p className="text-lg font-bold text-success">{mockTenants.filter(t => t.status === 'paid').length}</p>
            <p className="text-[10px] text-success">Paid</p>
          </div>
          <div className="bg-destructive/10 rounded-lg p-2 text-center border border-destructive/20">
            <p className="text-lg font-bold text-destructive">{mockTenants.filter(t => t.status === 'overdue').length}</p>
            <p className="text-[10px] text-destructive">Overdue</p>
          </div>
          <div className="bg-warning/10 rounded-lg p-2 text-center border border-warning/20">
            <p className="text-lg font-bold text-warning">{mockTenants.filter(t => t.status === 'upcoming' || t.status === 'partial').length}</p>
            <p className="text-[10px] text-warning">Pending</p>
          </div>
        </div>

        {/* Tenant List */}
        <div className="space-y-3">
          {filteredTenants.map((tenant) => (
            <TenantManagementCard key={tenant.id} tenant={tenant} />
          ))}
        </div>
      </MobileContent>
    </>
  );
};

const TenantManagementCard: React.FC<{ tenant: typeof mockTenants[0] }> = ({ tenant }) => {
  const statusConfig = {
    paid: { label: 'Paid', color: 'bg-success/10 text-success border-success/20' },
    overdue: { label: 'Overdue', color: 'bg-destructive/10 text-destructive border-destructive/20' },
    upcoming: { label: 'Due Soon', color: 'bg-warning/10 text-warning border-warning/20' },
    partial: { label: 'Partial', color: 'bg-accent/10 text-accent border-accent/20' },
  };

  const scoreLevel = tenant.score >= 700 ? 'excellent' : tenant.score >= 400 ? 'fair' : 'at-risk';
  const scoreColor = scoreLevel === 'excellent' ? 'bg-success' : scoreLevel === 'fair' ? 'bg-warning' : 'bg-destructive';
  const status = statusConfig[tenant.status as keyof typeof statusConfig];

  return (
    <div className="bg-card rounded-xl p-4 shadow-soft border border-border">
      <div className="flex items-start gap-3 mb-3">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              {tenant.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className={cn("absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-card", scoreColor)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <h3 className="font-semibold text-foreground truncate">{tenant.name}</h3>
            <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium border", status.color)}>
              {status.label}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{tenant.property} • {tenant.unit}</p>
          <p className="text-xs text-muted-foreground mt-1">Score: <span className={cn("font-semibold", scoreLevel === 'excellent' ? "text-success" : scoreLevel === 'fair' ? "text-warning" : "text-destructive")}>{tenant.score}</span></p>
        </div>
      </div>

      <div className="flex items-center justify-between py-2 border-t border-b border-border mb-3">
        <div>
          <p className="text-xs text-muted-foreground">Rent Amount</p>
          <p className="font-bold text-foreground">₦{tenant.rent.toLocaleString()}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Due Date</p>
          <p className="font-medium text-foreground">{tenant.dueDate}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="soft" size="sm" className="flex-1">
          <Phone size={14} />
          Call
        </Button>
        <Button variant="soft" size="sm" className="flex-1">
          <MessageSquare size={14} />
          Message
        </Button>
        <Button variant="soft-accent" size="sm" className="flex-1">
          <Send size={14} />
          Remind
        </Button>
      </div>
    </div>
  );
};

// MAINTENANCE TAB
const MaintenanceTab: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredMaintenance = mockMaintenance.filter(m => 
    statusFilter === 'all' || m.status === statusFilter
  );

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Maintenance Board</h1>
        <Button size="sm">
          <Plus size={14} />
          New
        </Button>
      </MobileHeader>
      <MobileContent>
        {/* Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {['all', 'pending', 'in-progress', 'completed'].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'soft'}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="capitalize whitespace-nowrap"
            >
              {status === 'all' ? 'All' : status.replace('-', ' ')}
            </Button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-warning/10 rounded-xl p-3 text-center border border-warning/20">
            <p className="text-2xl font-bold text-warning">{mockMaintenance.filter(m => m.status === 'pending').length}</p>
            <p className="text-[10px] text-muted-foreground">Pending</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-3 text-center border border-primary/20">
            <p className="text-2xl font-bold text-primary">{mockMaintenance.filter(m => m.status === 'in-progress').length}</p>
            <p className="text-[10px] text-muted-foreground">In Progress</p>
          </div>
          <div className="bg-success/10 rounded-xl p-3 text-center border border-success/20">
            <p className="text-2xl font-bold text-success">{mockMaintenance.filter(m => m.status === 'completed').length}</p>
            <p className="text-[10px] text-muted-foreground">Completed</p>
          </div>
        </div>

        {/* Maintenance Cards */}
        <div className="space-y-3">
          {filteredMaintenance.map((item) => (
            <MaintenanceBoardCard key={item.id} item={item} />
          ))}
        </div>
      </MobileContent>
    </>
  );
};

const MaintenanceBoardCard: React.FC<{ item: typeof mockMaintenance[0] }> = ({ item }) => {
  const statusConfig = {
    pending: { label: 'Pending', color: 'bg-warning/10 text-warning', icon: Clock },
    'in-progress': { label: 'In Progress', color: 'bg-primary/10 text-primary', icon: Wrench },
    completed: { label: 'Completed', color: 'bg-success/10 text-success', icon: CheckCircle2 },
  };

  const urgencyConfig = {
    low: { label: 'Low', color: 'text-muted-foreground' },
    medium: { label: 'Medium', color: 'text-warning' },
    high: { label: 'High', color: 'text-accent' },
    urgent: { label: 'Urgent', color: 'text-destructive' },
  };

  const status = statusConfig[item.status as keyof typeof statusConfig];
  const urgency = urgencyConfig[item.urgency as keyof typeof urgencyConfig];
  const StatusIcon = status.icon;

  return (
    <div className="bg-card rounded-xl p-4 shadow-soft border border-border">
      <div className="flex items-start justify-between mb-2">
        <div className={cn("flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold", status.color)}>
          <StatusIcon size={12} />
          {status.label}
        </div>
        <div className={cn("flex items-center gap-1 text-xs font-medium", urgency.color)}>
          <AlertCircle size={12} />
          {urgency.label}
        </div>
      </div>

      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
      <p className="text-xs text-muted-foreground mb-2">{item.category}</p>

      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <span className="bg-muted px-2 py-0.5 rounded">{item.property}</span>
        <span>•</span>
        <span>{item.unit}</span>
        <span>•</span>
        <span>{item.tenant}</span>
      </div>

      <div className="flex items-center justify-between py-2 border-t border-border mb-3">
        <span className="text-xs text-muted-foreground">{item.date}</span>
        <span className="text-sm font-semibold text-foreground">Est. ₦{item.cost.toLocaleString()}</span>
      </div>

      <div className="flex gap-2">
        <Button variant="soft" size="sm" className="flex-1">
          <Eye size={14} />
          View
        </Button>
        {item.status !== 'completed' && (
          <Button size="sm" className="flex-1">
            Update Status
          </Button>
        )}
      </div>
    </div>
  );
};

// REPORTS TAB
const ReportsTab: React.FC = () => {
  const totalRevenue = mockProperties.reduce((sum, p) => sum + p.collected, 0);
  const totalExpected = mockProperties.reduce((sum, p) => sum + p.expected, 0);
  const maintenanceCost = mockMaintenance.reduce((sum, m) => sum + m.cost, 0);
  const netProfit = totalRevenue - maintenanceCost;

  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Reports & Analytics</h1>
        <Button variant="soft" size="sm">
          <Download size={14} />
          Export
        </Button>
      </MobileHeader>
      <MobileContent>
        {/* Period Selector */}
        <div className="flex gap-2 mb-4">
          <select className="flex-1 bg-card border border-border rounded-xl px-3 py-2 text-sm">
            <option>December 2024</option>
            <option>November 2024</option>
            <option>October 2024</option>
          </select>
          <Button variant="outline" size="icon">
            <Calendar size={18} />
          </Button>
        </div>

        {/* P&L Summary */}
        <div className="bg-card rounded-2xl p-4 border border-border mb-4">
          <h2 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <PieChart size={18} className="text-primary" />
            Profit & Loss Summary
          </h2>

          <div className="space-y-3">
            {/* Income */}
            <div className="flex items-center justify-between p-3 bg-success/5 rounded-xl border border-success/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                  <TrendingUp size={18} className="text-success" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Total Income</p>
                  <p className="text-xs text-muted-foreground">Rent collections</p>
                </div>
              </div>
              <p className="text-lg font-bold text-success">+₦{(totalRevenue / 1000000).toFixed(1)}M</p>
            </div>

            {/* Expenses */}
            <div className="flex items-center justify-between p-3 bg-destructive/5 rounded-xl border border-destructive/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <TrendingDown size={18} className="text-destructive" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Total Expenses</p>
                  <p className="text-xs text-muted-foreground">Maintenance costs</p>
                </div>
              </div>
              <p className="text-lg font-bold text-destructive">-₦{(maintenanceCost / 1000).toFixed(0)}K</p>
            </div>

            {/* Net Profit */}
            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-xl border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <DollarSign size={18} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Net Profit</p>
                  <p className="text-xs text-muted-foreground">After expenses</p>
                </div>
              </div>
              <p className="text-lg font-bold text-primary">₦{(netProfit / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>

        {/* Collection Rate by Property */}
        <div className="bg-card rounded-2xl p-4 border border-border mb-4">
          <h2 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-primary" />
            Collection Rate by Property
          </h2>

          <div className="space-y-3">
            {mockProperties.map((property) => {
              const rate = Math.round((property.collected / property.expected) * 100);
              return (
                <div key={property.id}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-foreground truncate">{property.name}</p>
                    <span className={cn(
                      "text-xs font-semibold",
                      rate >= 80 ? "text-success" : rate >= 50 ? "text-warning" : "text-destructive"
                    )}>
                      {rate}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all",
                        rate >= 80 ? "bg-success" : rate >= 50 ? "bg-warning" : "bg-destructive"
                      )}
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h2 className="font-bold text-foreground mb-4">Expense Breakdown</h2>
          <div className="space-y-2">
            {[
              { category: 'HVAC / AC', amount: 45000, percentage: 37 },
              { category: 'Electrical', amount: 35000, percentage: 29 },
              { category: 'Plumbing', amount: 25000, percentage: 21 },
              { category: 'Structural', amount: 15000, percentage: 13 },
            ].map((item) => (
              <div key={item.category} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm text-foreground">{item.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{item.percentage}%</span>
                  <span className="text-sm font-semibold text-foreground">₦{item.amount.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MobileContent>
    </>
  );
};

// MORE TAB
const PMMoreTab: React.FC = () => {
  const menuItems = [
    { icon: Building2, label: 'Properties', badge: 4 },
    { icon: Users, label: 'All Tenants', badge: 36 },
    { icon: Bell, label: 'Reminder Settings' },
    { icon: Receipt, label: 'Invoices' },
    { icon: Settings, label: 'Settings' },
    { icon: Shield, label: 'Security' },
    { icon: HelpCircle, label: 'Help & Support' },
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
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
              <UserCog size={28} className="text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground text-lg">Adaeze Properties</h2>
              <p className="text-sm text-muted-foreground">Property Manager</p>
              <p className="text-xs text-muted-foreground">Managing 4 properties</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-1">
          {menuItems.map((item, idx) => (
            <button key={idx} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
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
