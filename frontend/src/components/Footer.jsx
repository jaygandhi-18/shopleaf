/* ==================== OLD CODE (COMMENTED OUT) ====================
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: '#09090b',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '40px 20px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ color: '#f97316', marginBottom: '10px' }}>ShopLeaf</h3>
          <p style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Premium E-Commerce Platform.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/about" style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>About Us</Link>
          <Link to="/return" style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Return Policy</Link>
          <Link to="/disclaimer" style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Disclaimer</Link>
        </div>
        
        <div style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} ShopLeaf. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
==================== END OLD CODE ==================== */

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="sl-footer">
      <div className="sl-footer-inner">
        <div className="sl-footer-grid">
          <div>
            <Link to="/" className="sl-footer-brand">
              shopleaf
            </Link>
            <p className="sl-footer-tagline">Good finds for every day.</p>
          </div>

          <div className="sl-footer-col">
            <h4>Shop</h4>
            <div className="sl-footer-links">
              <Link to="/shop?category=Tech">Tech</Link>
              <Link to="/shop?category=Furniture">Furniture</Link>
              <Link to="/shop?category=Clothing">Clothing</Link>
              <Link to="/shop?category=Lifestyle">Lifestyle</Link>
            </div>
          </div>

          <div className="sl-footer-col">
            <h4>Support</h4>
            <div className="sl-footer-links">
              <Link to="/about">About Us</Link>
              <Link to="/return">Shipping &amp; returns</Link>
              <Link to="/disclaimer">Disclaimer</Link>
            </div>
          </div>

          <div className="sl-footer-col">
            <h4>The good finds list</h4>
            <p style={{ fontSize: "12px", color: "var(--sl-on-dark-subtle)" }}>
              Get first dibs on new arrivals and seasonal edits.
            </p>
            <form onSubmit={handleSubscribe} className="sl-newsletter-box">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
            {subscribed && (
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--sl-lime)",
                  marginTop: "6px",
                }}>
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>

        <div className="sl-footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Shopleaf. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link to="/disclaimer">Privacy policy</Link>
            <Link to="/return">Terms of use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
