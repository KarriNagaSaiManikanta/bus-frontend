import { useEffect, useState } from "react";
import api from "../services/api";
import TicketCard from "../components/TicketCard";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      setLoading(true);
      const res = await api.get("/bookings");
      setBookings(res.data);
    } catch (error) {
      console.log("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }

  // ✅ CANCEL FUNCTION
  async function handleCancel(id) {
    try {
      await api.delete(`/bookings/${id}`);

      // remove from UI instantly
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (error) {
      console.log("Cancel error:", error);
    }
  }

  return (
    <div className="bookings-container">
      <h1>My Bookings</h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : bookings.length === 0 ? (
        <h2>No Bookings Found</h2>
      ) : (
        bookings.map((booking) => (
          <TicketCard
            key={booking.id}
            booking={booking}
            onCancel={handleCancel}   // ✅ PASS CANCEL
          />
        ))
      )}
    </div>
  );
}

export default MyBookings;