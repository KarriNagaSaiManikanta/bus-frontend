import { useState, useEffect } from "react";
import SeatSelector from "../components/SeatSelector";
import { bookTicket, getBookings } from "../services/bookingApi";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

function SeatBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  const bus = location.state;
  const busId = bus?._id || bus?.id;

  // ---------------- STATES ----------------
  const [step, setStep] = useState(1);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const [boardingPoint, setBoardingPoint] = useState(
    bus?.boardingPoint ||
    (bus?.boardingPoints?.length ? bus.boardingPoints[0] : "")
  );

  const [dropPoint, setDropPoint] = useState(
    bus?.dropPoint ||
    (bus?.dropPoints?.length ? bus.dropPoints[0] : "")
  );

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiId, setUpiId] = useState("");

  // ---------------- EFFECTS ----------------
  useEffect(() => {
    if (busId) loadBookedSeats();
  }, [busId]);

  async function loadBookedSeats() {
    try {
      const bookings = await getBookings();

      const seats = bookings
        .filter((b) => String(b.busId) === String(busId))
        .flatMap((b) => b.seats || []);

      setBookedSeats(seats);
    } catch (err) {
      toast.error("Failed to load seats ❌");
    }
  }

  // ---------------- FLOW ----------------
  function goNext(seats) {
    if (!seats?.length) {
      toast.error("Select at least one seat");
      return;
    }
    setSelectedSeats(seats);
    setStep(2);
  }

  function goToDetails() {
    if (!boardingPoint || !dropPoint) {
      toast.error("Select boarding & drop points");
      return;
    }
    setStep(3);
  }

  function goToPayment() {
    if (!name || !age || !email) {
      toast.error("Fill passenger details");
      return;
    }
    setStep(4);
  }

  function handlePayment() {
    if (!paymentMethod) {
      toast.error("Select payment method");
      return;
    }

    if (paymentMethod === "UPI" && !upiId) {
      toast.error("Enter UPI ID");
      return;
    }

    toast.info("Processing Payment...");

    setTimeout(() => {
      toast.success("Payment Successful 🎉");
      handleConfirm();
    }, 1500);
  }

  async function handleConfirm() {
    try {
      const bookings = await getBookings();

      const alreadyBooked = bookings
        .filter((b) => String(b.busId) === String(busId))
        .flatMap((b) => b.seats || []);

      const duplicate = selectedSeats.find((s) =>
        alreadyBooked.includes(s)
      );

      if (duplicate) {
        toast.error(`Seat ${duplicate} already booked`);
        await loadBookedSeats();
        setStep(1);
        return;
      }

      const bookingData = {
        busId,
        busName: bus.busName,
        from: bus.from,
        to: bus.to,
        price: bus.price,
        image: bus.image,
        seats: selectedSeats,
        boardingPoint,
        dropPoint,
        passenger: { name, age, email },
        payment: {
          method: paymentMethod,
          upiId: paymentMethod === "UPI" ? upiId : null,
          amount: selectedSeats.length * bus.price,
          status: "success",
        },
        date: new Date().toISOString(),
      };

      await bookTicket(bookingData);

      toast.success("Booking Successful 🎉");
      navigate("/my-bookings");
    } catch (err) {
      toast.error("Booking Failed ❌");
    }
  }

  if (!bus) {
    return <h2>Bus data not found</h2>;
  }

  // ---------------- UI ----------------
  return (
    <div className="seat-booking-page">
      <h1>{bus.busName}</h1>

      {/* STEP 1 */}
      {step === 1 && (
        <SeatSelector
          totalSeats={
            bus.busType?.toLowerCase().includes("sleeper")
              ? 16
              : bus.totalSeats
          }
          bookedSeats={bookedSeats}
          busType={bus.busType}
          onSeatSelect={setSelectedSeats}
          goNext={goNext}
        />
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="point-container">
          <div className="boarding-card">
            <h2>Boarding Point</h2>
            {bus.boardingPoints?.map((p) => (
              <div
                key={p}
                className={`point-item ${boardingPoint === p ? "active" : ""}`}
                onClick={() => setBoardingPoint(p)}
              >
                {p}
              </div>
            ))}
          </div>

          <div className="drop-card">
            <h2>Drop Point</h2>
            {bus.dropPoints?.map((p) => (
              <div
                key={p}
                className={`point-item ${dropPoint === p ? "active" : ""}`}
                onClick={() => setDropPoint(p)}
              >
                {p}
              </div>
            ))}
          </div>

          <button onClick={goToDetails}>Next</button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="det">
          <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Age" onChange={(e) => setAge(e.target.value)} />
          <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <button onClick={goToPayment}>Next</button>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div className="up">
          <label>
            <input
              type="radio"
              value="UPI"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              value="Cash"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash
          </label>

          {paymentMethod === "UPI" && (
            <input
              placeholder="UPI ID"
              onChange={(e) => setUpiId(e.target.value)}
            />
          )}

          <button onClick={handlePayment}>
            Pay ₹{selectedSeats.length * bus.price}
          </button>
        </div>
      )}
    </div>
  );
}

export default SeatBooking;