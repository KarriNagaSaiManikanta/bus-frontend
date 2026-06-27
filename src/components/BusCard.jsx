import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";
import { toast } from "react-toastify";

function BusCard({ bus, onDelete, onBook }) {
  const dispatch = useDispatch();

  function handleFavorite() {
    dispatch(addFavorite(bus));

    toast.success("Added to Favorites ❤️", {
      position: "top-right",
      autoClose: 1500,
      theme: "colored",
    });
  }

  function handleBook() {
    if (bus.isBooked) {
      toast.warning("This bus is already booked!", {
        position: "top-right",
        autoClose: 1500,
        theme: "colored",
      });
      return;
    }

    if (onBook) {
      onBook(bus);
    }
  }

  return (
    <div className="card">

      <img src={bus.image} alt={bus.busName} />

      <h3>{bus.busName}</h3>

      <p>Operator: {bus.operator}</p>

      <p>{bus.from} ➝ {bus.to}</p>

      <p>Departure: {bus.departure}</p>

      <p>Arrival: {bus.arrival}</p>

      <p>Type: {bus.busType}</p>

      <p>💺 Seats: {bus.availableSeats}/{bus.totalSeats}</p>

      <p>⭐ {bus.rating}</p>

      <p>💰 ₹{bus.price}</p>

      <p>
        Status :
        {bus.isBooked ? (
          <span style={{ color: "red", fontWeight: "bold" }}>
            {" "}Booked
          </span>
        ) : (
          <span style={{ color: "green", fontWeight: "bold" }}>
            {" "}Available
          </span>
        )}
      </p>

      <div className="card-actions">

        <Link className="view-btn" to={`/buses/${bus.id}`}>
          View
        </Link>

        <Link className="edit-btn" to={`/edit-bus/${bus.id}`}>
          Edit
        </Link>

        <button
          className={`book-btn ${bus.isBooked ? "booked" : ""}`}
          onClick={handleBook}
          disabled={bus.isBooked}
        >
          {bus.isBooked ? "Already Booked" : "Book Ticket"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(bus.id)}
        >
          Delete
        </button>

        <button
          className="favorite-btn"
          onClick={handleFavorite}
        >
          ❤ Add To Favorites
        </button>

      </div>

    </div>
  );
}

export default BusCard;