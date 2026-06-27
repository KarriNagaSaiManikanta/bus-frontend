import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const favorites = useSelector((state) => state.favorites);

  // ✅ BOOK FUNCTION
  function bookBus(bus) {
    navigate("/seat-booking", { state: bus });
  }

  return (
    <div className="favorites-container">

      <h1 className="page-title">
        Favorite Buses
      </h1>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>No Favorite Buses</h2>
          <p>Add buses from search results to see them here.</p>
        </div>
      ) : (
        <div className="favorites-grid">

          {favorites.map((bus) => (
            <div key={bus.id} className="favorite-card">

              {/* BUS IMAGE */}
              <img src={bus.image} alt={bus.busName} />

              <div className="favorite-content">

                {/* BUS NAME */}
                <h2>{bus.busName}</h2>

                {/* ROUTE */}
                <p>🚌 {bus.from} → {bus.to}</p>

                {/* OPERATOR */}
                <p>🏢 {bus.operator}</p>

                {/* TYPE */}
                <p>🚍 {bus.busType}</p>

                {/* TIME */}
                <p>🕒 {bus.departure} - {bus.arrival}</p>

                {/* DURATION */}
                <p>⏱ {bus.duration}</p>

                {/* SEATS */}
                <p>🪑 {bus.availableSeats}/{bus.totalSeats}</p>

                {/* PRICE */}
                <p>💰 ₹{bus.price}</p>

                {/* RATING */}
                {bus.rating && <p>⭐ {bus.rating}</p>}

                {/* BUTTONS */}
                <div className="favorite-actions">

                  {/* BOOK BUTTON */}
                  <button
                    className="book-btn"
                    onClick={() => bookBus(bus)}
                  >
                    Book Now
                  </button>

                  {/* REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeFavorite(bus.id))}
                  >
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Favorites;