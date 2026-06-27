import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const cities = [
  "Hyderabad",
  "Bangalore",
  "Chennai",
  "Goa",
  "Vijayawada",
  "Visakhapatnam",
  "Mumbai",
  "Pune",
  "Delhi",
  "Kolkata",
];

const cityPoints = {
  Hyderabad: ["MGBS", "Ameerpet", "Kukatpally", "Miyapur"],
  Bangalore: ["Majestic", "Hebbal", "Yelahanka", "Electronic City"],
  Chennai: ["Koyambedu", "Guindy", "Tambaram", "T. Nagar"],
  Goa: ["Panaji", "Mapusa", "Margao", "Vasco"],
  Vijayawada: ["PNBS", "Benz Circle", "Governorpet", "Auto Nagar"],
  Visakhapatnam: ["RTC Complex", "Maddilapalem", "NAD Junction", "Gajuwaka"],
  Mumbai: ["Dadar", "Borivali", "Andheri", "Sion"],
  Pune: ["Swargate", "Shivaji Nagar", "Wakad", "Hinjewadi"],
  Delhi: ["Kashmere Gate", "Anand Vihar", "RK Ashram", "ISBT"],
  Kolkata: ["Esplanade", "Howrah", "Salt Lake", "Sealdah"],
};

function AddBus() {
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
    boardingPoint: "",
    dropPoint: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "from") {
      setFormData((prev) => ({
        ...prev,
        from: value,
        boardingPoint: "",
      }));
      return;
    }

    if (name === "to") {
      setFormData((prev) => ({
        ...prev,
        to: value,
        dropPoint: "",
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/buses", {
        ...formData,
        price: Number(formData.price),
        availableSeats: Number(formData.availableSeats),
        totalSeats: Number(formData.totalSeats),
        rating: Number(formData.rating),
      });

      toast.success("Bus Added Successfully 🎉");

      setTimeout(() => {
        navigate("/buses");
      }, 1000);

    } catch (err) {
      toast.error("Failed to Add Bus ❌");
    }
  }

  return (
    <div className="form-container">

      {/* ✅ Toast container must be here */}
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />

      <form onSubmit={handleSubmit}>

        <input name="busName" placeholder="Bus Name" value={formData.busName} onChange={handleChange} />
        <input name="busNumber" placeholder="Bus Number" value={formData.busNumber} onChange={handleChange} />
        <input name="operator" placeholder="Operator" value={formData.operator} onChange={handleChange} />

        {/* FROM */}
        <select name="from" value={formData.from} onChange={handleChange}>
          <option value="">Select From City</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        {/* TO */}
        <select name="to" value={formData.to} onChange={handleChange}>
          <option value="">Select Destination City</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        {/* BOARDING */}
        <select name="boardingPoint" value={formData.boardingPoint} onChange={handleChange}>
          <option value="">Select Boarding Point</option>
          {(cityPoints[formData.from] || []).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {/* DROP */}
        <select name="dropPoint" value={formData.dropPoint} onChange={handleChange}>
          <option value="">Select Drop Point</option>
          {(cityPoints[formData.to] || []).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <input name="departure" placeholder="Departure Time" onChange={handleChange} />
        <input name="arrival" placeholder="Arrival Time" onChange={handleChange} />
        <input name="duration" placeholder="Duration" onChange={handleChange} />

        <select name="busType" value={formData.busType} onChange={handleChange}>
          <option value="">Select Bus Type</option>
          <option value="AC Sleeper">AC Sleeper</option>
          <option value="Non AC Sleeper">Non AC Sleeper</option>
          <option value="AC Seater">AC Seater</option>
          <option value="Volvo Multi Axle">Volvo Multi Axle</option>
        </select>

        <input name="price" type="number" placeholder="Price" onChange={handleChange} />
        <input name="availableSeats" type="number" placeholder="Available Seats" onChange={handleChange} />
        <input name="totalSeats" type="number" placeholder="Total Seats" onChange={handleChange} />
        <input name="rating" type="number" step="0.1" placeholder="Rating" onChange={handleChange} />
        <input name="image" placeholder="Image URL" onChange={handleChange} />

        <button type="submit" className="submit-btn">
          Add Bus
        </button>

      </form>
    </div>
  );
}

export default AddBus;