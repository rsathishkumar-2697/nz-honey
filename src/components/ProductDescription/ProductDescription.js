import React, { useState } from 'react';
import './ProductDescription.css';

const ProductDescription = () => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'usage', label: 'Usage & Storage' },
    { id: 'reviews', label: 'Reviews (128)' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return (
          <div className="tab-content">
            <h3>Premium New Zealand Manuka Honey</h3>
            <p>
              Our UMF™ 24+ Manuka Honey is sourced from the pristine wilderness areas of New Zealand, 
              where native Manuka trees bloom for just a few weeks each year. This exceptional honey 
              is renowned for its unique properties and distinctive flavor profile.
            </p>
            <p>
              Each batch is carefully tested and certified to ensure it meets the strict UMF™ standards, 
              guaranteeing authenticity and potency. The UMF™ 24+ rating represents one of the highest 
              activity levels available, making this honey particularly sought after for its wellness properties.
            </p>
            <div className="features-grid">
              <div className="feature-item">
                <strong>Raw & Unprocessed</strong>
                <p>Never heated or filtered to preserve natural enzymes and nutrients</p>
              </div>
              <div className="feature-item">
                <strong>Sustainably Sourced</strong>
                <p>Ethically harvested from protected New Zealand wilderness</p>
              </div>
              <div className="feature-item">
                <strong>Third-Party Tested</strong>
                <p>Independently verified for purity and potency</p>
              </div>
              <div className="feature-item">
                <strong>Premium Quality</strong>
                <p>Carefully selected from the finest Manuka honey harvests</p>
              </div>
            </div>
          </div>
        );
      case 'ingredients':
        return (
          <div className="tab-content">
            <h3>Ingredients</h3>
            <div className="ingredients-list">
              <div className="ingredient-item">
                <strong>100% Pure Manuka Honey</strong>
                <p>Sourced from Leptospermum scoparium (Manuka) trees in New Zealand</p>
              </div>
            </div>
            <div className="certifications">
              <h4>Certifications & Testing</h4>
              <ul>
                <li>UMF™ 24+ Certified</li>
                <li>MGO 1122+ Verified</li>
                <li>Non-GMO</li>
                <li>Gluten-Free</li>
                <li>Raw & Unpasteurized</li>
              </ul>
            </div>
          </div>
        );
      case 'usage':
        return (
          <div className="tab-content">
            <h3>Usage & Storage</h3>
            <div className="usage-section">
              <h4>How to Use</h4>
              <ul>
                <li>Take 1-2 teaspoons daily on an empty stomach</li>
                <li>Can be added to warm (not hot) beverages</li>
                <li>Use as a natural sweetener in recipes</li>
                <li>Apply topically for skin care (patch test first)</li>
              </ul>
            </div>
            <div className="storage-section">
              <h4>Storage Instructions</h4>
              <ul>
                <li>Store in a cool, dry place away from direct sunlight</li>
                <li>Keep lid tightly closed when not in use</li>
                <li>Do not refrigerate - room temperature is ideal</li>
                <li>Natural crystallization may occur - this is normal</li>
              </ul>
            </div>
            <div className="warning-section">
              <h4>Important Notes</h4>
              <p><strong>Warning:</strong> Not suitable for infants under 12 months of age.</p>
            </div>
          </div>
        );
      case 'reviews':
        return (
          <div className="tab-content">
            <div className="reviews-summary">
              <div className="rating-overview">
                <div className="average-rating">
                  <span className="rating-number">4.8</span>
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="star filled">★</span>
                    ))}
                  </div>
                  <span className="review-count">Based on 128 reviews</span>
                </div>
              </div>
            </div>
            <div className="reviews-list">
              <div className="review-item">
                <div className="review-header">
                  <strong>Sarah M.</strong>
                  <div className="review-stars">★★★★★</div>
                </div>
                <p>"Exceptional quality honey! The taste is rich and distinctive. I've been using it for months and can definitely notice the difference in quality compared to regular honey."</p>
                <span className="review-date">2 weeks ago</span>
              </div>
              <div className="review-item">
                <div className="review-header">
                  <strong>Michael R.</strong>
                  <div className="review-stars">★★★★★</div>
                </div>
                <p>"Worth every penny. The UMF certification gives me confidence in the authenticity. Great for daily wellness routine."</p>
                <span className="review-date">1 month ago</span>
              </div>
              <div className="review-item">
                <div className="review-header">
                  <strong>Emma L.</strong>
                  <div className="review-stars">★★★★☆</div>
                </div>
                <p>"High quality product with fast shipping. The honey has a unique taste that takes some getting used to, but the health benefits are worth it."</p>
                <span className="review-date">3 weeks ago</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="product-description">
      <div className="container">
        <div className="tabs-container">
          <div className="tabs-header">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="tabs-content">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;