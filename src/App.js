import React, { useState } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProductSection from "./components/ProductSection/ProductSection";
import CheckboxDemo from "./pages/CheckboxDemo/CheckboxDemo";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("product");

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="app-nav">
        <div className="nav-container">
          <div className="nav-links">
            <button
              className={`nav-link ${currentPage === "product" ? "active" : ""}`}
              onClick={() => setCurrentPage("product")}
            >
              Task 1: Product Page
            </button>
            <button
              className={`nav-link ${currentPage === "checkbox" ? "active" : ""}`}
              onClick={() => setCurrentPage("checkbox")}
            >
              Task 2: Checkbox Component
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        {currentPage === "product" && (
          <>
            <Header />
            <ProductSection />
            <Footer />
          </>
        )}
        {currentPage === "checkbox" && <CheckboxDemo />}
      </main>
    </div>
  );
}

export default App;