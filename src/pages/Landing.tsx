import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Building2, Shield, Users, TrendingUp, Bell, Receipt, 
  Wrench, CheckCircle2, ArrowRight, Star, Menu, X, 
  AlertTriangle, Zap, CreditCard, Globe, Award, Lock, Home,
  Clock, Camera, FileCheck, Eye, Phone, Gift, ChevronDown,
  MapPin, Mail, MessageSquare, BarChart3, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import kiatakeLogo from '@/assets/kiatake-logo.svg';

const Landing: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Kiataka",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, iOS, Android",
    "description": "Nigeria's first rental credit score platform. Real-time property management, verified tenants, digital receipts.",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "NGN" }
  };

  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Kiataka",
    "url": "https://kiataka.com",
    "description": "Building Nigeria's first rental credit score system",
    "contactPoint": { "@type": "ContactPoint", "email": "hello@kiataka.com" },
    "sameAs": ["https://twitter.com/kiataka", "https://linkedin.com/company/kiataka", "https://instagram.com/kiataka"]
  };

  const scrollToWaitlist = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Kiataka - Your Rent Payments Should Build Your Credit Score</title>
        <meta name="description" content="Nigeria's first rental credit score platform. Real-time property management, verified tenants, digital receipts. Join 500+ landlords preparing for our April launch." />
        <meta name="keywords" content="rental credit score Nigeria, property management Nigeria, rent collection app, landlord software, tenant verification, PropTech Nigeria" />
        <link rel="canonical" href="https://kiataka.com" />
        <meta property="og:title" content="Kiataka - Your Rent Payments Should Build Your Credit Score" />
        <meta property="og:description" content="Real-time property management. Verified tenants. Digital receipts. Join 500+ landlords preparing for our April launch." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kiataka.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kiataka - Your Rent Payments Should Build Your Credit Score" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationData)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2">
                <img src={kiatakeLogo} alt="Kiataka Logo" className="w-8 h-8" />
                <span className="text-xl font-bold text-primary">Kiataka</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8">
                <a href="#problem" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">The Problem</a>
                <a href="#solution" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Solution</a>
                <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">How It Works</a>
                <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Benefits</a>
                <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">FAQ</a>
                <Link to="/blog" className="text-sm font-medium text-muted-foreground hover:text-secondary transition-colors">Blog</Link>
              </div>
              
              <div className="hidden md:block">
                <Button onClick={scrollToWaitlist} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Join the Waitlist
                </Button>
              </div>

              <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-border animate-fade-in">
                <div className="flex flex-col gap-4">
                  <a href="#problem" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>The Problem</a>
                  <a href="#solution" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>Solution</a>
                  <a href="#how-it-works" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
                  <a href="#benefits" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
                  <a href="#faq" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                  <Link to="/blog" className="text-base font-medium text-foreground py-2" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
                  <Button onClick={() => { setMobileMenuOpen(false); scrollToWaitlist(); }} className="w-full bg-accent hover:bg-accent/90 mt-2">
                    Join the Waitlist
                  </Button>
                </div>
              </div>
            )}
          </nav>
        </header>

        <main>
          {/* ===== HERO SECTION ===== */}
          <section className="relative overflow-hidden py-16 sm:py-20 lg:py-32">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-secondary/5 to-accent/8" />
            <div className="absolute top-20 left-10 w-32 h-32 sm:w-64 sm:h-64 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-40 h-40 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-3xl" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 border border-accent/20">
                  <Star size={14} className="fill-accent text-accent" />
                  Launching April 2026 • Join the Waitlist
                </div>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  Your Rent Payments Should <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Build Your Credit Score</span>
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Real-time property management. Verified tenants. Digital receipts. Join <strong className="text-foreground">500+ landlords</strong> preparing for our April launch.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
                  <Button onClick={scrollToWaitlist} size="xl" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Join the Waitlist
                    <ArrowRight size={18} />
                  </Button>
                  <a href="#how-it-works">
                    <Button variant="outline" size="xl" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10">
                      See How It Works
                    </Button>
                  </a>
                </div>

                <p className="text-sm text-muted-foreground mt-6">
                  500+ landlords and tenants already signed up. Launching soon.
                </p>
              </div>
            </div>
          </section>

          {/* ===== PROBLEM SECTION ===== */}
          <section id="problem" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-destructive/5 via-background to-warning/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4">
                  <AlertTriangle size={14} />
                  The Broken System
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Nigeria's ₦18 Trillion Rental Market is Broken
                </h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                {/* For Landlords */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border">
                  <div className="text-3xl mb-4">🏠</div>
                  <h3 className="text-xl font-bold text-foreground mb-4">For Landlords</h3>
                  <p className="text-muted-foreground">
                    You lose ₦1-2M annually to fraud. You manage properties on WhatsApp and Excel. You have <strong className="text-foreground">no way to verify</strong> if tenants are reliable before they move in.
                  </p>
                </div>

                {/* For Tenants */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border">
                  <div className="text-3xl mb-4">😤</div>
                  <h3 className="text-xl font-bold text-foreground mb-4">For Tenants</h3>
                  <p className="text-muted-foreground">
                    You've paid on time for 5 years, but still pay 2 years rent upfront every time you move. Your good payment history <strong className="text-foreground">means nothing</strong>. No one trusts your word.
                  </p>
                </div>

                {/* For Everyone */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border">
                  <div className="text-3xl mb-4">💸</div>
                  <h3 className="text-xl font-bold text-foreground mb-4">For Everyone</h3>
                  <p className="text-muted-foreground">
                    60% of rent is paid in cash with no receipts. Properties are managed blind. Trust is a handshake. <strong className="text-foreground">The system doesn't work.</strong>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ===== SOLUTION SECTION ===== */}
          <section id="solution" className="py-16 sm:py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <div className="inline-flex items-center gap-2 bg-success/10 text-success px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4">
                  <Zap size={14} />
                  The Solution
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Kiataka Changes Everything
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">One platform. Two sides. Real-time transparency.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
                {/* For Landlords */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border-2 border-primary">
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                    <Building2 size={24} />
                    For Landlords
                  </h3>
                  <ul className="space-y-4">
                    {[
                      'Manage all properties in one dashboard',
                      'Real-time rent tracking with instant notifications',
                      'Digital receipts generated automatically',
                      'Verified tenants with rental credit scores',
                      'Stop fraud before it happens',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 size={20} className="text-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* For Tenants */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border-2 border-accent">
                  <h3 className="text-xl font-bold text-accent mb-6 flex items-center gap-2">
                    <Users size={24} />
                    For Tenants
                  </h3>
                  <ul className="space-y-4">
                    {[
                      'Build your rental credit score (0-1000)',
                      'Prove reliability to future landlords',
                      'Access better apartments with high scores',
                      'Pay less upfront as your score grows',
                      'Your rent finally counts for something',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 size={20} className="text-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ===== HOW IT WORKS ===== */}
          <section id="how-it-works" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-primary/5 via-background to-accent/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  How Kiataka Works
                </h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {[
                  { step: '1', title: 'Sign Up', description: 'Landlords and tenants create free accounts. It takes 2 minutes.', icon: Users },
                  { step: '2', title: 'Track Payments', description: 'Every rent payment is recorded digitally. Instant receipts. Real-time tracking.', icon: Receipt },
                  { step: '3', title: 'Build Your Score', description: 'Tenants earn points for on-time payments. Landlords see verified tenant scores. Trust is built automatically.', icon: TrendingUp },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== SOCIAL PROOF ===== */}
          <section className="py-16 sm:py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Why 500+ Landlords Trust Kiataka
                </h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
                {[
                  { quote: "I manage 12 properties in Lagos from London. I never know if my caretaker is lying. Kiataka will change that.", name: "Chidi O.", role: "Diaspora Landlord, UK" },
                  { quote: "I've paid on time for 7 years but landlords still treat me like I'm unreliable. A rental score would change my life.", name: "Amara N.", role: "Tenant, Lagos" },
                  { quote: "I lose at least ₦1M every year to vacancy fraud. If Kiataka can verify occupancy in real-time, I'm signing up immediately.", name: "Dr. Tunde A.", role: "Landlord, Lekki" },
                ].map((t, i) => (
                  <div key={i} className="bg-card rounded-2xl p-6 sm:p-8 border border-border">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={16} className="fill-warning text-warning" />
                      ))}
                    </div>
                    <blockquote className="text-muted-foreground mb-6 italic">"{t.quote}"</blockquote>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground mt-8">Based on our survey of 500+ Nigerian landlords and tenants.</p>
            </div>
          </section>

          {/* ===== BENEFITS SECTION ===== */}
          <section id="benefits" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-secondary/5 via-background to-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  What You Get When You Sign Up
                </h2>
              </div>
              
              {/* Landlord Benefits */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2 justify-center">
                  <Building2 size={24} />
                  For Landlords
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {[
                    { icon: Eye, title: 'Real-Time Dashboard', description: 'See every property, tenant, payment, and receipt in one place. Stop managing on WhatsApp.' },
                    { icon: Shield, title: 'Fraud Prevention', description: 'Photo-verified maintenance. Payment notifications. Vacancy tracking. No more blind trust.' },
                    { icon: Award, title: 'Verified Tenants', description: 'See tenant credit scores before signing a lease. Rent to people with proven payment history.' },
                    { icon: Receipt, title: 'Digital Receipts', description: 'Every payment generates an instant receipt. Send via WhatsApp or email. Tax-ready documentation.' },
                    { icon: Globe, title: 'Diaspora-Friendly', description: 'Manage your Lagos properties from London, Dubai, or Houston. Real-time visibility from anywhere.' },
                  ].map((f, i) => (
                    <article key={i} className="bg-card rounded-2xl p-5 sm:p-6 border border-border hover:shadow-elevated transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                        <f.icon size={20} className="text-primary" />
                      </div>
                      <h4 className="text-base font-semibold text-foreground mb-2">{f.title}</h4>
                      <p className="text-sm text-muted-foreground">{f.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Tenant Benefits */}
              <div>
                <h3 className="text-xl font-bold text-accent mb-6 flex items-center gap-2 justify-center">
                  <Users size={24} />
                  For Tenants
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {[
                    { icon: TrendingUp, title: 'Portable Credit Score', description: 'Your Kiataka Score (0-1000) follows you. High score = better apartments + less upfront.' },
                    { icon: CheckCircle2, title: 'Proof of Reliability', description: "Finally, a way to prove you're a good tenant. No more starting from zero every move." },
                    { icon: CreditCard, title: 'Access to Financing', description: 'Future: Use your score to access rent financing. Pay monthly instead of 2 years upfront.' },
                    { icon: Home, title: 'Better Apartments', description: 'Landlords prefer high-score tenants. You get first pick of properties.' },
                    { icon: Target, title: 'Build Your Future', description: 'Your rental score can help you qualify for mortgages. Your rent is building your credit.' },
                  ].map((f, i) => (
                    <article key={i} className="bg-card rounded-2xl p-5 sm:p-6 border border-border hover:shadow-elevated transition-all">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                        <f.icon size={20} className="text-accent" />
                      </div>
                      <h4 className="text-base font-semibold text-foreground mb-2">{f.title}</h4>
                      <p className="text-sm text-muted-foreground">{f.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ===== TRUST INDICATORS ===== */}
          <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary via-secondary to-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-center text-primary-foreground mb-10">
                Built For Nigerian Real Estate
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                {[
                  { icon: Home, label: 'Purpose-built for Nigerian property laws and payment systems' },
                  { icon: CreditCard, label: 'Integrates with local banks and mobile money' },
                  { icon: Lock, label: 'Bank-level security for all transactions' },
                  { icon: Phone, label: 'Works on any phone (no smartphone required for basic features)' },
                  { icon: MapPin, label: 'Nigerian team that understands your challenges' },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
                      <item.icon size={20} className="text-primary-foreground" />
                    </div>
                    <p className="text-xs sm:text-sm text-primary-foreground/90">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== PRICING SECTION ===== */}
          <section className="py-16 sm:py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Simple, Transparent Pricing
                </h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
                {/* Tenants */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border-2 border-accent">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-accent mb-2">For Tenants</h3>
                    <p className="text-3xl font-bold text-foreground">Free Forever</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {['Free to create profile', 'Free to build rental score', 'Free digital receipts', 'Free maintenance tracking'].map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 size={16} className="text-success shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground mb-2">Premium services:</p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li>• Rent financing: 5% origination fee</li>
                      <li>• Score verification: ₦2,000</li>
                      <li>• Renter's insurance: From ₦5,000/year</li>
                    </ul>
                  </div>
                </div>

                {/* Landlords */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border-2 border-primary relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-primary mb-2">For Landlords</h3>
                    <p className="text-sm text-muted-foreground">Only Pay When You Get Paid</p>
                    <p className="text-3xl font-bold text-foreground mt-2">7%</p>
                    <p className="text-sm text-muted-foreground">on rent collected</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {['No monthly fees', 'No setup costs', 'Only pay when tenants pay rent'].map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 size={16} className="text-success shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground mb-1">Example:</p>
                    <p className="text-sm text-muted-foreground">Tenant pays ₦125,000 monthly rent</p>
                    <p className="text-sm text-muted-foreground">Your fee: <strong className="text-foreground">₦8,750</strong></p>
                    <p className="text-xs text-success mt-2">You save: 10+ hours admin + ₦100,000+ in fraud prevention</p>
                  </div>
                </div>

                {/* Property Managers */}
                <div className="bg-card rounded-2xl p-6 sm:p-8 border-2 border-secondary">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-secondary mb-2">For Property Managers</h3>
                    <p className="text-sm text-muted-foreground">Scale Without Limits</p>
                  </div>
                  <div className="space-y-3 mb-6">
                    {[
                      { plan: 'Starter', units: 'Up to 50 units', price: '₦35,000/mo' },
                      { plan: 'Growth', units: 'Up to 200 units', price: '₦60,000/mo' },
                      { plan: 'Enterprise', units: '200+ units', price: 'Custom' },
                    ].map((p, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-secondary/5 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">{p.plan}</p>
                          <p className="text-xs text-muted-foreground">{p.units}</p>
                        </div>
                        <span className="font-bold text-secondary">{p.price}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">All plans include: Unlimited properties, multi-user accounts, client portal, automated reporting, team management, priority support</p>
                </div>
              </div>
            </div>
          </section>

          {/* ===== URGENCY / EARLY ADOPTER ===== */}
          <section className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-accent/10 via-background to-primary/10">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex items-center gap-2 bg-warning/10 text-warning px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4">
                <Gift size={14} />
                Limited Offer
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the First 50 Landlords
              </h2>
              <p className="text-muted-foreground mb-8">
                We're launching April 2026. The first sets of landlords on our waitlist get:
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 text-left max-w-lg mx-auto mb-8">
                {[
                  { emoji: '🎁', text: '3 months completely FREE (₦47,000 value)' },
                  { emoji: '🏅', text: 'Founding member badge on your profile' },
                  { emoji: '⚡', text: 'Priority onboarding — we set everything up for you' },
                  { emoji: '📞', text: 'Direct access to founder — your feedback shapes the product' },
                ].map((b, i) => (
                  <div key={i} className="flex items-start gap-3 bg-card p-4 rounded-xl border border-border">
                    <span className="text-xl">{b.emoji}</span>
                    <span className="text-sm text-muted-foreground">{b.text}</span>
                  </div>
                ))}
              </div>

              <Button onClick={scrollToWaitlist} size="xl" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Claim Your Spot
                <ArrowRight size={18} />
              </Button>
            </div>
          </section>

          {/* ===== FAQ SECTION ===== */}
          <section id="faq" className="py-16 sm:py-20 lg:py-28">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Frequently Asked Questions
                </h2>
              </div>
              
              <Accordion type="single" collapsible className="space-y-3">
                {[
                  { q: 'How much does Kiataka cost?', a: 'For Landlords: ₦47,000/year (or 5% of rent processed — whichever is lower). The first 50 landlords on our waitlist get 3 months FREE. For Tenants: Completely FREE. You even get ₦10,000 in rent financing credit when we launch.' },
                  { q: 'When does Kiataka launch?', a: "April 2026. If you join the waitlist now, you'll get early access before the public launch." },
                  { q: 'Is my data safe?', a: "Yes. We're fully compliant with Nigerian Data Protection Regulation (NDPR). Bank-level encryption. Your data is never shared without your permission." },
                  { q: 'How do rental credit scores work?', a: 'Every on-time payment increases your score. Late or missed payments decrease it. Your score is portable — it follows you when you move. Landlords can request to see your score when you apply for an apartment.' },
                  { q: "I'm a landlord managing properties from abroad. Will this work for me?", a: "Yes! 40% of our early users are diaspora landlords. You can manage everything from anywhere with internet. Real-time updates. WhatsApp notifications. Full visibility from London, Dubai, or Houston." },
                  { q: "What if my landlord/tenant doesn't use Kiataka?", a: "You can still build your score! For tenants: Upload your own payment receipts manually. For landlords: Invite your tenants to join — it's free for them." },
                  { q: 'What payment methods do you accept?', a: 'We integrate with Paystack, so tenants can pay via bank transfer, card, or USSD. Landlords can also record cash payments manually for tenants who prefer to pay offline.' },
                  { q: 'Can I import my existing tenant data?', a: "Yes! We'll help you import your current tenant list. The first 50 landlords get white-glove onboarding — we'll set everything up for you." },
                ].map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-4 bg-card">
                    <AccordionTrigger className="text-sm sm:text-base text-left hover:no-underline font-semibold">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* ===== FINAL CTA ===== */}
          <section id="final-cta" className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Transform Your Rental Experience?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-8">
                Join 500+ landlords and tenants building the future of Nigerian rentals.
              </p>
              
              <Button onClick={scrollToWaitlist} size="xl" className="bg-accent hover:bg-accent/90 text-accent-foreground mb-4">
                Join the Waitlist — It's Free
                <ArrowRight size={18} />
              </Button>
              
              <p className="text-sm text-muted-foreground">
                No credit card required. No commitment. Just early access when we launch in April.
              </p>
            </div>
          </section>
        </main>

        {/* ===== FOOTER ===== */}
        <footer className="bg-primary text-primary-foreground py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* About */}
              <div className="sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <img src={kiatakeLogo} alt="Kiataka" className="w-8 h-8 brightness-0 invert" />
                  <span className="text-xl font-bold">Kiataka</span>
                </div>
                <p className="text-sm text-primary-foreground/70">
                  Nigeria's first rental credit score platform. Building trust infrastructure for Africa's ₦18 trillion rental market.
                </p>
              </div>

              {/* Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-primary-foreground/70">
                  <li><a href="#problem" className="hover:text-primary-foreground transition-colors">About Us</a></li>
                  <li><a href="#how-it-works" className="hover:text-primary-foreground transition-colors">How It Works</a></li>
                  <li><a href="#benefits" className="hover:text-primary-foreground transition-colors">Pricing</a></li>
                  <li><a href="#faq" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
                  <li><Link to="/blog" className="hover:text-primary-foreground transition-colors">Blog</Link></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm text-primary-foreground/70">
                  <li className="flex items-center gap-2">
                    <Mail size={14} />
                    hello@kiataka.com
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone size={14} />
                    +234 808 574 7342
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin size={14} />
                    Lagos, Nigeria
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map((s, i) => (
                    <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-xs font-medium hover:bg-white/20 transition-colors">
                      {s[0]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/50">
              <p>© {new Date().getFullYear()} Kiataka. All rights reserved. 🇳🇬 Registered in Nigeria</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Landing;
