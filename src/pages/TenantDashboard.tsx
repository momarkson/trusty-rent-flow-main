import React, { useState } from 'react';
import { 
  Bell, Home as HomeIcon, CreditCard, AlertTriangle, ChevronRight, 
  CheckCircle2, Clock, Plus, Download, Send, Wrench, Receipt,
  Camera, Image, X, Phone, MessageSquare, ChevronLeft, Building2,
  Settings, HelpCircle, LogOut, Shield, Star, Moon, FileText, Calendar,
  ArrowLeft
} from 'lucide-react';
import { MobileShell, MobileHeader, MobileContent } from '@/components/MobileShell';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { cn } from '@/lib/utils';

// Mock data
const mockPayments = [
  { id: '1', month: 'January 2025', amount: 850000, date: 'Jan 1, 2025', status: 'upcoming', ref: 'TRX-2025-001' },
  { id: '2', month: 'December 2024', amount: 850000, date: 'Dec 1, 2024', status: 'paid', ref: 'TRX-2024-012' },
  { id: '3', month: 'November 2024', amount: 850000, date: 'Nov 1, 2024', status: 'paid', ref: 'TRX-2024-011' },
];

const mockMaintenanceRequests = [
  { id: '1', title: 'AC Repair', description: 'Living room AC not cooling', status: 'in-progress', date: '2 days ago', update: 'Technician assigned' },
  { id: '2', title: 'Plumbing Issue', description: 'Kitchen sink leaking', status: 'completed', date: '1 week ago', update: 'Fixed' },
];

interface TenantDashboardProps {
  onSignOut?: () => void;
}

export const TenantDashboard: React.FC<TenantDashboardProps> = ({ onSignOut }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [showChatScreen, setShowChatScreen] = useState<string | null>(null);
  const [showSettingsScreen, setShowSettingsScreen] = useState(false);
  const [showAllPaymentsScreen, setShowAllPaymentsScreen] = useState(false);
  const [showAllRequestsScreen, setShowAllRequestsScreen] = useState(false);

  const renderContent = () => {
    if (showChatScreen) return <ChatScreen contact={showChatScreen} onBack={() => setShowChatScreen(null)} />;
    if (showSettingsScreen) return <SettingsScreen onBack={() => setShowSettingsScreen(false)} />;
    if (showAllPaymentsScreen) return <AllPaymentsScreen onBack={() => setShowAllPaymentsScreen(false)} onPay={() => setShowPaymentModal(true)} />;
    if (showAllRequestsScreen) return <AllRequestsScreen onBack={() => setShowAllRequestsScreen(false)} onNewRequest={() => setShowMaintenanceModal(true)} />;

    switch (activeTab) {
      case 'home': return <TenantHomeTab 
        onPayRent={() => setShowPaymentModal(true)} 
        onReportProblem={() => setShowMaintenanceModal(true)}
        onViewAllPayments={() => setShowAllPaymentsScreen(true)}
        onViewAllRequests={() => setShowAllRequestsScreen(true)}
      />;
      case 'messages': return <TenantMessagesTab onOpenChat={(name) => setShowChatScreen(name)} />;
      case 'payments': return <PaymentsTab onPay={() => setShowPaymentModal(true)} />;
      case 'more': return <TenantMoreTab onSettings={() => setShowSettingsScreen(true)} />;
      default: return <TenantHomeTab 
        onPayRent={() => setShowPaymentModal(true)} 
        onReportProblem={() => setShowMaintenanceModal(true)}
        onViewAllPayments={() => setShowAllPaymentsScreen(true)}
        onViewAllRequests={() => setShowAllRequestsScreen(true)}
      />;
    }
  };

  return (
    <MobileShell>
      {renderContent()}
      {!showChatScreen && !showSettingsScreen && !showAllPaymentsScreen && !showAllRequestsScreen && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} userType="tenant" />
      )}
      
      {/* Payment Modal */}
      {showPaymentModal && <PaymentModal onClose={() => setShowPaymentModal(false)} />}
      
      {/* Maintenance Modal */}
      {showMaintenanceModal && <MaintenanceModal onClose={() => setShowMaintenanceModal(false)} />}
    </MobileShell>
  );
};

// HOME TAB
interface TenantHomeTabProps {
  onPayRent: () => void;
  onReportProblem: () => void;
  onViewAllPayments: () => void;
  onViewAllRequests: () => void;
}

