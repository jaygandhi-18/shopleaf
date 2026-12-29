/* ==================== OLD CODE (COMMENTED OUT) ====================
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data.slice(0, 4)); // Featured products
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <div className="hero-banner">
        <h1>Welcome to ShopLeaf</h1>
        <p>Discover the best products at unbeatable prices.</p>
      </div>
      <h2>Featured Products</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
==================== END OLD CODE ==================== */

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/product.css";

const DEPARTMENTS = [
  { id: "Tech", title: "Tech", sub: "Audio, devices & accessories" },
  { id: "Furniture", title: "Furniture", sub: "Seating, tables & storage" },
  { id: "Clothing", title: "Clothing", sub: "Layers, basics & more" },
  { id: "Lifestyle", title: "Lifestyle", sub: "Home, travel & everyday" },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(Array.isArray(data) ? data.slice(0, 4) : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="sl-home">
      {/* Split Hero */}
      <section className="hero-banner">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            THE EVERYDAY EDIT
          </div>
          <h1>Good finds for every day.</h1>
          <p>
            From the tech you reach for to the chair you sink into. Find things
            worth making room for.
          </p>
          <Link
            to="/shop"
            className="btn btn-lime"
            style={{ height: "43px", padding: "0 20px", fontSize: "14px" }}>
            Shop the edit
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
        <div className="hero-media">
          <img
            src="/images/hero-photography.png"
            alt="The everyday edit living room chair"
          />
          <span className="hero-tag">01 / THE LIVING EDIT</span>
        </div>
      </section>

      {/* Department Directory */}
      <section>
        <div className="sl-section-head">
          <h2 style={{ fontSize: "26px", margin: 0 }}>Shop by department</h2>
          <Link to="/shop" className="sl-text-link">
            All departments
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
        <div className="sl-dept-grid">
          {DEPARTMENTS.map((dept) => (
            <Link
              key={dept.id}
              to={`/shop?category=${encodeURIComponent(dept.id)}`}
              className="sl-dept-tile">
              <span className="sl-icon-box">
                {dept.id === "Tech" && (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                )}
                {dept.id === "Furniture" && (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                )}
                {dept.id === "Clothing" && (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8">
                    <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                  </svg>
                )}
                {dept.id === "Lifestyle" && (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8">
                    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                  </svg>
                )}
              </span>
              <div className="sl-dept-text">
                <div className="sl-dept-title">{dept.title}</div>
                <div className="sl-dept-sub">{dept.sub}</div>
              </div>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--sl-muted)"
                strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section>
        <div className="sl-section-head">
          <div>
            <span className="sl-eyebrow">CURRENT FAVORITES</span>
            <h2>The bestseller list</h2>
          </div>
          <Link to="/shop" className="btn btn-outline">
            View all products
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
        {loading ? (
          <div
            style={{
              color: "var(--sl-muted)",
              padding: "24px 0",
              fontSize: "14px",
            }}>
            Loading products...
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Editorial Banner */}
      <section className="sl-editorial">
        <img
          src="/images/home-collection.png"
          alt="The home collection sunlit living room"
        />
        <div className="sl-editorial-copy">
          <span className="sl-eyebrow">THE HOME COLLECTION</span>
          <h2>Make room for slow days.</h2>
          <p>
            Warm textures and timeless furniture for the spaces you return to
            every day.
          </p>
          <Link
            to="/shop?category=Furniture"
            className="sl-text-link"
            style={{ marginTop: "6px" }}>
            Explore furniture
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="sl-benefits">
        <div className="sl-benefit-item">
          <span className="sl-icon-box sl-icon-box--sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8">
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </span>
          <div>
            <div className="sl-benefit-title">Free shipping</div>
            <div className="sl-benefit-sub">On orders over ₹1,500</div>
          </div>
        </div>
        <div className="sl-benefit-item">
          <span className="sl-icon-box sl-icon-box--sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
          </span>
          <div>
            <div className="sl-benefit-title">Easy 30-day returns</div>
            <div className="sl-benefit-sub">
              A little room to change your mind
            </div>
          </div>
        </div>
        <div className="sl-benefit-item">
          <span className="sl-icon-box sl-icon-box--sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
          </span>
          <div>
            <div className="sl-benefit-title">Real people, real help</div>
            <div className="sl-benefit-sub">Reach us Monday to Friday</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
