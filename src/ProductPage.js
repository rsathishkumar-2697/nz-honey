import React, { useState } from "react";

export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState("125g");
  const [paymentOption, setPaymentOption] = useState("one-time");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-wide">NZ Honey Co.</span>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            {["Shop", "Explore", "About", "Rewards", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-600 hover:text-black transition"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Product Image */}
        <div className="flex justify-center">
          <div className="relative w-80 h-80 md:w-[400px] md:h-[400px]">
            <img
              src="/manuka.png"
              alt="Manuka Honey"
              className="object-contain w-full h-full rounded-2xl shadow-md"
            />
            <button className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white border rounded-full w-10 h-10 shadow flex items-center justify-center">
              ◀
            </button>
            <button className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white border rounded-full w-10 h-10 shadow flex items-center justify-center">
              ▶
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold">Manuka Honey</h1>
          <p className="mt-2 text-lg text-gray-700">UMF™ 24+ | MGO 1122+</p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            For those times in life when quality comes first. This pure UMF™ 24+
            Manuka Honey is sourced from wild and rugged locations around
            Aotearoa New Zealand.
          </p>

          {/* Rating */}
          <div className="flex gap-2 mt-4 items-center">
            <span className="text-yellow-500 text-lg">★★★★★</span>
            <span className="text-sm text-gray-500">825 Reviews</span>
          </div>

          {/* Certifications */}
          <div className="flex gap-4 mt-6">
            <img src="/cert1.png" alt="cert" className="h-10" />
            <img src="/cert2.png" alt="cert" className="h-10" />
            <img src="/cert3.png" alt="cert" className="h-10" />
          </div>
        </div>
      </section>

      {/* Product Options */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Thumbnails */}
        <div className="grid grid-cols-2 gap-4">
          {["/thumb1.png", "/thumb2.png", "/thumb3.png", "/thumb4.png"].map(
            (src, idx) => (
              <img
                key={idx}
                src={src}
                alt="thumb"
                className="rounded-xl border shadow-sm object-cover w-full h-40"
              />
            )
          )}
        </div>

        {/* Options */}
        <div>
          {/* Size selector */}
          <h3 className="font-semibold mb-2">Size (Select One)</h3>
          <div className="flex gap-3 mb-6">
            {["125g", "250g", "500g"].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-5 py-2 rounded-xl border font-medium transition ${
                  selectedSize === size
                    ? "border-black bg-gray-100"
                    : "border-gray-300 hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Payment options */}
          <h3 className="font-semibold mb-2">Payment Options</h3>
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setPaymentOption("one-time")}
              className={`px-5 py-3 rounded-xl border font-medium transition flex-1 ${
                paymentOption === "one-time"
                  ? "border-black bg-gray-100"
                  : "border-gray-300 hover:border-black"
              }`}
            >
              One-time $55.88
            </button>
            <button
              onClick={() => setPaymentOption("subscribe")}
              className={`px-5 py-3 rounded-xl border font-medium transition flex-1 ${
                paymentOption === "subscribe"
                  ? "border-black bg-gray-100"
                  : "border-gray-300 hover:border-black"
              }`}
            >
              Subscribe $44.70
            </button>
          </div>

          {/* Quantity + Cart */}
          <h3 className="font-semibold mb-2">Quantity</h3>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-1 border rounded-lg hover:bg-gray-100"
            >
              -
            </button>
            <span className="text-lg font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-3 py-1 border rounded-lg hover:bg-gray-100"
            >
              +
            </button>
          </div>
          <button className="w-full py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-900 transition">
            Add to Cart
          </button>
        </div>
      </section>

      {/* Bundle & Delivery */}
      <section className="container mx-auto px-4 py-12">
        <div className="rounded-2xl border p-6 flex flex-col gap-3 bg-gray-50 shadow-sm">
          <h3 className="font-bold text-lg">Beauty Bundle</h3>
          <p className="text-sm text-gray-600">
            Includes UMF 20+, UMF 24+, and Wooden Spoon. Save 10%
          </p>
          <button className="px-6 py-3 bg-black text-white rounded-xl self-start hover:bg-gray-900 transition">
            Add Bundle to Cart
          </button>
        </div>

        <div className="mt-6 grid gap-2 text-gray-700 text-sm">
          <p>🚚 Free delivery on orders over $30</p>
          <p>📦 Estimated delivery: Jun 9 - Jun 13</p>
          <p>💳 AfterPay available</p>
        </div>

        {/* Scale + Taste */}
        <div className="mt-8">
          <h4 className="font-semibold mb-2">UMF™ Scale</h4>
          <div className="flex gap-2 text-xs">
            {["10+", "15+", "20+", "24+", "26+", "28+", "30+"].map((level) => (
              <span
                key={level}
                className={`px-3 py-1 rounded-full ${
                  level === "24+"
                    ? "bg-black text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {level}
              </span>
            ))}
          </div>

          <h4 className="font-semibold mt-6 mb-2">Taste Profile</h4>
          <input
            type="range"
            min="0"
            max="10"
            defaultValue="5"
            className="w-full accent-yellow-500"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-gray-600">
          <p>© {new Date().getFullYear()} NZ Honey Co. All rights reserved.</p>
          <nav className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-black transition"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
