import { useState, useEffect } from "react";

function SeatSelector({
  totalSeats = 30,
  bookedSeats = [],
  busType = "",
  onSeatSelect,
  goNext,
  departureTime = "N/A",   // ✅ NEW
}) {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const isSleeperBus = busType.toLowerCase().includes("sleeper");
  const seatCount = isSleeperBus ? 16 : totalSeats;

  useEffect(() => {
    setSelectedSeats((prev) =>
      prev.filter((seat) => !bookedSeats.includes(seat))
    );
  }, [bookedSeats]);

  function handleSeat(seatNo) {
    if (bookedSeats.includes(seatNo)) return;

    let updatedSeats;

    if (selectedSeats.includes(seatNo)) {
      updatedSeats = selectedSeats.filter((seat) => seat !== seatNo);
    } else {
      updatedSeats = [...selectedSeats, seatNo];
    }

    setSelectedSeats(updatedSeats);
    onSeatSelect?.(updatedSeats);
  }

  return (
    <div className="seat-container" style={{ position: "relative" }}>

      

      <h2>Select Seats</h2>

      <div className="seat-layout">

        {Array.from({ length: Math.ceil(seatCount / 2) }, (_, row) => {
          const firstSeat = row * 2 + 1;
          const secondSeat = row * 2 + 2;

          return (
            <div className="seat-row" key={row}>
              {[firstSeat, secondSeat]
                .filter((seatNo) => seatNo <= seatCount)
                .map((seatNo) => {
                  const isBooked = bookedSeats.includes(seatNo);
                  const isSelected = selectedSeats.includes(seatNo);

                  return (
                    <button
                      key={seatNo}
                      type="button"
                      disabled={isBooked}
                      onClick={() => handleSeat(seatNo)}
                      className={`
                        ${isSleeperBus ? "sleeper-seat" : "seat"}
                        ${isBooked ? "booked" : ""}
                        ${isSelected ? "selected" : ""}
                      `}
                    >
                      {!isBooked && seatNo}
                    </button>
                  );
                })}
            </div>
          );
        })}
      </div>

      {/* NEXT BUTTON */}
      <button
        className="next-btn"
        onClick={() => goNext(selectedSeats)}
        disabled={selectedSeats.length === 0}
      >
        Next
      </button>

      <h3>
        Selected: Seat No:{" "}
        {selectedSeats.length ? selectedSeats.join(", ") : "0"}
      </h3>

    </div>
  );
}

export default SeatSelector;