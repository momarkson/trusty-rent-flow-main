import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { 
  Building2, Users, TrendingUp, Shield, Target, DollarSign,
  CheckCircle, ArrowRight, Download, Home, CreditCard, Wrench,
  BarChart3, Globe, AlertTriangle, Zap, Lock, Star, Briefcase,
  MapPin, Phone, Mail, Award, Layers, PieChart, Rocket,
  Network, Eye, FileText, Landmark, Scale
} from 'lucide-react';
import { Link } from 'react-router-dom';
import kiatakeLogo from '@/assets/kiatake-logo.svg';

const PitchDeck = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Helmet>
        <title>Kiataka Pitch Deck - Nigeria's First Rental Credit Score System</title>
        <meta name="description" content="Investor pitch deck for Kiataka - Building Nigeria's first rental credit score system to unlock transparency, trust, and financial services in Africa's ₦18 trillion rental market." />
      </Helmet>

      {/* Nav - Hidden in print */}
      <div className="fixed top-4 right-4 z-50 print:hidden flex gap-2">
        <Link to="/">
          <Button variant="outline" size="sm">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </Link>
        <Button onClick={handlePrint} className="bg-primary hover:bg-primary/90">
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <div className="bg-background min-h-screen">

        {/* SLIDE 1: Title */}
        <section className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8 print:break-after-page">
          <div className="text-center max-w-4xl mx-auto">
            <img src={kiatakeLogo} alt="Kiataka" className="h-24 md:h-32 mx-auto mb-8 brightness-0 invert" />
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">Kiataka</h1>
            <p className="text-xl md:text-2xl lg:text-3xl opacity-90 mb-4">
              Nigeria's First Rental Credit Score System
            </p>
            <p className="text-base md:text-lg opacity-70 max-w-2xl mx-auto mb-8">
              Quantifying tenant & landlord reputation to unlock transparency, trust, and financial services in Africa's ₦18 trillion rental market.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm opacity-80">
              <span className="px-4 py-2 bg-primary-foreground/10 rounded-full">PropTech</span>
              <span className="px-4 py-2 bg-primary-foreground/10 rounded-full">TrustTech</span>
              <span className="px-4 py-2 bg-primary-foreground/10 rounded-full">FinTech</span>
            </div>
            <div className="mt-12 text-sm opacity-60">
              Confidential Investor Presentation • 2026
            </div>
          </div>
        </section>

        {/* SLIDE 2: Executive Summary */}
        <section className="min-h-screen flex items-center justify-center p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Executive Summary</h2>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-card mb-8">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                We start with <span className="font-bold text-foreground">property management software</span> that gives landlords real-time visibility and tenants verifiable payment records. Then we build the <span className="font-bold text-foreground">data moat</span>: rental scores that follow users across properties, creating <span className="font-bold text-foreground">network effects</span> that make Kiataka the default infrastructure for African rentals.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/5 border-2 border-primary/20">
              <p className="text-center text-lg md:text-xl font-semibold text-foreground">
                3-Year Vision: Become the <span className="text-primary">credit bureau of African property</span> — powering tenant screening, rent financing, property marketplace, and mortgage underwriting.
              </p>
            </div>
          </div>
        </section>

        {/* SLIDE 3: The Problem */}
        <section className="min-h-screen flex items-center justify-center bg-card p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">The Problem</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <div className="text-center p-4 rounded-2xl bg-accent/10 border border-accent/20">
                <p className="text-3xl md:text-4xl font-bold text-accent">12M+</p>
                <p className="text-xs text-muted-foreground mt-1">Rental units in Nigeria</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-accent/10 border border-accent/20">
                <p className="text-3xl md:text-4xl font-bold text-accent">₦18T</p>
                <p className="text-xs text-muted-foreground mt-1">Annual rental payments</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-accent/10 border border-accent/20">
                <p className="text-3xl md:text-4xl font-bold text-accent">60%+</p>
                <p className="text-xs text-muted-foreground mt-1">Informal (cash, WhatsApp)</p>
              </div>
              <div className="text-center p-4 rounded-2xl bg-accent/10 border border-accent/20">
                <p className="text-3xl md:text-4xl font-bold text-accent">80%</p>
                <p className="text-xs text-muted-foreground mt-1">Disputes from poor docs</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: '1. Zero Reputation Infrastructure',
                  points: [
                    'Good tenants can\'t prove reliability — no payment history',
                    'Bad tenants face no consequences — start fresh each move',
                    'Landlords demand 2 years upfront (treat everyone as high-risk)',
                  ]
                },
                {
                  title: '2. Landlord-Tenant Trust Gap',
                  points: [
                    'Landlords lose ₦1-2M annually to caretaker fraud',
                    'Tenants have no proof of payment — disputes everywhere',
                    'No verified maintenance records = inflated invoices',
                  ]
                },
                {
                  title: '3. Financial Services Desert',
                  points: [
                    'Banks won\'t lend to tenants — no credit data on rent',
                    '₦18T in rent payments invisible to financial system',
                    'Massive liquidity locked up, zero financial products built on it',
                  ]
                },
                {
                  title: '4. Property Management Chaos',
                  points: [
                    '95% of landlords use WhatsApp + Excel',
                    'Property managers can\'t scale beyond 50 units',
                    'Diaspora landlords (40% of mid-tier market) manage blindly',
                  ]
                },
              ].map((problem, i) => (
                <div key={i} className="p-5 rounded-2xl bg-background border border-border">
                  <h3 className="text-base font-bold text-foreground mb-3">{problem.title}</h3>
                  <ul className="space-y-2">
                    {problem.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-accent mt-0.5 shrink-0">✗</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 4: Solution Overview — 5 Phases */}
        <section className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Rocket className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">The Solution: 5-Phase Roadmap</h2>
            </div>
            <p className="text-lg opacity-80 mb-10 max-w-3xl">
              We're not just building property management — we're building financial infrastructure for African rentals.
            </p>

            <div className="grid md:grid-cols-5 gap-4">
              {[
                { phase: '1', title: 'Property Management', time: 'Launch Feb 2026', icon: Building2, desc: 'Digital rent tracking, receipts, maintenance, tenant management' },
                { phase: '2', title: 'Rental Score System', time: 'Month 6-12', icon: Star, desc: 'Tenant & landlord scores (0-1000) creating network effects & data moat' },
                { phase: '3', title: 'Financial Services', time: 'Year 2-3', icon: CreditCard, desc: 'Rent financing, savings, insurance — powered by rental score data' },
                { phase: '4', title: 'Property Marketplace', time: 'Year 3-5', icon: Globe, desc: 'Verified listings with score-based matching & investment data' },
                { phase: '5', title: 'Mortgage Underwriting', time: 'Year 5+', icon: Landmark, desc: 'Credit bureau of African property — powering lending & mortgages' },
              ].map((p, i) => (
                <div key={i} className="p-4 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center text-sm font-bold">{p.phase}</div>
                    <p.icon className="w-5 h-5 opacity-80" />
                  </div>
                  <h3 className="text-sm font-bold mb-1">{p.title}</h3>
                  <p className="text-xs opacity-60 mb-2">{p.time}</p>
                  <p className="text-xs opacity-70 mt-auto">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20">
              <p className="text-center text-sm opacity-90">
                <span className="font-bold">Key Differentiator:</span> We're not just tracking payments — we're creating verifiable data that becomes the foundation for rental scores and financial services. Once we have 100,000+ tenants with rental scores, we become a financial services platform.
              </p>
            </div>
          </div>
        </section>

        {/* SLIDE 5: Phase 1 Detail — Product */}
        <section className="min-h-screen flex items-center justify-center p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Phase 1: Core Product</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
                <h3 className="text-lg font-bold text-primary mb-4">For Landlords</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {['Real-time rent tracking dashboard', 'Automated timestamped receipts (immutable)', 'Photo-verified maintenance (before/after)', 'Tenant management — all units in one place', 'Audit-ready financial reports'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" /><span>{f}</span></li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
                <h3 className="text-lg font-bold text-secondary mb-4">For Tenants</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {['One-tap rent payments (card, bank, mobile money)', 'Instant digital receipts (court-admissible)', 'Maintenance request tracking', 'Payment history — building reputation', 'Rental score that follows you'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" /><span>{f}</span></li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
                <h3 className="text-lg font-bold text-accent mb-4">For Property Managers</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {['Multi-property dashboard (200+ units)', 'Client portal (80% fewer status calls)', 'Team management & performance tracking', 'Automated monthly reports', 'Win corporate clients'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" /><span>{f}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 6: Rental Score — The Moat */}
        <section className="min-h-screen flex items-center justify-center bg-secondary text-secondary-foreground p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-secondary-foreground/10 flex items-center justify-center">
                <Star className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">The Rental Score: Our Moat</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="p-6 rounded-2xl bg-secondary-foreground/5">
                <h3 className="text-lg font-bold mb-4">Tenant Score (0-1000)</h3>
                <ul className="space-y-2 text-sm opacity-90">
                  {[
                    'On-time payments → +10 pts/month',
                    'Late payments → -50 pts',
                    'Property care → +5 pts/month',
                    'Lease renewals → +20 pts',
                    'Landlord reviews → +50 pts',
                    'Evictions → -500 pts',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2"><ArrowRight className="w-3 h-3 opacity-60 shrink-0" />{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-secondary-foreground/5">
                <h3 className="text-lg font-bold mb-4">Landlord Score (0-1000)</h3>
                <ul className="space-y-2 text-sm opacity-90">
                  {[
                    'Maintenance response time',
                    'Deposit returns',
                    'Property conditions',
                    'Communication quality',
                    'Legal compliance',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2"><ArrowRight className="w-3 h-3 opacity-60 shrink-0" />{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Network Effects', desc: 'First 10,000 scored tenants → everyone else must join. Winner-take-most dynamics (like credit bureaus).' },
                { title: 'Data Moat', desc: 'Largest dataset of rental payment behavior in Africa. Cannot be replicated — requires years of payment history.' },
                { title: 'Switching Costs', desc: 'Tenants won\'t leave (lose their score). Landlords won\'t leave (lose access to scored tenants). Both sides locked in.' },
              ].map((m, i) => (
                <div key={i} className="p-5 rounded-2xl bg-secondary-foreground/10 border border-secondary-foreground/20">
                  <h4 className="text-sm font-bold mb-2">{m.title}</h4>
                  <p className="text-xs opacity-80">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 7: Market Opportunity */}
        <section className="min-h-screen flex items-center justify-center p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Market Opportunity</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="text-center p-8 rounded-3xl bg-primary text-primary-foreground">
                <p className="text-5xl font-bold mb-2">₦18T</p>
                <p className="text-sm opacity-80">Annual Rental Payments in Nigeria</p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-secondary text-secondary-foreground">
                <p className="text-5xl font-bold mb-2">12M+</p>
                <p className="text-sm opacity-80">Rental Units</p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-accent text-accent-foreground">
                <p className="text-5xl font-bold mb-2">60%+</p>
                <p className="text-sm opacity-80">Informal / Undocumented</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-muted">
              <h3 className="text-lg font-bold text-foreground mb-4">Why Now?</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                {[
                  'Mobile money adoption exceeds 60% in key markets',
                  'Growing middle class demanding better services',
                  '95% of property management is still manual',
                  'No PropTech solution built specifically for Nigeria',
                  'Diaspora landlords (40% of mid-tier market) are underserved',
                  '<1% mortgage penetration — massive untapped opportunity',
                ].map((w, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 8: Business Model & Unit Economics */}
        <section className="min-h-screen flex items-center justify-center bg-card p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Business Model</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 rounded-2xl border-2 border-primary bg-primary/5">
                <h3 className="text-lg font-bold text-primary mb-2">Landlords</h3>
                <p className="text-3xl font-bold text-foreground mb-1">7%</p>
                <p className="text-sm text-muted-foreground">Transaction fee on rent collected. No setup fees. No monthly fees.</p>
              </div>
              <div className="p-6 rounded-2xl border-2 border-secondary bg-secondary/5">
                <h3 className="text-lg font-bold text-secondary mb-2">Property Managers</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-foreground"><span>Starter (≤50 units)</span><span className="font-bold">₦35k/mo</span></div>
                  <div className="flex justify-between text-foreground"><span>Growth (≤200 units)</span><span className="font-bold">₦60k/mo</span></div>
                  <div className="flex justify-between text-foreground"><span>Enterprise (200+)</span><span className="font-bold">Custom</span></div>
                </div>
              </div>
              <div className="p-6 rounded-2xl border-2 border-accent bg-accent/5">
                <h3 className="text-lg font-bold text-accent mb-2">Financial Services</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Rent financing: 5% origination</p>
                  <p>Insurance: 15-20% commission</p>
                  <p>Score verification: ₦2,000</p>
                  <p>Property reports: ₦50-100k</p>
                </div>
              </div>
            </div>

            {/* Revenue projections */}
            <div className="p-6 rounded-2xl bg-background border border-border mb-6">
              <h3 className="text-base font-bold text-foreground mb-4">Revenue Projections (3-Year)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 text-muted-foreground font-medium">Stream</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">Year 1</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">Year 2</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">Year 3</th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground">
                    {[
                      ['Transaction Fees', '₦192M', '₦907M', '₦2.75B'],
                      ['Onboarding Fees', '₦2.75M', '₦5.5M', '₦15M'],
                      ['SaaS (PMs)', '₦420k', '₦2.4M', '₦7.2M'],
                      ['Rent Loans', '—', '₦50M', '₦150M'],
                      ['Insurance', '—', '₦10M', '₦20M'],
                      ['Marketplace', '—', '—', '₦30M'],
                    ].map(([stream, y1, y2, y3], i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-2">{stream}</td>
                        <td className="py-2 text-right">{y1}</td>
                        <td className="py-2 text-right">{y2}</td>
                        <td className="py-2 text-right font-semibold">{y3}</td>
                      </tr>
                    ))}
                    <tr className="font-bold text-success">
                      <td className="py-2">TOTAL</td>
                      <td className="py-2 text-right">₦195M</td>
                      <td className="py-2 text-right">₦975M</td>
                      <td className="py-2 text-right">₦2.98B</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Unit economics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'LTV:CAC Ratio', value: '98:1', color: 'text-success' },
                { label: 'Payback Period', value: '12 days', color: 'text-success' },
                { label: 'Gross Margin', value: '95%', color: 'text-success' },
                { label: 'Net Margin (Yr 3)', value: '92%', color: 'text-success' },
              ].map((u, i) => (
                <div key={i} className="text-center p-4 rounded-2xl bg-success/5 border border-success/20">
                  <p className={`text-2xl md:text-3xl font-bold ${u.color}`}>{u.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{u.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 9: Go-To-Market */}
        <section className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">Go-To-Market Strategy</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  phase: 'Phase 1 (Month 1-3)',
                  title: 'Diaspora Landlords',
                  desc: 'Highest pain (managing remotely), highest willingness to pay (8-10%), premium properties. Channels: LinkedIn, diaspora Facebook groups, referrals.',
                  target: '20 landlords',
                },
                {
                  phase: 'Phase 2 (Month 4-6)',
                  title: 'Aggregator Network',
                  desc: 'Commission-based distribution (like Moniepoint agents). Real estate agents & facility managers earn ₦10k per landlord + 25% of transaction fees.',
                  target: '50 landlords via 10 aggregators',
                },
                {
                  phase: 'Phase 3 (Month 7-12)',
                  title: 'Property Managers',
                  desc: 'Companies managing 50-200 properties. Manage 5× more with same team. Free 1-month pilot, then conversion.',
                  target: '10 PM companies',
                },
              ].map((g, i) => (
                <div key={i} className="p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10">
                  <p className="text-xs font-semibold opacity-60 mb-1">{g.phase}</p>
                  <h3 className="text-lg font-bold mb-3">{g.title}</h3>
                  <p className="text-sm opacity-80 mb-4">{g.desc}</p>
                  <p className="text-xs font-semibold opacity-90">🎯 Target: {g.target}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20">
              <h3 className="text-base font-bold mb-3">Growth Targets</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { year: 'Year 1', units: '4,000 units', customers: '100 landlords + 10 PMs' },
                  { year: 'Year 2', units: '12,000 units', customers: '300 landlords + 30 PMs' },
                  { year: 'Year 3', units: '32,000 units', customers: '800 landlords + 80 PMs' },
                ].map((t, i) => (
                  <div key={i}>
                    <p className="text-sm font-bold opacity-90">{t.year}</p>
                    <p className="text-2xl font-bold">{t.units}</p>
                    <p className="text-xs opacity-70">{t.customers}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 10: Competitive Landscape */}
        <section className="min-h-screen flex items-center justify-center p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Scale className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Competitive Landscape</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {[
                { title: 'Traditional PMs (95%)', weakness: 'Manual ops, no tech, no scalability', advantage: '10× more efficient, real-time visibility' },
                { title: 'DIY Landlords', weakness: '10+ hrs/week on admin, high fraud risk', advantage: 'Save 10 hrs/week, prevent ₦1-2M losses' },
                { title: 'International PropTech', weakness: 'Not built for Nigeria (payments, laws)', advantage: 'Nigeria-first, local infrastructure' },
                { title: 'Nigerian PropTech', weakness: 'Focus on listings, no rental scores', advantage: 'First-mover on scores, better unit economics' },
              ].map((c, i) => (
                <div key={i} className="p-5 rounded-2xl bg-card border border-border shadow-card">
                  <h3 className="text-base font-bold text-foreground mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2"><span className="text-accent">Weakness:</span> {c.weakness}</p>
                  <p className="text-sm text-muted-foreground"><span className="text-success">Our edge:</span> {c.advantage}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-primary/5 border-2 border-primary/20">
              <h3 className="text-base font-bold text-foreground mb-4">5 Unfair Advantages</h3>
              <div className="grid md:grid-cols-5 gap-3 text-center text-sm">
                {[
                  { icon: Network, label: 'Rental Score Network Effects' },
                  { icon: Users, label: 'Aggregator Distribution (60% lower CAC)' },
                  { icon: Globe, label: 'Diaspora-First Positioning' },
                  { icon: Layers, label: 'Two-Sided Value Prop' },
                  { icon: CreditCard, label: 'Financial Services Layer' },
                ].map((a, i) => (
                  <div key={i} className="p-3 rounded-xl bg-card border border-border">
                    <a.icon className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">{a.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 11: Traction & Validation */}
        <section className="min-h-screen flex items-center justify-center bg-secondary text-secondary-foreground p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-secondary-foreground/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">Traction & Validation</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { value: '500+', label: 'Waitlist Signups' },
                { value: '25', label: 'LOIs Signed' },
                { value: '₦656M', label: 'Potential Annual Rent' },
                { value: '10K+', label: 'Social Media Followers' },
              ].map((s, i) => (
                <div key={i} className="text-center p-6 rounded-2xl bg-secondary-foreground/5">
                  <p className="text-3xl md:text-4xl font-bold mb-1">{s.value}</p>
                  <p className="text-xs opacity-80">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-secondary-foreground/5">
                <h3 className="text-lg font-bold mb-3">Product Status</h3>
                <ul className="space-y-2 text-sm opacity-90">
                  {[
                    'MVP 80% complete — launching Feb 2026',
                    'PWA (web + mobile, no app store friction)',
                    'PalmPay integration finalized',
                    '50+ landlord interviews completed',
                    '20+ landlords committed to early access',
                  ].map((t, i) => (
                    <li key={i} className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-secondary-foreground/5">
                <h3 className="text-lg font-bold mb-3">Community & Distribution</h3>
                <ul className="space-y-2 text-sm opacity-90">
                  {[
                    '5 aggregators recruited & ready',
                    '3 PM companies in pilot discussions',
                    '"The Landlord\'s Edge" newsletter: 500 subscribers',
                    'Twitter/X: 2,500 followers',
                    'LinkedIn: 2,800 connections',
                    'Built authority as THE tenancy law educator',
                  ].map((t, i) => (
                    <li key={i} className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 12: Team */}
        <section className="min-h-screen flex items-center justify-center p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Our Team</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {[
                {
                  name: 'Samuel Akpan',
                  role: 'CEO & Founder',
                  bg: 'bg-primary',
                  exp: [
                    '7+ years in PropTech and Fintech',
                    'Former CMO & COO at Aladdin Digital and Fragvestment Limited',
                    'MBA in Marketing & Strategies from top business school',
                    'Built authority as Nigeria\'s tenancy law educator',
                  ],
                },
                {
                  name: 'Saviour Udoh',
                  role: 'CTO',
                  bg: 'bg-secondary',
                  exp: [
                    '4+ years in software development',
                    'Built platforms serving millions of users',
                    'Expert in mobile and backend development',
                    'Full-stack engineer — architecting Kiataka\'s entire platform',
                  ],
                },
              ].map((member, i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card">
                  <div className={`h-28 ${member.bg} flex items-center justify-center`}>
                    <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                      <Users className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {member.exp.map((e, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 13: The Ask */}
        <section className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8 print:break-after-page">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Rocket className="w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">The Ask</h2>
            </div>

            <div className="my-12">
              <p className="text-xl opacity-80 mb-4">We are raising</p>
              <p className="text-6xl md:text-8xl font-bold mb-4">$500K</p>
              <p className="text-2xl opacity-80">Pre-Seed Round</p>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mt-12">
              {[
                { pct: '40%', use: 'Product & Engineering' },
                { pct: '30%', use: 'Sales & GTM' },
                { pct: '20%', use: 'Operations' },
                { pct: '10%', use: 'Legal & Compliance' },
              ].map((item, i) => (
                <div key={i} className="p-5 rounded-2xl bg-primary-foreground/5">
                  <p className="text-3xl font-bold text-accent mb-2">{item.pct}</p>
                  <p className="text-sm opacity-80">{item.use}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-primary-foreground/5 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold mb-4">18-Month Milestones</h3>
              <div className="grid grid-cols-2 gap-4 text-left text-sm">
                {[
                  '4,000 units on platform',
                  '100 landlords + 10 PMs',
                  '₦195M revenue (Year 1)',
                  'Rental score system live',
                  'Series A ready',
                  '5 aggregator markets',
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-accent shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 14: Contact / Thank You */}
        <section className="min-h-screen flex items-center justify-center bg-primary text-primary-foreground p-8">
          <div className="max-w-4xl mx-auto text-center">
            <img src={kiatakeLogo} alt="Kiataka" className="h-20 mx-auto mb-8 brightness-0 invert" />
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Build the Credit Bureau of African Property
            </h2>
            <p className="text-xl opacity-80 mb-12">
              ₦18 trillion market. Zero infrastructure. First mover advantage.
            </p>

            <div className="space-y-4 text-lg">
              <p><Mail className="w-5 h-5 inline mr-2 opacity-60" />hello@kiataka.ng</p>
              <p><Phone className="w-5 h-5 inline mr-2 opacity-60" />+234 808 574 7342</p>
              <p><MapPin className="w-5 h-5 inline mr-2 opacity-60" />Lagos, Nigeria</p>
            </div>

            <div className="mt-16 pt-8 border-t border-primary-foreground/20 text-sm opacity-60">
              <p>© 2026 Kiataka. All rights reserved.</p>
              <p className="mt-2">This presentation is confidential and intended for potential investors only.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page { size: 16in 9in landscape; margin: 0; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          section { page-break-after: always; page-break-inside: avoid; height: 100vh; width: 100vw; }
          section:last-child { page-break-after: auto; }
        }
      `}</style>
    </>
  );
};

export default PitchDeck;
