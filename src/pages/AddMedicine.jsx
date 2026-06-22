import { useState } from "react";

function AddMedicine() {
  const [formData, setFormData] = useState({
    medicineName: "",
    batchNumber: "",
    category: "",
    distributor: "",
    costPrice: "",
    sellingPrice: "",
    manufacturingDate: "",
    expiryDate: "",
    stockQuantity: "",
    minimumStockLevel: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    alert("Medicine Added");
  };

  return (
    <div className="form-container">
      <h1>Add Medicine</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="medicineName"
          placeholder="Medicine Name"
          onChange={handleChange}
        />

        <input
          name="batchNumber"
          placeholder="Batch Number"
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          name="distributor"
          placeholder="Distributor"
          onChange={handleChange}
        />

        <input
          name="costPrice"
          placeholder="Cost Price"
          onChange={handleChange}
        />

        <input
          name="sellingPrice"
          placeholder="Selling Price"
          onChange={handleChange}
        />

        <input
          type="date"
          name="manufacturingDate"
          onChange={handleChange}
        />

        <input
          type="date"
          name="expiryDate"
          onChange={handleChange}
        />

        <input
          name="stockQuantity"
          placeholder="Stock Quantity"
          onChange={handleChange}
        />

        <input
          name="minimumStockLevel"
          placeholder="Minimum Stock Level"
          onChange={handleChange}
        />

        <button type="submit">
          Save Medicine
        </button>
      </form>
    </div>
  );
}

export default AddMedicine;