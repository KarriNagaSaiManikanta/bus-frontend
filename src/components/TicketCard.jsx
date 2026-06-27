import {
  FaBus,
  FaMapMarkerAlt,
  FaClock,
  FaRupeeSign,
  FaCalendarAlt,
  FaChair,
} from "react-icons/fa";

import { cancelBooking } from "../services/bookingApi";
import { toast } from "react-toastify";
import { useState } from "react";

function TicketCard({ booking, onCancel }) {
  const [status, setStatus] = useState(booking.status || "Confirmed");

  const bookingId = booking?.id;

  // ⭐ SAFE DATA (NO N/A ISSUES)
  const departure = booking.departure || booking.travel?.departure || "N/A";
  const arrival = booking.arrival || booking.travel?.arrival || "N/A";
  const duration = booking.duration || booking.travel?.duration || "N/A";

  const journeyDate =
    booking.travel?.date ||
    (booking.date ? booking.date.split("T")[0] : "N/A");

  const handleCancel = async () => {
    try {
      if (!bookingId) {
        toast.error("Booking ID missing ❌");
        return;
      }

      await cancelBooking(bookingId);

      setStatus("Cancelled");
      toast.success("Ticket Cancelled ❌");

      onCancel?.(bookingId);
    } catch (error) {
      console.error(error);
      toast.error("Cancel Failed!");
    }
  };

  return (
    <div className="ticket-card">

      {/* HEADER */}
      <div className="ticket-header">
        <h2>
          {booking.busName}{" "}
          {booking.busNumber && `(${booking.busNumber})`}
        </h2>

        <span className={`ticket-status ${status.toLowerCase()}`}>
          {status === "Confirmed" ? "Ticket Confirmed" : "Cancelled Ticket"}
        </span>
      </div>

      {/* BODY */}
      <div className="ticket-body">

        {/* ROUTE */}
        <p>
          <FaMapMarkerAlt /> {booking.from} → {booking.to}
        </p>

        {/* JOURNEY DATE */}
        <p>
          <FaCalendarAlt /> Journey Date: {journeyDate}
        </p>

        
        {/* BOARDING / DROP */}
        <p>📍 Boarding: {booking.boardingPoint || "N/A"}</p>
        <p>📍 Drop: {booking.dropPoint || "N/A"}</p>

        {/* PASSENGER DETAILS */}
        <p>👤 Name: {booking.passenger?.name || "N/A"}</p>
        <p>📧 Email: {booking.passenger?.email || "N/A"}</p>

        {/* SEATS */}
        <p>
          <FaChair /> Seats:{" "}
          {booking.seats?.length
            ? booking.seats.join(", ")
            : "N/A"}
        </p>

        {/* PRICE */}
        <p>
          <FaRupeeSign /> ₹
          {booking.payment?.amount || booking.price || 0}
        </p>

        {/* BOOKED DATE */}
        <p>
          📆 Booked On:{" "}
          {booking.date
            ? new Date(booking.date).toLocaleString()
            : "N/A"}
        </p>

      </div>

      {/* ACTION */}
      <div className="ticket-actions">
        <button
          className="cancel-btn"
          onClick={handleCancel}
          disabled={status !== "Confirmed"}
        >
          Cancel Ticket
        </button>
      </div>

    </div>
  );
}

export default TicketCard;