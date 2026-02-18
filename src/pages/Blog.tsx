import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, ChevronRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import kiatakeLogo from '@/assets/kiatake-logo.svg';

// Blog posts data
const blogPosts = [
  {
    slug: 'reduce-late-rent-payments',
    title: '5 Ways to Reduce Late Rent Payments',
    excerpt: 'Practical strategies to improve your rent collection rate and maintain positive tenant relationships while ensuring consistent cash flow.',
    content: `Late rent payments are one of the biggest challenges landlords face. Here are five proven strategies to reduce late payments and improve your cash flow.

## 1. Set Up Automatic Payment Reminders

The easiest way to reduce late payments is to remind tenants before rent is due. With Kiataka, you can automate reminders 3 days before the due date, on the due date, and at escalating intervals if payment is late.

## 2. Offer Multiple Payment Methods

Make it easy for tenants to pay. Accept bank transfers, card payments, USSD, and mobile money. The more options you provide, the fewer excuses tenants have for late payments.

## 3. Implement a Clear Late Fee Policy

Document your late fee policy in the tenancy agreement and communicate it clearly. Most landlords charge 5-10% after a grace period of 3-5 days.

## 4. Build Relationships with Your Tenants

Regular communication helps. When tenants feel respected and valued, they're more likely to prioritize rent payments. Address maintenance issues promptly and respond to queries quickly.

## 5. Use Property Management Software

Tools like Kiataka automate the entire rent collection process, from sending invoices to tracking payments and generating receipts. This reduces manual follow-up and ensures nothing falls through the cracks.`,
    date: 'December 15, 2024',
    readTime: '5 min read',
    author: 'Adaeze Okonkwo',
    category: 'Tips',
    image: '/blog/rent-payments.jpg'
  },
  {
    slug: 'tenancy-laws-nigeria',
    title: 'Understanding Tenancy Laws in Nigeria',
    excerpt: 'A comprehensive guide to landlord and tenant rights under Nigerian law. Know your legal obligations and protections.',
    content: `Understanding Nigerian tenancy law is crucial for both landlords and tenants. This guide covers the key legal frameworks you need to know.

## The Recovery of Premises Act

This federal law governs tenancy relationships in Nigeria. Key provisions include:
- Notice periods required for rent increases
- Legal grounds for eviction
- Tenant rights during tenancy

## Lagos State Tenancy Law 2011

Lagos has specific regulations that override federal law within the state:
- Landlords must give 6 months notice for rent increases
- Security deposits are capped at specific amounts
- Strict eviction procedures must be followed

## Key Landlord Obligations

1. Provide a habitable property
2. Make necessary repairs within reasonable time
3. Give proper notice before inspections
4. Return security deposits as per agreement

## Key Tenant Rights

1. Quiet enjoyment of the property
2. Proper notice before eviction
3. Receipt of rent payments
4. Safe and habitable living conditions

## Eviction Process

Eviction in Nigeria must follow due process:
1. Issue proper notice (7 days to 6 months depending on tenancy type)
2. If tenant doesn't vacate, file court action
3. Obtain court judgment
4. Execute judgment through proper legal channels

Never attempt self-help eviction (changing locks, removing belongings) as this is illegal.`,
    date: 'December 10, 2024',
    readTime: '8 min read',
    author: 'Chukwuemeka Obi',
    category: 'Legal',
    image: '/blog/legal.jpg'
  },
  {
    slug: 'screen-tenants-effectively',
    title: 'How to Screen Tenants Effectively',
    excerpt: 'Learn the key factors to consider when evaluating potential tenants for your property and reduce your risk of problematic tenancies.',
    content: `Good tenant screening is the foundation of successful property management. Here's how to evaluate potential tenants effectively.

## Why Screening Matters

A thorough screening process helps you:
- Avoid tenants with poor payment histories
- Reduce property damage risks
- Minimize legal disputes
- Ensure stable, long-term tenancies

## Key Screening Criteria

### 1. Income Verification
Ensure the tenant earns at least 3x the monthly rent. Request:
- Employment letter
- Recent pay slips (last 3 months)
- Bank statements

### 2. Previous Landlord References
Contact their previous landlord to ask:
- Did they pay rent on time?
- Did they maintain the property?
- Would you rent to them again?

### 3. Identification
Verify identity with:
- National ID or Driver's License
- International passport
- Utility bills for address verification

### 4. Employment Verification
Confirm employment by:
- Calling the employer directly
- Requesting an employment letter
- Verifying the company exists

## Red Flags to Watch For

- Reluctance to provide references
- Gaps in rental history
- Multiple job changes in short period
- Rushed decision-making
- Offering to pay several months upfront (sometimes indicates poor credit)

## Using Technology

Platforms like Kiataka help landlords track tenant payment history across their portfolio, building trust scores that make future screening easier.`,
    date: 'December 5, 2024',
    readTime: '6 min read',
    author: 'Funke Adeyemi',
    category: 'Guide',
    image: '/blog/screening.jpg'
  },
  {
    slug: 'maintenance-cost-guide',
    title: 'Property Maintenance Cost Guide for Nigerian Landlords',
    excerpt: 'Budget effectively for property maintenance with this comprehensive cost guide covering common repairs in Nigeria.',
    content: `Understanding maintenance costs helps you budget effectively and avoid being overcharged. Here's a guide to common repair costs in Nigeria.

## Plumbing

| Repair Type | Estimated Cost (₦) |
|-------------|-------------------|
| Minor leaks | 5,000 - 15,000 |
| Toilet repair | 8,000 - 25,000 |
| Water heater repair | 15,000 - 40,000 |
| Pipe replacement | 20,000 - 50,000 |

## Electrical

| Repair Type | Estimated Cost (₦) |
|-------------|-------------------|
| Socket replacement | 3,000 - 8,000 |
| Light fixture | 5,000 - 15,000 |
| Rewiring (per room) | 25,000 - 60,000 |
| Main panel work | 50,000 - 150,000 |

## HVAC (Air Conditioning)

| Service Type | Estimated Cost (₦) |
|--------------|-------------------|
| AC servicing | 8,000 - 15,000 |
| Gas refill | 15,000 - 25,000 |
| Compressor repair | 30,000 - 80,000 |
| Full AC replacement | 150,000 - 500,000 |

## Tips for Managing Costs

1. **Get multiple quotes** - Always get at least 3 quotes for major repairs
2. **Build relationships** - Regular artisans often offer better rates
3. **Preventive maintenance** - Regular servicing prevents expensive repairs
4. **Document everything** - Keep records of all work done

## Using Kiataka for Maintenance

Kiataka's AI-powered maintenance system automatically categorizes requests, suggests typical costs, and helps you track spending across all your properties.`,
    date: 'November 28, 2024',
    readTime: '7 min read',
    author: 'Adaeze Okonkwo',
    category: 'Guide',
    image: '/blog/maintenance.jpg'
  },
  {
    slug: 'maximize-rental-income',
    title: '10 Ways to Maximize Your Rental Income',
    excerpt: 'Strategic tips to increase your rental property returns without major investments.',
    content: `Maximizing rental income doesn't always require large investments. Here are 10 strategies that can boost your returns.

## 1. Regular Rent Reviews

Review rent annually and adjust based on market rates. Even modest increases compound over time.

## 2. Minimize Vacancy Periods

Start advertising 60 days before a tenant moves out. Every empty day costs you money.

## 3. Retain Good Tenants

It's cheaper to keep a good tenant than find a new one. Respond quickly to issues and consider modest rent increases for long-term tenants.

## 4. Add Value-Add Services

Consider offering:
- Furnished options at premium rates
- Parking spaces
- Storage units
- Laundry facilities

## 5. Reduce Operating Costs

- Install energy-efficient lighting
- Fix leaks promptly to reduce water bills
- Maintain equipment to prevent costly repairs

## 6. Screen Tenants Properly

Bad tenants cost money through late payments, property damage, and legal fees.

## 7. Maintain Curb Appeal

Well-maintained properties command higher rents. Simple landscaping and fresh paint go a long way.

## 8. Offer Flexible Lease Terms

Some tenants pay premium for short-term leases. Others prefer discounts for longer commitments.

## 9. Use Technology

Property management platforms like Kiataka reduce your administrative burden and help you identify opportunities to improve cash flow.

## 10. Consider Professional Management

For large portfolios, professional management often pays for itself through better tenant retention and higher rents.`,
    date: 'November 20, 2024',
    readTime: '6 min read',
    author: 'Chukwuemeka Obi',
    category: 'Tips',
    image: '/blog/income.jpg'
  }
];

