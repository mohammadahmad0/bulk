import type { NextPage } from "next";
import Head from "next/head";
import { useState } from "react";

const Home: NextPage = () => {
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  const categories = [
    { name: "Electronics & Appliances", icon: "📱", count: "50,000+" },
    { name: "Textiles & Garments", icon: "👕", count: "80,000+" },
    { name: "Food & Beverages", icon: "🍽️", count: "30,000+" },
    { name: "Construction Materials", icon: "🏗️", count: "40,000+" },
    { name: "FMCG & Groceries", icon: "🛒", count: "60,000+" },
    { name: "Cosmetics & Beauty", icon: "💄", count: "25,000+" },
    { name: "Furniture & Home", icon: "🛋️", count: "35,000+" },
    { name: "Sports & Fitness", icon: "⚽", count: "15,000+" },
  ];

  const steps = [
    { 
      number: "01", 
      icon: "🔍", 
      title: "Browse & Search", 
      description: "Find products from verified manufacturers across Pakistan" 
    },
    { 
      number: "02", 
      icon: "💬", 
      title: "Request Quote", 
      description: "Get competitive prices directly from manufacturers" 
    },
    { 
      number: "03", 
      icon: "✅", 
      title: "Order & Receive", 
      description: "Place bulk orders and get delivered to your shop" 
    },
  ];

  const manufacturers = [
    {
      name: "Pak Electronics Ltd",
      location: "Karachi, Sindh",
      category: "Electronics",
      rating: 4.8,
      products: "250+",
      logo: "🏢"
    },
    {
      name: "Textile Mills Co",
      location: "Faisalabad, Punjab",
      category: "Textiles",
      rating: 4.9,
      products: "500+",
      logo: "🏭"
    },
    {
      name: "Quality Foods",
      location: "Lahore, Punjab",
      category: "Food & Beverage",
      rating: 4.7,
      products: "180+",
      logo: "🍽️"
    },
    {
      name: "Beauty Cosmetics",
      location: "Islamabad",
      category: "Cosmetics",
      rating: 4.9,
      products: "320+",
      logo: "💄"
    },
  ];

  const features = [
    { icon: "✓", title: "Verified Manufacturers", description: "Every supplier is thoroughly verified with business documents" },
    { icon: "💰", title: "Factory Direct Prices", description: "Cut middlemen costs and buy at wholesale prices" },
    { icon: "🚚", title: "Reliable Delivery", description: "Track your orders from factory to your shop" },
    { icon: "🔒", title: "Secure Payments", description: "Multiple payment options with buyer protection" },
    { icon: "📞", title: "24/7 Support", description: "Dedicated support team via phone, WhatsApp, and chat" },
    { icon: "⭐", title: "Quality Guarantee", description: "Return and refund policy for damaged products" },
  ];

  const stats = [
    { number: "1000+", label: "Verified Manufacturers", icon: "🏭" },
    { number: "500K+", label: "Products Available", icon: "📦" },
    { number: "10K+", label: "Happy Retailers", icon: "🛍️" },
    { number: "50+", label: "Cities Covered", icon: "🌍" },
  ];

  const testimonials = [
    {
      quote: "This platform has revolutionized how I source products for my shop. Direct manufacturer contact saves me 30% on costs!",
      name: "Ahmed Hassan",
      business: "General Store Owner",
      location: "Lahore",
      rating: 5,
    },
    {
      quote: "Best B2B platform in Pakistan. Quality products, timely delivery, and excellent customer support.",
      name: "Fatima Khan",
      business: "Boutique Owner",
      location: "Islamabad",
      rating: 5,
    },
    {
      quote: "I can now compete with bigger stores because I get the same wholesale prices as them!",
      name: "Bilal Akram",
      business: "Electronics Shop",
      location: "Karachi",
      rating: 5,
    },
  ];

  return (
    <>
      <Head>
        <title>Pakistan's Largest B2B Marketplace</title>
        <meta name="description" content="Connect directly with verified manufacturers. Buy wholesale at factory prices." />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </Head>

      <div className="page-wrapper">
        {/* Navigation Header */}
        <header className="header">
          <div className="header-content">
            <div className="logo">
              <div className="logo-text">🇵🇰 B2B Market</div>
            </div>

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search products, categories, or manufacturers..."
                className="search-input"
              />
              <button className="search-button">🔍</button>
            </div>

            <div className="header-actions">
              <button 
                className="lang-toggle"
                onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
              >
                {language === 'en' ? 'English' : 'اردو'}
              </button>
              <button className="btn-seller">Become a Seller</button>
              <button className="btn-signin">Sign In</button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <div className="hero-left">
              <h1 className="hero-heading">
                {language === 'en' 
                  ? "Pakistan's Largest B2B Marketplace" 
                  : "پاکستان کی سب سے بڑی B2B مارکیٹ پلیس"}
              </h1>
              <p className="hero-subheading">
                {language === 'en'
                  ? "Connect directly with verified manufacturers. Buy wholesale at factory prices."
                  : "براہ راست مینوفیکچررز سے رابطہ کریں۔ فیکٹری قیمتوں پر تھوک خریداری کریں۔"}
              </p>
              <div className="hero-buttons">
                <button className="btn-primary">Browse Products</button>
                <button className="btn-secondary">Request Quote</button>
              </div>
              <div className="trust-indicators">
                <div className="trust-item">✓ 1000+ Verified Manufacturers</div>
                <div className="trust-item">✓ 500,000+ Products</div>
                <div className="trust-item">✓ Trusted by 10,000+ Retailers</div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-illustration">
                <div className="floating-card">
                  <span className="illustration-emoji">🏭</span>
                  <span className="illustration-emoji">🚚</span>
                  <span className="illustration-emoji">🛍️</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="categories">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Browse thousands of products from top manufacturers</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count} products</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="how-it-works">
          <div className="section-header">
            <h2 className="section-title">Start Buying in 3 Simple Steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                {index < steps.length - 1 && <div className="step-arrow">→</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Manufacturers */}
        <section className="manufacturers">
          <div className="section-header">
            <h2 className="section-title">Trusted by Leading Manufacturers</h2>
            <p className="section-subtitle">Join thousands of verified suppliers growing their business</p>
          </div>
          <div className="manufacturers-grid">
            {manufacturers.map((manufacturer, index) => (
              <div key={index} className="manufacturer-card">
                <div className="manufacturer-logo">{manufacturer.logo}</div>
                <div className="verified-badge">✓ Verified</div>
                <h3 className="manufacturer-name">{manufacturer.name}</h3>
                <p className="manufacturer-location">📍 {manufacturer.location}</p>
                <p className="manufacturer-category">{manufacturer.category}</p>
                <div className="manufacturer-footer">
                  <div className="manufacturer-rating">⭐ {manufacturer.rating}</div>
                  <div className="manufacturer-products">{manufacturer.products} Products</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="features">
          <div className="section-header">
            <h2 className="section-title">Why Shop Owners Trust Us</h2>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Counter */}
        <section className="stats">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials">
          <div className="section-header">
            <h2 className="section-title">What Our Retailers Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.name[0]}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-business">{testimonial.business}</div>
                    <div className="author-location">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta">
          <h2 className="cta-heading">Ready to Grow Your Business?</h2>
          <p className="cta-subheading">Join thousands of retailers buying smarter with direct manufacturer access</p>
          <div className="cta-buttons">
            <button className="btn-cta-primary">Start Shopping Now</button>
            <button className="btn-cta-secondary">Register as Manufacturer</button>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-column">
              <h4 className="footer-title">Company</h4>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">For Buyers</h4>
              <ul className="footer-links">
                <li><a href="#">How to Buy</a></li>
                <li><a href="#">Request Quote</a></li>
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Payment Methods</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">For Sellers</h4>
              <ul className="footer-links">
                <li><a href="#">Become a Seller</a></li>
                <li><a href="#">Seller Dashboard</a></li>
                <li><a href="#">Success Stories</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Returns</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="social-icons">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">WhatsApp</a>
            </div>
            <div className="footer-copyright">
              © 2025 B2B Market. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .page-wrapper {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          margin: 0;
          padding: 0;
        }

        /* Header */
        .header {
          background: white;
          height: 80px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 1000;
          padding: 0 5%;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          gap: 2rem;
        }

        .logo-text {
          font-size: 24px;
          font-weight: 800;
          color: #0D4C3E;
        }

        .search-bar {
          flex: 1;
          max-width: 600px;
          position: relative;
        }

        .search-input {
          width: 100%;
          padding: 12px 50px 12px 20px;
          border: 2px solid #E5E7EB;
          border-radius: 12px;
          font-size: 15px;
          outline: none;
          transition: all 0.3s;
        }

        .search-input:focus {
          border-color: #0D4C3E;
          box-shadow: 0 0 0 3px rgba(13,76,62,0.1);
        }

        .search-button {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          padding: 5px 10px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .lang-toggle {
          padding: 8px 16px;
          border: 1px solid #E5E7EB;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .lang-toggle:hover {
          border-color: #0D4C3E;
        }

        .btn-seller {
          background: linear-gradient(135deg, #F89C1C 0%, #E67E00 100%);
          color: white;
          padding: 10px 24px;
          border-radius: 8px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-seller:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(248,156,28,0.4);
        }

        .btn-signin {
          background: transparent;
          color: #0D4C3E;
          border: 2px solid #0D4C3E;
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-signin:hover {
          background: #0D4C3E;
          color: white;
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%);
          padding: 100px 5% 80px 5%;
          min-height: 600px;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }

        .hero-heading {
          font-size: 56px;
          font-weight: 800;
          line-height: 1.2;
          color: #1F2937;
          margin: 0 0 20px 0;
        }

        .hero-subheading {
          font-size: 20px;
          color: #6B7280;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          margin-bottom: 40px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #0D4C3E 0%, #0A3D32 100%);
          color: white;
          padding: 16px 40px;
          font-size: 18px;
          border-radius: 12px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(13,76,62,0.3);
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(13,76,62,0.4);
        }

        .btn-secondary {
          background: white;
          color: #0D4C3E;
          border: 2px solid #0D4C3E;
          padding: 16px 40px;
          font-size: 18px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          background: #F9FAFB;
        }

        .trust-indicators {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
        }

        .trust-item {
          font-size: 14px;
          color: #0D4C3E;
          font-weight: 500;
        }

        .hero-illustration {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .floating-card {
          display: flex;
          gap: 30px;
          animation: float 3s ease-in-out infinite;
        }

        .illustration-emoji {
          font-size: 80px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        /* Categories */
        .categories {
          background: white;
          padding: 80px 5%;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-title {
          font-size: 42px;
          font-weight: 800;
          color: #1F2937;
          margin: 0 0 16px 0;
        }

        .section-subtitle {
          font-size: 18px;
          color: #6B7280;
          margin: 0;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .category-card {
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.08);
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
        }

        .category-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .category-name {
          font-size: 18px;
          font-weight: 600;
          color: #1F2937;
          margin: 0 0 8px 0;
        }

        .category-count {
          font-size: 14px;
          color: #6B7280;
          margin: 0;
        }

        /* How It Works */
        .how-it-works {
          background: linear-gradient(180deg, #F9FAFB 0%, white 100%);
          padding: 80px 5%;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }

        .step-card {
          background: white;
          border: 2px solid #E5E7EB;
          border-radius: 20px;
          padding: 40px;
          position: relative;
          overflow: hidden;
          min-height: 250px;
          text-align: center;
        }

        .step-number {
          position: absolute;
          top: -20px;
          left: 20px;
          font-size: 72px;
          font-weight: 800;
          color: #F0FDF4;
          z-index: 0;
        }

        .step-icon {
          font-size: 48px;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }

        .step-title {
          font-size: 22px;
          font-weight: 700;
          color: #1F2937;
          margin: 0 0 12px 0;
          position: relative;
          z-index: 1;
        }

        .step-description {
          font-size: 15px;
          color: #6B7280;
          line-height: 1.6;
          margin: 0;
          position: relative;
          z-index: 1;
        }

        /* Manufacturers */
        .manufacturers {
          background: white;
          padding: 80px 5%;
        }

        .manufacturers-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .manufacturer-card {
          background: white;
          border: 1px solid #E5E7EB;
          border-radius: 16px;
          padding: 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .manufacturer-card:hover {
          border-color: #0D4C3E;
          box-shadow: 0 8px 24px rgba(13,76,62,0.15);
        }

        .manufacturer-logo {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          margin: 0 auto 16px;
        }

        .verified-badge {
          background: #0D4C3E;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          display: inline-block;
          margin-bottom: 12px;
          font-weight: 600;
        }

        .manufacturer-name {
          font-size: 18px;
          font-weight: 600;
          color: #1F2937;
          margin: 0 0 8px 0;
        }

        .manufacturer-location {
          font-size: 14px;
          color: #6B7280;
          margin: 0 0 4px 0;
        }

        .manufacturer-category {
          font-size: 13px;
          color: #9CA3AF;
          margin: 0 0 16px 0;
        }

        .manufacturer-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid #E5E7EB;
        }

        .manufacturer-rating {
          font-size: 14px;
          font-weight: 600;
          color: #F59E0B;
        }

        .manufacturer-products {
          font-size: 13px;
          color: #6B7280;
        }

        /* Features */
        .features {
          background: white;
          padding: 80px 5%;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .feature-card {
          background: linear-gradient(135deg, #F9FAFB 0%, white 100%);
          border-radius: 16px;
          padding: 32px;
          text-align: center;
          border: 1px solid #E5E7EB;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #0D4C3E 0%, #0A3D32 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 32px;
          margin: 0 auto 20px;
        }

        .feature-title {
          font-size: 20px;
          font-weight: 700;
          color: #1F2937;
          margin: 0 0 12px 0;
        }

        .feature-description {
          font-size: 15px;
          color: #6B7280;
          line-height: 1.6;
          margin: 0;
        }

        /* Stats */
        .stats {
          background: linear-gradient(135deg, #0D4C3E 0%, #0A3D32 100%);
          padding: 60px 5%;
          text-align: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .stat-item {
          color: white;
        }

        .stat-icon {
          font-size: 40px;
          margin-bottom: 12px;
        }

        .stat-number {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 16px;
          color: rgba(255,255,255,0.9);
        }

        /* Testimonials */
        .testimonials {
          background: #F9FAFB;
          padding: 80px 5%;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .testimonial-card {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        }

        .testimonial-stars {
          color: #F59E0B;
          font-size: 18px;
          margin-bottom: 20px;
        }

        .testimonial-quote {
          font-size: 16px;
          line-height: 1.8;
          color: #4B5563;
          font-style: italic;
          margin: 0 0 24px 0;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .author-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 3px solid #0D4C3E;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #0D4C3E 0%, #0A3D32 100%);
          color: white;
        }

        .author-name {
          font-weight: 700;
          color: #1F2937;
          margin-bottom: 4px;
        }

        .author-business {
          font-size: 14px;
          color: #6B7280;
        }

        .author-location {
          font-size: 13px;
          color: #9CA3AF;
        }

        /* CTA */
        .cta {
          background: linear-gradient(135deg, #0D4C3E 0%, #0A3D32 100%);
          padding: 100px 5%;
          text-align: center;
          color: white;
        }

        .cta-heading {
          font-size: 48px;
          font-weight: 800;
          margin: 0 0 20px 0;
        }

        .cta-subheading {
          font-size: 20px;
          margin: 0 0 40px 0;
          color: rgba(255,255,255,0.9);
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .btn-cta-primary {
          background: white;
          color: #0D4C3E;
          padding: 18px 48px;
          font-size: 18px;
          border-radius: 12px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(255,255,255,0.2);
          transition: all 0.3s;
        }

        .btn-cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(255,255,255,0.3);
        }

        .btn-cta-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
          padding: 18px 48px;
          font-size: 18px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-cta-secondary:hover {
          background: rgba(255,255,255,0.1);
        }

        /* Footer */
        .footer {
          background: #1F2937;
          color: white;
          padding: 60px 5% 30px 5%;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto 40px;
        }

        .footer-title {
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 20px 0;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-links a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: white;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }

        .social-icons {
          display: flex;
          gap: 20px;
        }

        .social-icons a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          transition: color 0.3s;
        }

        .social-icons a:hover {
          color: white;
        }

        .footer-copyright {
          color: rgba(255,255,255,0.7);
          font-size: 14px;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
          }

          .categories-grid,
          .manufacturers-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid,
          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .stats-grid,
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero-heading {
            font-size: 42px;
          }
        }

        @media (max-width: 768px) {
          .header-content {
            flex-wrap: wrap;
            height: auto;
            padding: 15px 0;
          }

          .search-bar {
            order: 3;
            width: 100%;
            max-width: 100%;
          }

          .categories-grid,
          .manufacturers-grid,
          .steps-grid,
          .features-grid,
          .testimonials-grid,
          .stats-grid,
          .footer-content {
            grid-template-columns: 1fr;
          }

          .hero-heading {
            font-size: 36px;
          }

          .section-title {
            font-size: 32px;
          }

          .hero-buttons,
          .cta-buttons {
            flex-direction: column;
          }

          .btn-primary,
          .btn-secondary,
          .btn-cta-primary,
          .btn-cta-secondary {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default Home;
