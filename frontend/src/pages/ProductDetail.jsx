/* ==================== OLD CODE (COMMENTED OUT) ====================
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      }));
      alert('Successfully added to your cart!');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', margin: '100px', color: '#f97316' }}>Loading Product...</div>;
  if (!product) return <div style={{ textAlign: 'center', margin: '100px', color: '#ef4444' }}>Product Not Found</div>;

  return (
    <div className="product-detail-wrapper" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {// [orig comment] Breadcrumb Navigation }
      <div style={{ color: '#a1a1aa', marginBottom: '20px', fontSize: '0.95rem' }}>
        <Link to="/" style={{ color: '#f97316' }}>Home</Link> / <Link to="/shop" style={{ color: '#f97316' }}>Shop</Link> / {product.category} / <span style={{ color: '#fff' }}>{product.name}</span>
      </div>

      <div className="product-detail">
        {// [orig comment] Left Side: Image }
        <div className="detail-image-container">
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
        </div>

        {// [orig comment] Right Side: Information Block }
        <div className="detail-info">
          
          <h2 style={{ fontSize: '2.8rem', marginBottom: '10px' }}>{product.name}</h2>

          <p className="detail-price" style={{ fontSize: '2.5rem', margin: '15px 0' }}>₹{product.price.toFixed(2)}</p>

          {// [orig comment] Description }
          <div style={{ marginBottom: '25px' }}>
            <h4 style={{ color: '#fff', marginBottom: '10px' }}>Product Description</h4>
            <p style={{ color: '#a1a1aa', lineHeight: '1.8' }}>{product.description}</p>
          </div>

          {// [orig comment] Cart & Stock Actions }
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button onClick={handleAddToCart} className="btn" style={{ flexGrow: '1', padding: '18px', fontSize: '1.2rem' }}>
              Add to Shopping Cart
            </button>
          </div>
          
          <p style={{ marginTop: '20px', color: product.stock > 0 ? '#10b981' : '#ef4444', fontWeight: '600' }}>
            {product.stock > 0 ? `● In Stock (${product.stock} units available)` : `● Temporarily Out of Stock`}
          </p>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
==================== END OLD CODE ==================== */

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addedNotice, setAddedNotice] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      }));
      setAddedNotice(true);
      setTimeout(() => setAddedNotice(false), 2600);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', margin: '80px', color: 'var(--sl-muted)' }}>Loading product...</div>;
  if (!product) return <div style={{ textAlign: 'center', margin: '80px', color: '#b91c1c' }}>Product Not Found</div>;

  return (
    <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
      <div style={{ color: 'var(--sl-muted)', marginBottom: '20px', fontSize: '12px' }}>
        <Link to="/" style={{ color: 'var(--sl-forest)', fontWeight: 500 }}>Home</Link>
        {' / '}
        <Link to="/shop" style={{ color: 'var(--sl-forest)', fontWeight: 500 }}>Shop</Link>
        {' / '}
        <span>{product.category}</span>
        {' / '}
        <span style={{ color: 'var(--sl-ink)', fontWeight: 600 }}>{product.name}</span>
      </div>

      <div className="product-detail">
        <div>
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
        </div>

        <div className="detail-info">
          <span className="sl-eyebrow">{product.category || 'FEATURED'}</span>
          <h2>{product.name}</h2>
          <p className="detail-price">₹{Number(product.price).toFixed(2)}</p>

          <div>
            <p style={{ marginTop: '4px' }}>{product.description}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
            <button onClick={handleAddToCart} className="btn" style={{ flex: 1, height: '46px', fontSize: '14px' }}>
              Add to Shopping Bag
            </button>
          </div>

          {addedNotice && (
            <div className="sl-pill sl-pill--delivered" style={{ width: 'fit-content' }}>
              Added to your bag
            </div>
          )}

          <p style={{ marginTop: '8px', fontSize: '13px', fontWeight: 600, color: product.stock > 0 ? 'var(--sl-success-fg)' : '#b91c1c' }}>
            {product.stock > 0 ? `In stock (${product.stock} units available)` : 'Temporarily out of stock'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