const categories = ['All', 'Tips', 'Legal', 'Guide', 'News'];

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Kiataka Blog",
    "description": "Tips, guides, and insights for landlords and property managers in Nigeria",
    "url": "https://kiataka.com/blog",
    "blogPost": blogPosts.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.date,
      "author": {
        "@type": "Person",
        "name": post.author
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Blog - Kiataka | Property Management Tips & Guides for Nigerian Landlords</title>
        <meta name="description" content="Expert advice on property management, tenant screening, rent collection, and Nigerian tenancy laws. Learn from experienced landlords and property managers." />
        <meta name="keywords" content="property management blog Nigeria, landlord tips, tenant management guide, rent collection tips, Nigerian real estate" />
        <link rel="canonical" href="https://kiataka.com/blog" />
        
        <meta property="og:title" content="Kiataka Blog - Property Management Tips & Guides" />
        <meta property="og:description" content="Expert advice for Nigerian landlords on property management, tenant screening, and rent collection." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kiataka.com/blog" />
        
        <script type="application/ld+json">{JSON.stringify(blogListSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2">
                <img src={kiatakeLogo} alt="Kiataka" className="w-8 h-8" />
                <span className="text-xl font-bold text-primary">Kiataka</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8">
                <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">Home</Link>
                <Link to="/blog" className="text-sm font-medium text-foreground">Blog</Link>
              </div>
              
              <Link to="/auth">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          </nav>
        </header>

        <main>
          {/* Hero */}
          <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
                  <ArrowLeft size={16} />
                  Back to Home
                </Link>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                  Kiataka Blog
                </h1>
                <p className="text-lg text-muted-foreground">
                  Expert tips, guides, and insights for landlords and property managers in Nigeria. 
                  Learn how to manage properties effectively and maximize your returns.
                </p>
              </div>
            </div>
          </section>

          {/* Search & Filter */}
          <section className="py-8 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
                <div className="relative w-full sm:w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Blog Posts Grid */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No articles found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post) => (
                    <article key={post.slug} className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-elevated transition-all group">
                      <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                            {post.category}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime}
                          </span>
                        </div>
                        <h2 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User size={14} />
                            {post.author}
                          </div>
                          <Link 
                            to={`/blog/${post.slug}`}
                            className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
                          >
                            Read More
                            <ChevronRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Newsletter CTA */}
          <section className="py-16 bg-primary text-primary-foreground">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Get Property Management Tips in Your Inbox
              </h2>
              <p className="text-primary-foreground/80 mb-8">
                Join 5,000+ landlords who receive our weekly newsletter with tips, legal updates, and market insights.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button className="bg-background text-primary hover:bg-background/90">
                  Subscribe
                </Button>
              </form>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <img src={kiatakeLogo} alt="Kiataka" className="w-6 h-6 invert" />
                <span className="font-bold">Kiataka</span>
              </div>
              <p className="text-sm text-background/50">
                © 2024 Kiataka. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Blog;

export { blogPosts };
