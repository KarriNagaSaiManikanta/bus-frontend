import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditBus() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    busName: "",
    busNumber: "",
    operator: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    duration: "",
    busType: "",
    price: "",
    availableSeats: "",
    totalSeats: "",
    rating: "",
    image: "",
  });

  useEffect(() => {
    getBus();
  }, []);

  async function getBus() {
    const response = await api.get(`/buses/${id}`);
    setFormData(response.data);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.put(`/buses/${id}`, formData);

    navigate("/buses");
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="busName"
          value={formData.busName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="busNumber"
          value={formData.busNumber}
          onChange={handleChange}
        />

        <input
          type="text"
          name="operator"
          value={formData.operator}
          onChange={handleChange}
        />

        <input
          type="text"
          name="from"
          value={formData.from}
          onChange={handleChange}
        />

        <input
          type="text"
          name="to"
          value={formData.to}
          onChange={handleChange}
        />

        <input
          type="text"
          name="departure"
          value={formData.departure}
          onChange={handleChange}
        />

        <input
          type="text"
          name="arrival"
          value={formData.arrival}
          onChange={handleChange}
        />

        <input
          type="text"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
        />

        <input
          type="text"
          name="busType"
          value={formData.busType}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="number"
          name="availableSeats"
          value={formData.availableSeats}
          onChange={handleChange}
        />

        <input
          type="number"
          name="totalSeats"
          value={formData.totalSeats}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />

        <button className="submit-btn">
          Update Bus
        </button>

      </form>
    </div>
  );
}

export default EditBus;