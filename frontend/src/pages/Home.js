import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";
import PageBanner from "../components/PageBanner";

import sareeImg from "../assets/saree.jpg";
import kurtiImg from "../assets/kurti.png";
import lehengaImg from "../assets/lehenga.png";
import gownImg from "../assets/gown.png";
import suitsImg from "../assets/suits.png";

function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState(null);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    setSubError(null);
    try {
      const res = await fetch(`${API_URL}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubscribed(true);
        setEmail("");
      } else {
        setSubError(data.message || "Could not subscribe");
      }
    } catch {
      setSubError("Could not subscribe. Try again.");
    }
  };

  return (
    <div className="home">
      {/* Hero Section - Fullscreen Video-style Banner */}
      <section className="hero-cinematic">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img src={suitsImg} alt="Hero Background" className="hero-bg-image" />
        </div>
        <div className="hero-content-cinematic">
          <div className="hero-badge">NEW COLLECTION 2024</div>
          <h1 className="hero-title-cinematic">Shreyas Boutique</h1>
          <p className="hero-subtitle-cinematic">Where Tradition Meets Contemporary Elegance</p>
          <p className="hero-description-cinematic">
            Discover our exclusive collection of designer sarees, elegant kurtis, 
            majestic lehengas, and sophisticated suits crafted for the modern woman
          </p>
          <div className="hero-buttons-cinematic">
            <Link to="/products" className="btn-hero-primary">
              <span>Explore Collection</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/about" className="btn-hero-secondary">
              Discover Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Categories - Diamond Grid Layout */}
      <section className="categories-diamond">
        <div className="categories-diamond-header">
          <h2>Curated Collections</h2>
          <p>Explore our handpicked categories designed for every occasion</p>
        </div>
        <div className="diamond-grid">
          <div className="diamond-row">
            <Link to="/products?cat=sarees" className="diamond-card diamond-large">
              <div className="diamond-image-wrapper">
                <img src={sareeImg} alt="Sarees" />
                <div className="diamond-overlay"></div>
              </div>
              <div className="diamond-content">
                <h3>Sarees</h3>
                <p>Timeless elegance</p>
                <span className="diamond-link">Shop Now →</span>
              </div>
            </Link>
            <div className="diamond-column">
              <Link to="/products?cat=kurtis" className="diamond-card diamond-small">
                <div className="diamond-image-wrapper">
                  <img src={kurtiImg} alt="Kurtis" />
                  <div className="diamond-overlay"></div>
                </div>
                <div className="diamond-content">
                  <h3>Kurtis</h3>
                  <span className="diamond-link">Explore →</span>
                </div>
              </Link>
              <Link to="/products?cat=lehengas" className="diamond-card diamond-small">
                <div className="diamond-image-wrapper">
                  <img src={lehengaImg} alt="Lehengas" />
                  <div className="diamond-overlay"></div>
                </div>
                <div className="diamond-content">
                  <h3>Lehengas</h3>
                  <span className="diamond-link">Explore →</span>
                </div>
              </Link>
            </div>
          </div>
          <div className="diamond-row">
            <Link to="/products?cat=suits" className="diamond-card diamond-wide">
              <div className="diamond-image-wrapper">
                <img src={suitsImg} alt="Suits" />
                <div className="diamond-overlay"></div>
              </div>
              <div className="diamond-content">
                <h3>Designer Suits</h3>
                <p>Perfect for every celebration</p>
                <span className="diamond-link">Shop Now →</span>
              </div>
            </Link>
            <Link to="/products" className="diamond-card diamond-square">
              <div className="diamond-image-wrapper">
                <img src={gownImg} alt="Gowns" />
                <div className="diamond-overlay"></div>
              </div>
              <div className="diamond-content">
                <h3>Gowns & More</h3>
                <span className="diamond-link">View All →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Zigzag Showcase */}
      <section className="featured-showcase">
        <div className="showcase-header">
          <h2>Featured Highlights</h2>
          <p>Handpicked pieces from our exclusive collection</p>
        </div>
        <div className="showcase-carousel">
          <div className="showcase-item showcase-left">
            <div className="showcase-image-container">
              <img src={sareeImg} alt="Heritage Silk Saree" />
              <div className="showcase-badge">BESTSELLER</div>
            </div>
            <div className="showcase-info">
              <h3>Heritage Silk Saree</h3>
              <p>Traditional craftsmanship meets modern design in this exquisite piece.</p>
              <div className="showcase-features">
                <span className="feature-tag">✨ Premium Silk</span>
                <span className="feature-tag">🎨 Hand-embroidered</span>
                <span className="feature-tag">📏 Custom Sizing</span>
              </div>
              <div className="showcase-details">
                <div className="detail-item">
                  <span className="detail-label">Material:</span>
                  <span className="detail-value">Pure Silk with Zari Work</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Occasion:</span>
                  <span className="detail-value">Wedding, Festive, Parties</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Delivery:</span>
                  <span className="detail-value">5-7 business days</span>
                </div>
              </div>
              <Link to="/products" className="showcase-link">Discover More →</Link>
            </div>
          </div>
          <div className="showcase-item showcase-right">
            <div className="showcase-info">
              <h3>Royal Lehenga Set</h3>
              <p>Majestic designs for grand celebrations, perfect for making a statement.</p>
              <div className="showcase-features">
                <span className="feature-tag">👑 Royal Design</span>
                <span className="feature-tag">💎 Stone Work</span>
                <span className="feature-tag">🎀 Free Alterations</span>
              </div>
              <div className="showcase-details">
                <div className="detail-item">
                  <span className="detail-label">Material:</span>
                  <span className="detail-value">Georgette with Embroidery</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Includes:</span>
                  <span className="detail-value">Lehenga, Blouse, Dupatta</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Care:</span>
                  <span className="detail-value">Dry Clean Only</span>
                </div>
              </div>
              <Link to="/products" className="showcase-link">Discover More →</Link>
            </div>
            <div className="showcase-image-container">
              <img src={lehengaImg} alt="Royal Lehenga Set" />
              <div className="showcase-badge">NEW ARRIVAL</div>
            </div>
          </div>
          <div className="showcase-item showcase-left">
            <div className="showcase-image-container">
              <img src={kurtiImg} alt="Designer Kurti" />
              <div className="showcase-badge">TRENDING</div>
            </div>
            <div className="showcase-info">
              <h3>Designer Kurti</h3>
              <p>Contemporary style for everyday elegance with intricate detailing.</p>
              <div className="showcase-features">
                <span className="feature-tag">🌿 Cotton Blend</span>
                <span className="feature-tag">🎨 Block Print</span>
                <span className="feature-tag">📦 Ready Stock</span>
              </div>
              <div className="showcase-details">
                <div className="detail-item">
                  <span className="detail-label">Material:</span>
                  <span className="detail-value">Cotton Blend Fabric</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Fit:</span>
                  <span className="detail-value">Regular Fit, Available S-XL</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Wash:</span>
                  <span className="detail-value">Machine Washable</span>
                </div>
              </div>
              <Link to="/products" className="showcase-link">Discover More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Simple Horizontal Layout */}
      <section className="why-timeline">
        <div className="timeline-header">
          <h2>The Shreyas Experience</h2>
          <p>Discover what makes us your perfect style partner</p>
        </div>
        <div className="why-horizontal">
          <div className="why-item">
            <div className="why-number">1</div>
            <h3>Exclusive Designs</h3>
            <p>Unique pieces you won't find anywhere else, crafted by renowned designers</p>
          </div>
          <div className="why-item">
            <div className="why-number">2</div>
            <h3>Premium Quality</h3>
            <p>Finest fabrics and meticulous craftsmanship that exceeds expectations</p>
          </div>
          <div className="why-item">
            <div className="why-number">3</div>
            <h3>Personal Styling</h3>
            <p>Expert advice and personalized service to help you find your perfect look</p>
          </div>
          <div className="why-item">
            <div className="why-number">4</div>
            <h3>Lifetime Support</h3>
            <p>Alterations, care guidance, and styling tips long after your purchase</p>
          </div>
        </div>
      </section>

      {/* Newsletter - Full Width Banner */}
      <section className="newsletter-banner">
        <div className="newsletter-banner-content">
          <div className="newsletter-left">
            <h2>Stay Fashion Forward</h2>
            <p>Get exclusive access to new collections, special offers, and personalized styling tips</p>
          </div>
          <div className="newsletter-right">
            {subscribed ? (
              <div className="newsletter-success-banner">
                <span className="success-check">✓</span>
                <span>Successfully subscribed!</span>
              </div>
            ) : (
              <form className="newsletter-banner-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-banner-input"
                />
                <button type="submit" className="newsletter-banner-btn">
                  Subscribe Now
                </button>
              </form>
            )}
            {subError && <p className="newsletter-error-banner">{subError}</p>}
          </div>
        </div>
      </section>

      {/* Quick Links - Interactive Grid */}
      <section className="quick-links-grid">
        <div className="quick-links-header">
          <h2>Quick Access</h2>
          <p>Everything you need, just a click away</p>
        </div>
        <div className="links-grid">
          <Link to="/products" className="link-card link-primary">
            <div className="link-card-bg">
              <div className="link-pattern"></div>
            </div>
            <div className="link-card-content">
              <div className="link-icon">🛍️</div>
              <h3>Shop All</h3>
              <p>Browse complete collection</p>
            </div>
            <div className="link-hover-effect"></div>
          </Link>
          <Link to="/contact" className="link-card link-secondary">
            <div className="link-card-bg">
              <div className="link-pattern"></div>
            </div>
            <div className="link-card-content">
              <div className="link-icon">📍</div>
              <h3>Visit Store</h3>
              <p>T. Nagar, Chennai</p>
            </div>
            <div className="link-hover-effect"></div>
          </Link>
          <Link to="/wishlist" className="link-card link-tertiary">
            <div className="link-card-bg">
              <div className="link-pattern"></div>
            </div>
            <div className="link-card-content">
              <div className="link-icon">❤️</div>
              <h3>Wishlist</h3>
              <p>Your saved favorites</p>
            </div>
            <div className="link-hover-effect"></div>
          </Link>
          <Link to="/about" className="link-card link-quaternary">
            <div className="link-card-bg">
              <div className="link-pattern"></div>
            </div>
            <div className="link-card-content">
              <div className="link-icon">👥</div>
              <h3>About Us</h3>
              <p>Our story & mission</p>
            </div>
            <div className="link-hover-effect"></div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
