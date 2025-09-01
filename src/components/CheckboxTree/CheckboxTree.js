import React, { useState } from "react";
import "./CheckboxTree.css";

const CheckboxTree = () => {
  // Initial data structure
  const initialData = {
    selectAll: {
      id: "selectAll",
      label: "Select All",
      checked: false,
      indeterminate: false,
      children: ["fruits", "vegetables"],
    },
    fruits: {
      id: "fruits",
      label: "Fruits",
      checked: false,
      indeterminate: false,
      parent: "selectAll",
      children: ["apple", "banana", "orange", "grape"],
    },
    vegetables: {
      id: "vegetables",
      label: "Vegetables",
      checked: false,
      indeterminate: false,
      parent: "selectAll",
      children: ["carrot", "broccoli", "spinach", "tomato"],
    },
    apple: { id: "apple", label: "Apple", checked: false, indeterminate: false, parent: "fruits" },
    banana: { id: "banana", label: "Banana", checked: false, indeterminate: false, parent: "fruits" },
    orange: { id: "orange", label: "Orange", checked: false, indeterminate: false, parent: "fruits" },
    grape: { id: "grape", label: "Grape", checked: false, indeterminate: false, parent: "fruits" },
    carrot: { id: "carrot", label: "Carrot", checked: false, indeterminate: false, parent: "vegetables" },
    broccoli: { id: "broccoli", label: "Broccoli", checked: false, indeterminate: false, parent: "vegetables" },
    spinach: { id: "spinach", label: "Spinach", checked: false, indeterminate: false, parent: "vegetables" },
    tomato: { id: "tomato", label: "Tomato", checked: false, indeterminate: false, parent: "vegetables" },
  };

  const [treeData, setTreeData] = useState(initialData);

  // 🔼 Update parent states
  const updateParentStates = (data, nodeId) => {
    const node = data[nodeId];
    if (!node.parent) return data;

    const parent = data[node.parent];
    const siblings = parent.children.map((childId) => data[childId]);

    const checkedSiblings = siblings.filter((s) => s.checked).length;
    const indeterminateSiblings = siblings.filter((s) => s.indeterminate).length;

    const newParentState =
      checkedSiblings === siblings.length
        ? { checked: true, indeterminate: false }
        : checkedSiblings > 0 || indeterminateSiblings > 0
        ? { checked: false, indeterminate: true }
        : { checked: false, indeterminate: false };

    const updatedData = {
      ...data,
      [parent.id]: { ...parent, ...newParentState },
    };

    return updateParentStates(updatedData, parent.id);
  };

  // 🔽 Update children states
  const updateChildrenStates = (data, nodeId, checked) => {
    const node = data[nodeId];
    let updatedData = { ...data };

    if (node.children) {
      node.children.forEach((childId) => {
        updatedData[childId] = {
          ...updatedData[childId],
          checked,
          indeterminate: false,
        };
        updatedData = updateChildrenStates(updatedData, childId, checked);
      });
    }
    return updatedData;
  };

  // ✅ Handle checkbox change
  const handleCheckboxChange = (nodeId) => {
    setTreeData((prevData) => {
      const node = prevData[nodeId];
      const newChecked = !node.checked;

      let updatedData = {
        ...prevData,
        [nodeId]: { ...node, checked: newChecked, indeterminate: false },
      };

      updatedData = updateChildrenStates(updatedData, nodeId, newChecked);
      updatedData = updateParentStates(updatedData, nodeId);

      return updatedData;
    });
  };

  // 🎨 Render checkbox
  const renderCheckbox = (node) => (
    <div className="checkbox-item" key={node.id}>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={node.checked}
          ref={(input) => input && (input.indeterminate = node.indeterminate)}
          onChange={() => handleCheckboxChange(node.id)}
          className="checkbox-input"
        />
        <span className="checkbox-text">{node.label}</span>
      </label>

      {node.children && (
        <div className="checkbox-children">
          {node.children.map((childId) => renderCheckbox(treeData[childId]))}
        </div>
      )}
    </div>
  );

  return (
    <div className="checkbox-tree">
      <h2>Nested Checkbox Component</h2>
      {renderCheckbox(treeData.selectAll)}

      {/* Debug */}
      <div className="debug-info">
        <h3>Selected Items:</h3>
        <div className="selected-items">
          {Object.values(treeData)
            .filter((n) => n.checked)
            .map((n) => (
              <span key={n.id} className="selected-item">
                {n.label}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CheckboxTree;

