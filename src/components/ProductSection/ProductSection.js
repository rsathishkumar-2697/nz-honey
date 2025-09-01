import React  from 'react';
import ProductImages from '../ProductImages/ProductImages';
import ProductInfo from '../ProductInfo/ProductInfo';
import './ProductSection.css';

const ProductSection = () => {
  return (
    <section className="product-section">
      <div className="container">
        <div className="product-grid">
          <ProductImages />
          <ProductInfo />
        </div>
      </div>
    </section>
  );
};

export default ProductSection;