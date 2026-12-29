/* ==================== OLD CODE (COMMENTED OUT) ====================
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>
        <Link to={`/product/${product._id}`} className="btn">View Details</Link>
      </div>
    </div>
  );
};

export default ProductCard;
==================== END OLD CODE ==================== */

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-image-wrap">
        <img src={product.imageUrl} alt={product.name} className="product-image" />
        {product.stock > 0 && product.stock <= 5 && (
          <span className="product-badge product-badge--lime">Low stock</span>
        )}
      </div>
      <div className="product-info">
        <span className="product-cat">{product.category || 'FEATURED'}</span>
        <h3>{product.name}</h3>
        <p className="price">₹{Number(product.price).toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
