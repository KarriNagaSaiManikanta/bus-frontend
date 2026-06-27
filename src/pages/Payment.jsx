import React from "react";
import { toast } from "react-toastify";
import { bookTicket } from "../services/bookingApi";

function Payment({
  bus,
  selectedSeats,
  travelDate,
  boardingPoint,
  dropPoint,
  name,
  age,
  email,
  paymentMethod,
  setPaymentMethod,
  upiId,
  setUpiId,
  navigate,
}) {
  const totalAmount = selectedSeats.length * bus.price;

  const handleBooking = async () => {
    if (!paymentMethod) {
      toast.error("Please select payment method");
      return;
    }

    if (paymentMethod === "UPI" && !upiId.trim()) {
      toast.error("Please enter UPI ID");
      return;
    }

    try {
      const booking = {
        busId: bus.id,
        busName: bus.busName,

        passenger: {
          name,
          age,
          email,
        },

        travel: {
          date: travelDate,
          boardingPoint,
          dropPoint,
        },

        seats: selectedSeats,

        payment: {
          method: paymentMethod,
          upiId: paymentMethod === "UPI" ? upiId : "",
        },

        totalAmount,
        bookingDate: new Date().toISOString(),
      };

      await bookTicket(booking);

      toast.success("Ticket Booked Successfully 🎉");

      navigate("/mybookings");
    } catch (error) {
      toast.error("Booking Failed");
    }
  };

  return (
    <div className="payment-page">
      <h2>Payment</h2>

      <div className="booking-summary">

        <p>
          <strong>Bus :</strong> {bus.busName}
        </p>

        <p>
          <strong>Date :</strong> {travelDate}
        </p>

        <p>
          <strong>Boarding :</strong> {boardingPoint}
        </p>

        <p>
          <strong>Drop :</strong> {dropPoint}
        </p>

        <p>
          <strong>Passenger :</strong> {name}
        </p>

        <p>
          <strong>Seats :</strong> {selectedSeats.join(", ")}
        </p>

        <p>
          <strong>Total :</strong> ₹{totalAmount}
        </p>

      </div>

      <div className="form-group">
        <label>Payment Method</label>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="">Select Payment Method</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Cash">Cash</option>
        </select>
      </div>

      {paymentMethod === "UPI" && (
        <div className="form-group">
          <label>UPI ID</label>

          <input
            type="text"
            placeholder="example@upi"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
        </div>
      )}

      <button onClick={handleBooking}>
        Book Ticket
      </button>
    </div>
  );
}

export default Payment;