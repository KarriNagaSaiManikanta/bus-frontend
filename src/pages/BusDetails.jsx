import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function BusDetails() {
  const { id } = useParams();

  const [bus, setBus] = useState(null);

  useEffect(() => {
    getBus();
  }, []);

  async function getBus() {
    try {
      const response = await api.get(`/buses/${id}`);
      setBus(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!bus) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img src={bus.image} alt={bus.busName} />

      <h1>{bus.busName}</h1>

      <p>Operator: {bus.operator}</p>

      <h3>Route</h3>
      <p>{bus.from} ➝ {bus.to}</p>

      <h3>Departure</h3>
      <p>{bus.departure}</p>

      <h3>Arrival</h3>
      <p>{bus.arrival}</p>

      <h3>Duration</h3>
      <p>{bus.duration}</p>

      <h3>Bus Type</h3>
      <p>{bus.busType}</p>

      <h3>Seats</h3>
      <p>{bus.availableSeats} / {bus.totalSeats}</p>

      <h3>Price</h3>
      <p>₹ {bus.price}</p>

      <h3>Rating</h3>
      <p>{bus.rating}</p>

      <h3>Bus Number</h3>
      <p>{bus.busNumber}</p>
    </div>
  );
}

export default BusDetails;