const TenantHomeTab: React.FC<TenantHomeTabProps> = ({ onPayRent, onReportProblem, onViewAllPayments, onViewAllRequests }) => {
  const rentDueDate = new Date('2025-01-01');
  const today = new Date();
  const daysUntilDue = Math.ceil((rentDueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isOverdue = daysUntilDue < 0;

  // Mock tenant score
  const tenantScore = 820;
  const scoreLevel = tenantScore >= 700 ? 'excellent' : tenantScore >= 400 ? 'fair' : 'at-risk';

  return (
    <>
      <MobileHeader variant="primary" className="pb-6 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
            <img src={kiatakeLogo} alt="Kiatake" className="w-6 h-6" />
          </div>
          <div>
            <p className="text-primary-foreground/70 text-xs">Welcome back</p>
            <h1 className="text-primary-foreground font-bold text-lg">Chioma</h1>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10 relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
        </Button>
      </MobileHeader>

      <MobileContent className="-mt-3">
        {/* Rent Status Card */}
        <div className="bg-card rounded-2xl shadow-elevated overflow-hidden mb-4">
          {/* Property Info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Your Property</p>
                <h2 className="font-bold text-foreground">Lekki Phase 1 Apartments</h2>
                <p className="text-sm text-muted-foreground">Unit 4A • 3 Bedroom Flat</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <HomeIcon size={24} className="text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* Rent Amount */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm text-muted-foreground">Amount Due</p>
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full font-medium",
                isOverdue ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
              )}>
                {isOverdue ? 'Overdue' : 'Pending'}
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">₦850,000</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Due: Jan 1, 2025</span>
              </div>
              <span className={cn(
                "text-sm font-semibold",
                isOverdue ? "text-destructive" : daysUntilDue <= 7 ? "text-warning" : "text-success"
              )}>
                {isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`}
              </span>
            </div>

            <Button size="xl" className="w-full" onClick={onPayRent}>
              <CreditCard size={20} />
              Pay Rent Now
            </Button>
          </div>
        </div>

        {/* Trust Score */}
        <div className="bg-card rounded-xl p-4 border border-border mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Your Trust Score</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground">{tenantScore}</span>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full font-medium capitalize",
                  scoreLevel === 'excellent' ? "bg-success/10 text-success" :
                  scoreLevel === 'fair' ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"
                )}>
                  {scoreLevel}
                </span>
              </div>
            </div>
            <div className="w-16 h-16">
              <svg viewBox="0 0 36 36" className="w-full h-full">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-muted"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${tenantScore / 10}, 100`}
                  className={cn(
                    scoreLevel === 'excellent' ? "text-success" :
                    scoreLevel === 'fair' ? "text-warning" : "text-destructive"
                  )}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <button className="bg-card rounded-xl p-4 shadow-soft border border-border flex flex-col items-center gap-2 hover:shadow-card transition-all">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
              <Receipt size={20} className="text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground">Receipts</span>
          </button>
          <button 
            onClick={onReportProblem}
            className="bg-card rounded-xl p-4 shadow-soft border border-border flex flex-col items-center gap-2 hover:shadow-card transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
              <Wrench size={20} className="text-accent" />
            </div>
            <span className="text-xs font-medium text-foreground">Report Issue</span>
          </button>
          <button className="bg-card rounded-xl p-4 shadow-soft border border-border flex flex-col items-center gap-2 hover:shadow-card transition-all">
            <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center">
              <Phone size={20} className="text-success" />
            </div>
            <span className="text-xs font-medium text-foreground">Contact</span>
          </button>
        </div>

        {/* My Requests */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">My Requests</h2>
            <Button variant="ghost" size="sm" className="text-primary" onClick={onViewAllRequests}>
              View All
              <ChevronRight size={16} />
            </Button>
          </div>
          <div className="space-y-3">
            {mockMaintenanceRequests.slice(0, 2).map((request) => (
              <div key={request.id} className="bg-card rounded-xl p-4 shadow-soft border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{request.title}</h3>
                    <p className="text-sm text-muted-foreground">{request.description}</p>
                  </div>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded-full font-medium",
                    request.status === 'completed' ? "bg-success/10 text-success" :
                    request.status === 'in-progress' ? "bg-primary/10 text-primary" : "bg-warning/10 text-warning"
                  )}>
                    {request.status === 'in-progress' ? 'In Progress' : request.status === 'completed' ? 'Completed' : 'Pending'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {request.update} • {request.date}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Payments */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Payment History</h2>
            <Button variant="ghost" size="sm" className="text-primary" onClick={onViewAllPayments}>
              See All
              <ChevronRight size={16} />
            </Button>
          </div>
          <div className="space-y-2">
            {mockPayments.slice(0, 2).map((payment) => (
              <div key={payment.id} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  payment.status === 'paid' ? "bg-success/10" : "bg-warning/10"
                )}>
                  {payment.status === 'paid' ? (
                    <CheckCircle2 size={18} className="text-success" />
                  ) : (
                    <Clock size={18} className="text-warning" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm">{payment.month}</p>
                  <p className="text-xs text-muted-foreground">{payment.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">₦{payment.amount.toLocaleString()}</p>
                  <button className="text-xs text-primary font-medium">View Receipt</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MobileContent>
    </>
  );
};

// MESSAGES TAB
const TenantMessagesTab: React.FC<{ onOpenChat: (name: string) => void }> = ({ onOpenChat }) => {
  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Messages</h1>
      </MobileHeader>
      <MobileContent>
        <div className="space-y-2">
          {[
            { name: 'Oluwaseun Adeleke', role: 'Landlord', message: 'Payment received, thank you!', time: '1h ago', unread: true },
            { name: 'Kiatake Support', role: 'Support', message: 'Your maintenance request has been updated', time: '3h ago', unread: false },
          ].map((msg, idx) => (
            <button 
              key={idx} 
              onClick={() => onOpenChat(msg.name)}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <span className="text-primary-foreground font-bold text-sm">
                  {msg.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{msg.name}</h3>
                    <p className="text-xs text-muted-foreground">{msg.role}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{msg.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{msg.message}</p>
              </div>
              {msg.unread && <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />}
            </button>
          ))}
        </div>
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
            <p className="text-xs text-muted-foreground">Online</p>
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
              <p className="text-sm text-foreground">Payment received, thank you!</p>
              <p className="text-xs text-muted-foreground mt-1">2:30 PM</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-primary rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
              <p className="text-sm text-primary-foreground">Thank you for confirming!</p>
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

// PAYMENTS TAB
const PaymentsTab: React.FC<{ onPay: () => void }> = ({ onPay }) => {
  return (
    <>
      <MobileHeader variant="default">
        <h1 className="font-bold text-lg text-foreground">Payments</h1>
        <Button size="sm" onClick={onPay}>
          <CreditCard size={16} />
          Pay Now
        </Button>
      </MobileHeader>
      <MobileContent>
        {/* Summary Card */}
        <div className="bg-primary rounded-2xl p-4 mb-4 text-primary-foreground">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-primary-foreground/70 text-xs">Total Paid This Year</p>
              <p className="text-3xl font-bold">₦10.2M</p>
            </div>
            <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center">
              <CreditCard size={24} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span className="text-sm">12 payments completed</span>
          </div>
        </div>

        {/* Payment History */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Payment History</h2>
            <Button variant="soft" size="sm">
              <Download size={14} />
              Export
            </Button>
          </div>
          <div className="space-y-2">
            {mockPayments.map((payment) => (
              <div key={payment.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    payment.status === 'paid' ? "bg-success/10" : "bg-warning/10"
                  )}>
                    {payment.status === 'paid' ? (
                      <CheckCircle2 size={18} className="text-success" />
                    ) : (
                      <Clock size={18} className="text-warning" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="font-semibold text-foreground">{payment.month}</h3>
                      <p className="font-bold text-foreground">₦{payment.amount.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{payment.date}</p>
                      <span className={cn(
                        "text-xs font-medium capitalize",
                        payment.status === 'paid' ? "text-success" : "text-warning"
                      )}>
                        {payment.status}
                      </span>
                    </div>
                  </div>
                </div>
                {payment.status === 'paid' && (
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Ref: {payment.ref}</span>
                    <Button variant="ghost" size="sm" className="text-primary h-auto p-0">
                      <Receipt size={14} className="mr-1" />
                      View Receipt
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </MobileContent>
    </>
  );
};

// MORE TAB
const TenantMoreTab: React.FC<{ onSettings: () => void }> = ({ onSettings }) => {
  const menuItems = [
    { icon: Receipt, label: 'My Receipts', onClick: () => {} },
    { icon: Wrench, label: 'Maintenance Requests', badge: 2, onClick: () => {} },
    { icon: FileText, label: 'My Agreement', onClick: () => {} },
    { icon: Settings, label: 'Settings', onClick: onSettings },
    { icon: Shield, label: 'Security', onClick: () => {} },
    { icon: Moon, label: 'Themes', onClick: () => {} },
    { icon: HelpCircle, label: 'Help & Support', onClick: () => {} },
    { icon: Star, label: 'Rate Us', onClick: () => {} },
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
              <span className="text-primary-foreground text-2xl font-bold">CO</span>
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground text-lg">Chioma Okonkwo</h2>
              <p className="text-sm text-muted-foreground">Tenant Account</p>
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

const AllPaymentsScreen: React.FC<{ onBack: () => void; onPay: () => void }> = ({ onBack, onPay }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">Payment History</h1>
      </div>
      <Button size="sm" onClick={onPay}>Pay Now</Button>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-2">
        {mockPayments.map((payment) => (
          <div key={payment.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                payment.status === 'paid' ? "bg-success/10" : "bg-warning/10"
              )}>
                {payment.status === 'paid' ? (
                  <CheckCircle2 size={18} className="text-success" />
                ) : (
                  <Clock size={18} className="text-warning" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground">{payment.month}</h3>
                <p className="text-sm text-muted-foreground">{payment.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">₦{payment.amount.toLocaleString()}</p>
                <span className={cn(
                  "text-xs font-medium capitalize",
                  payment.status === 'paid' ? "text-success" : "text-warning"
                )}>
                  {payment.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

const AllRequestsScreen: React.FC<{ onBack: () => void; onNewRequest: () => void }> = ({ onBack, onNewRequest }) => (
  <>
    <MobileHeader variant="default">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="font-bold text-lg text-foreground">My Requests</h1>
      </div>
      <Button size="sm" onClick={onNewRequest}>
        <Plus size={16} />
        New
      </Button>
    </MobileHeader>
    <MobileContent>
      <div className="space-y-3">
        {mockMaintenanceRequests.map((request) => (
          <div key={request.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">{request.title}</h3>
                <p className="text-sm text-muted-foreground">{request.description}</p>
              </div>
              <span className={cn(
                "text-xs px-2 py-1 rounded-full font-medium",
                request.status === 'completed' ? "bg-success/10 text-success" :
                request.status === 'in-progress' ? "bg-primary/10 text-primary" : "bg-warning/10 text-warning"
              )}>
                {request.status === 'in-progress' ? 'In Progress' : request.status === 'completed' ? 'Completed' : 'Pending'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{request.update} • {request.date}</p>
          </div>
        ))}
      </div>
    </MobileContent>
  </>
);

// MODALS
const PaymentModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={step === 1 ? onClose : () => setStep(step - 1)}>
            {step === 1 ? <X size={20} /> : <ChevronLeft size={20} />}
          </Button>
          <h1 className="font-bold text-lg text-foreground">Pay Rent</h1>
        </div>
        <span className="text-sm text-muted-foreground">Step {step}/3</span>
      </MobileHeader>
      <MobileContent>
        {step === 1 && (
          <div className="space-y-4">
            <div className="bg-primary/10 rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Amount Due</p>
              <p className="text-3xl font-bold text-primary">₦850,000</p>
              <p className="text-xs text-muted-foreground mt-1">Due: January 1, 2025</p>
            </div>

            <div>
              <p className="font-semibold text-foreground mb-3">Select Payment Method</p>
              <div className="space-y-2">
                {[
                  { id: 'bank', label: 'Bank Transfer', desc: 'Pay via bank transfer' },
                  { id: 'card', label: 'Debit/Credit Card', desc: 'Pay with your card' },
                  { id: 'ussd', label: 'USSD', desc: 'Pay via USSD code' },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={cn(
                      "w-full p-4 rounded-xl border-2 transition-all text-left",
                      paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border"
                    )}
                  >
                    <p className="font-semibold text-foreground">{method.label}</p>
                    <p className="text-sm text-muted-foreground">{method.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button 
              className="w-full" 
              disabled={!paymentMethod}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 2 && paymentMethod === 'bank' && (
          <div className="space-y-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-2">Transfer to this account:</p>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Bank Name</p>
                  <p className="font-bold text-foreground">Kiatake MFB</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Account Number</p>
                  <p className="font-bold text-foreground text-xl">1234567890</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Account Name</p>
                  <p className="font-bold text-foreground">Kiatake/Oluwaseun Adeleke</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="font-bold text-primary text-xl">₦850,000</p>
                </div>
              </div>
            </div>
            <div className="bg-warning/10 border border-warning/20 rounded-xl p-3">
              <p className="text-xs text-warning-foreground">
                <Clock size={12} className="inline mr-1" />
                This account expires in 30 minutes. We'll confirm your payment automatically.
              </p>
            </div>
            <Button className="w-full" onClick={() => setStep(3)}>
              I've Made the Transfer
            </Button>
          </div>
        )}

        {step === 2 && paymentMethod === 'card' && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Card Number</label>
              <Input placeholder="0000 0000 0000 0000" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Expiry</label>
                <Input placeholder="MM/YY" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">CVV</label>
                <Input placeholder="123" type="password" />
              </div>
            </div>
            <Button className="w-full" onClick={() => setStep(3)}>
              Pay ₦850,000
            </Button>
          </div>
        )}

        {step === 2 && paymentMethod === 'ussd' && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Select Your Bank</label>
              <select className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm">
                <option>GTBank (*737#)</option>
                <option>First Bank (*894#)</option>
                <option>UBA (*919#)</option>
                <option>Zenith Bank (*966#)</option>
              </select>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border text-center">
              <p className="text-sm text-muted-foreground mb-2">Dial this code:</p>
              <p className="text-2xl font-bold text-primary">*737*850000*1234#</p>
            </div>
            <Button className="w-full" onClick={() => setStep(3)}>
              I've Completed Payment
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle2 size={40} className="text-success" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground text-center mb-6">
              Your rent payment of ₦850,000 has been received.
            </p>
            <div className="w-full space-y-3">
              <Button variant="outline" className="w-full">
                <Download size={18} />
                Download Receipt
              </Button>
              <Button className="w-full" onClick={onClose}>
                Done
              </Button>
            </div>
          </div>
        )}
      </MobileContent>
    </div>
  );
};

const MaintenanceModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string | null>(null);

  const categories = [
    { id: 'plumbing', label: 'Plumbing', icon: '🚿' },
    { id: 'electrical', label: 'Electrical', icon: '💡' },
    { id: 'ac', label: 'AC/Cooling', icon: '❄️' },
    { id: 'structural', label: 'Structural', icon: '🏠' },
    { id: 'pest', label: 'Pest Control', icon: '🐜' },
    { id: 'other', label: 'Other', icon: '📝' },
  ];

  return (
    <div className="fixed inset-0 bg-background/95 z-50 flex flex-col">
      <MobileHeader variant="default">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={step === 1 ? onClose : () => setStep(step - 1)}>
            {step === 1 ? <X size={20} /> : <ChevronLeft size={20} />}
          </Button>
          <h1 className="font-bold text-lg text-foreground">Report a Problem</h1>
        </div>
        <span className="text-sm text-muted-foreground">Step {step}/3</span>
      </MobileHeader>
      <MobileContent>
        {step === 1 && (
          <div className="space-y-4">
            <p className="font-semibold text-foreground">What type of issue?</p>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all text-center",
                    category === cat.id ? "border-primary bg-primary/5" : "border-border"
                  )}
                >
                  <span className="text-2xl mb-2 block">{cat.icon}</span>
                  <span className="font-medium text-foreground text-sm">{cat.label}</span>
                </button>
              ))}
            </div>
            <Button 
              className="w-full" 
              disabled={!category}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Describe the issue</label>
              <textarea 
                className="w-full bg-card border border-border rounded-xl px-3 py-3 text-sm min-h-[120px] resize-none"
                placeholder="Please describe the problem in detail..."
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Add Photos/Videos</label>
              <button className="w-full border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center gap-2 hover:border-primary/50 transition-colors">
                <Camera size={32} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Tap to add media</span>
              </button>
            </div>
            <Button className="w-full" onClick={() => setStep(3)}>
              Submit Request
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle2 size={40} className="text-success" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Request Submitted!</h2>
            <p className="text-muted-foreground text-center mb-6">
              Your maintenance request has been sent to your landlord. You'll receive updates on its progress.
            </p>
            <Button className="w-full" onClick={onClose}>
              Done
            </Button>
          </div>
        )}
      </MobileContent>
    </div>
  );
};