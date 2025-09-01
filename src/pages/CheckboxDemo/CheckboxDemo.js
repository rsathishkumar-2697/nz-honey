// src/pages/CheckboxDemo/CheckboxDemo.jsx
import React from "react";
import CheckboxTree from "../../components/CheckboxTree/CheckboxTree"; // ✅ path should match exactly
import "./CheckboxDemo.css"; // ✅ filename must be EXACT (case-sensitive)

const CheckboxDemo = () => {
  return (
    <div className="checkbox-demo-page">
      {/* Instructions Section */}
      <div className="demo-instructions">
        <div className="instruction-grid">
          <div className="instruction-card">
            <h3>🌟 Select All</h3>
            <p>Clicking "Select All" checks/unchecks all categories and items</p>
          </div>
          <div className="instruction-card">
            <h3>🍎 Category Selection</h3>
            <p>Selecting "Fruits" or "Vegetables" checks all items in that category</p>
          </div>
          <div className="instruction-card">
            <h3>⚡ Individual Items</h3>
            <p>Selecting individual items updates parent states automatically</p>
          </div>
          <div className="instruction-card">
            <h3>📊 Indeterminate State</h3>
            <p>
              Parent shows dash (-) when some but not all children are selected
            </p>
          </div>
        </div>
      </div>

      {/* Checkbox Tree Component */}
      <div className="checkbox-tree-container">
        <CheckboxTree />
      </div>

      {/* Features Section */}
      <div className="demo-features">
        <h2>Key Features Implemented:</h2>
        <ul className="features-list">
          <li>✅ Three-state checkbox logic (checked, unchecked, indeterminate)</li>
          <li>✅ Downward propagation (parent to children)</li>
          <li>✅ Upward propagation (children to parent)</li>
          <li>✅ Proper indeterminate state handling</li>
          <li>✅ Visual feedback for all states</li>
          <li>✅ Accessible keyboard navigation</li>
          <li>✅ Responsive design</li>
        </ul>
      </div>
    </div>
  );
};

export default CheckboxDemo;
