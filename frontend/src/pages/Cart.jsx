/* ==================== OLD CODE (COMMENTED OUT) ====================
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, addToCart } from '../redux/cartSlice';
import '../styles/cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQty = (item, qty) => {
    if (qty > 0) {
      dispatch(addToCart({ ...item, qty }));
    }
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/shop">Go Shopping</Link></p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.productId} className="cart-item">
                <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => handleUpdateQty(item, item.qty - 1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => handleUpdateQty(item, item.qty + 1)}>+</button>
                  </div>
                  <button onClick={() => handleRemove(item.productId)} className="btn-remove">Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            <button onClick={() => navigate('/checkout')} className="btn btn-checkout">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
==================== END OLD CODE ==================== */

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, addToCart } from '../redux/cartSlice';
import '../styles/cart.css';

const FREE_SHIPPING = 1500;

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQty = (item, qty) => {
    if (qty > 0) {
      dispatch(addToCart({ ...item, qty }));
    }
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING - totalPrice);
  const progressPct = Math.min(100, (totalPrice / FREE_SHIPPING) * 100);

  return (
    <div className="cart-container">
      <span className="sl-eyebrow">YOUR BAG</span>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="sl-page-card" style={{ textAlign: 'center', marginTop: '16px' }}>
          <p style={{ marginBottom: '16px' }}>Your cart is empty.</p>
          <Link to="/shop" className="btn">Go Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div style={{ background: 'var(--sl-sage)', padding: '14px 16px', borderRadius: '9px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: 'var(--sl-forest)', marginBottom: '8px' }}>
                <span>{remaining > 0 ? `Add ₹${remaining.toFixed(2)} more for free shipping` : 'Free shipping unlocked!'}</span>
                <span className="tabular-nums">₹{totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ height: '6px', background: '#ffffff', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{ width: `${progressPct}%`, height: '100%', background: 'var(--sl-forest)', borderRadius: '99px', transition: 'width 0.3s ease' }} />
              </div>
            </div>

            {cartItems.map((item) => (
              <div key={item.productId} className="cart-item">
                <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>₹{Number(item.price).toFixed(2)}</p>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div className="qty-controls">
                      <button onClick={() => handleUpdateQty(item, item.qty - 1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => handleUpdateQty(item, item.qty + 1)}>+</button>
                    </div>
                    <button onClick={() => handleRemove(item.productId)} className="btn-remove" style={{ marginTop: '12px' }}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            <button onClick={() => navigate('/checkout')} className="btn btn-checkout">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
