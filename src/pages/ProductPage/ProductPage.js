import React from 'react';
import Header from '../../components/Header/Header';
import ProductSection from '../../components/ProductSection/ProductSection';
import ProductDescription from '../../components/ProductDescription/ProductDescription';
import Footer from '../../components/Footer/Footer';
import './ProductPage.css';

const ProductPage = () => {
  return (
    <div className="product-page">
      <Header />
      <ProductSection />
      <ProductDescription />
      <Footer />
    </div>
  );
};

export default ProductPage;