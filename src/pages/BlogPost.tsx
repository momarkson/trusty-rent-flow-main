import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar, Share2, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { blogPosts } from './Blog';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "dateModified": post.date,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kiataka",
      "logo": {
        "@type": "ImageObject",
        "url": "https://kiataka.com/logo.svg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://kiataka.com/blog/${post.slug}`
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://kiataka.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://kiataka.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://kiataka.com/blog/${post.slug}`
      }
    ]
  };

  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  const shareUrl = `https://kiataka.com/blog/${post.slug}`;
  const shareText = `${post.title} - Kiataka Blog`;

  return (
    <>
      <Helmet>
        <title>{post.title} | Kiataka Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={`${post.category}, property management Nigeria, landlord tips, ${post.title.toLowerCase().split(' ').join(', ')}`} />
        <link rel="canonical" href={`https://kiataka.com/blog/${post.slug}`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://kiataka.com/blog/${post.slug}`} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author} />
        <meta property="article:section" content={post.category} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        
        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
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
          {/* Breadcrumb */}
          <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground">Home</Link></li>
              <li>/</li>
              <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
              <li>/</li>
              <li className="text-foreground truncate">{post.title}</li>
            </ol>
          </nav>

          {/* Article */}
          <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>
              
              <p className="text-xl text-muted-foreground mb-6">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pb-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-medium text-sm">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{post.author}</p>
                    <p className="text-xs">Kiataka Team</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <time dateTime={post.date}>{post.date}</time>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  {post.readTime}
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="h-64 sm:h-96 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 rounded-2xl mb-8" />

            {/* Content */}
            <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-p:text-muted-foreground prose-li:text-muted-foreground prose-a:text-primary prose-strong:text-foreground">
              {post.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={idx}>{paragraph.replace('## ', '')}</h2>;
                }
                if (paragraph.startsWith('### ')) {
                  return <h3 key={idx}>{paragraph.replace('### ', '')}</h3>;
                }
                if (paragraph.startsWith('| ')) {
                  const lines = paragraph.split('\n').filter(l => l.trim());
                  const headers = lines[0].split('|').filter(c => c.trim());
                  const rows = lines.slice(2).map(l => l.split('|').filter(c => c.trim()));
                  return (
                    <div key={idx} className="overflow-x-auto my-6">
                      <table className="min-w-full border border-border rounded-lg overflow-hidden">
                        <thead className="bg-muted">
                          <tr>
                            {headers.map((h, i) => (
                              <th key={i} className="px-4 py-2 text-left text-sm font-semibold text-foreground">{h.trim()}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((row, ri) => (
                            <tr key={ri} className="border-t border-border">
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-4 py-2 text-sm">{cell.trim()}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n');
                  const isOrdered = paragraph.startsWith('1. ');
                  const List = isOrdered ? 'ol' : 'ul';
                  return (
                    <List key={idx} className={isOrdered ? 'list-decimal list-inside' : 'list-disc list-inside'}>
                      {items.map((item, i) => (
                        <li key={i}>{item.replace(/^[\d]+\.\s|^-\s/, '')}</li>
                      ))}
                    </List>
                  );
                }
                return <p key={idx}>{paragraph}</p>;
              })}
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <p className="font-medium text-foreground">Share this article</p>
                <div className="flex items-center gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Author Bio */}
            <div className="mt-8 p-6 bg-muted/50 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="text-primary-foreground font-bold text-lg">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground mb-2">Property Management Expert at Kiataka</p>
                  <p className="text-sm text-muted-foreground">
                    Helping landlords and property managers in Nigeria optimize their rental businesses 
                    through technology and best practices.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="bg-muted/30 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {relatedPosts.map((related) => (
                    <article key={related.slug} className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-elevated transition-all">
                      <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20" />
                      <div className="p-6">
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                          {related.category}
                        </span>
                        <h3 className="font-semibold text-lg text-foreground mt-3 mb-2 hover:text-primary transition-colors">
                          <Link to={`/blog/${related.slug}`}>{related.title}</Link>
                        </h3>
                        <p className="text-sm text-muted-foreground">{related.excerpt}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="py-16 bg-primary text-primary-foreground">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Ready to Simplify Your Property Management?
              </h2>
              <p className="text-primary-foreground/80 mb-8">
                Join thousands of landlords using Kiataka to automate rent collection and manage tenants.
              </p>
              <Link to="/auth">
                <Button size="xl" className="bg-background text-primary hover:bg-background/90">
                  Start Your Free Trial
                </Button>
              </Link>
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

export default BlogPost;
