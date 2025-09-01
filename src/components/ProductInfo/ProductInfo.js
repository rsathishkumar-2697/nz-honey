import React, { useState } from 'react';
import './ProductInfo.css';

const ProductInfo = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('500g');

  const sizes = [
    { label: '250g', price: 24.99 },
    { label: '500g', price: 39.99 },
    { label: '1kg', price: 69.99 }
  ];

  const handleQuantityChange = (action) => {
    if (action === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const getCurrentPrice = () => {
    const currentSize = sizes.find(size => size.label === selectedSize);
    return currentSize ? currentSize.price : 39.99;
  };

  return (
    <div className="product-info">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <span>Home</span>
        <span className="separator">/</span>
        <span>Shop</span>
        <span className="separator">/</span>
        <span>Honey</span>
      </nav>

      {/* Product Title */}
      <h1 className="product-title">Manuka Honey</h1>
      
      {/* Product Subtitle */}
      <p className="product-subtitle">UMF™ 24+ MGO 1122+</p>

      {/* Rating */}
      <div className="rating-container">
        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className="star filled">★</span>
          ))}
        </div>
        <span className="rating-text">(128 reviews)</span>
      </div>

      {/* Price */}
      <div className="price-container">
        <span className="current-price">${getCurrentPrice()}</span>
        <span className="original-price">$49.99</span>
      </div>

      {/* Product Description */}
      <div className="product-description">
        <p>
          Premium New Zealand Manuka Honey with guaranteed UMF™ 24+ rating. 
          Sustainably sourced from pristine native Manuka forests, this honey 
          delivers exceptional purity and potency.
        </p>
      </div>

      {/* Size Selection */}
      <div className="size-selection">
        <label className="section-label">Size:</label>
        <div className="size-options">
          {sizes.map((size) => (
            <button
              key={size.label}
              className={`size-option ${selectedSize === size.label ? 'active' : ''}`}
              onClick={() => setSelectedSize(size.label)}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selection */}
      <div className="quantity-selection">
        <label className="section-label">Quantity:</label>
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange('decrease')}
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className="quantity-value">{quantity}</span>
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange('increase')}
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="add-to-cart-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="8" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
            <circle cx="19" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" stroke="currentColor" strokeWidth="2"/>
          </svg>
          Add to Cart
        </button>
        <button className="buy-now-btn">Buy Now</button>
        <button className="wishlist-btn" aria-label="Add to wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </div>

      {/* Product Features */}
      <div className="product-features">
        <div className="feature">
          <div className="feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <span>UMF™ Certified</span>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <span>Premium Quality</span>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <span>Raw & Unprocessed</span>
        </div>
      </div>

      {/* Shipping Info */}
      <div className="shipping-info">
        <div className="shipping-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M16 3h5v5M4 20L20.2 3.8M21 16v5h-5M3 8V3h5" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>Free shipping on orders over $50</span>
        </div>
        <div className="shipping-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>Express delivery available</span>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;