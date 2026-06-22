import { useEffect, useState } from "react";
import axios from "axios";

function Medicines() {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/medicines"
      );
      console.log(response.data);

      setMedicines(response.data.medicines);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="main-content">
      <h1>Medicines</h1>

      <table className="medicine-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Stock</th>
            <th>Expiry</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((medicine) => (
            <tr key={medicine._id}>
              <td>{medicine.medicineName}</td>
              <td>{medicine.stockQuantity}</td>
              <td>
                {new Date(medicine.expiryDate).toLocaleDateString()}
              </td>
              <td>₹{medicine.sellingPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Medicines;