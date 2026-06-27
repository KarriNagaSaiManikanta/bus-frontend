import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBus, FaCalendarAlt } from "react-icons/fa";

import api from "../services/api";
import Loader from "../components/Loader";

function SearchResults() {
  const { state } = useLocation();
  const navigate = useNavigate(); // ✅ FIX

  const searchData = state || {
    from: "",
    to: "",
    date: "",
  };

  const [travelDate] = useState(
    searchData.date || new Date().toISOString().split("T")[0]
  );

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [busType, setBusType] = useState("");
  const [sortPrice, setSortPrice] = useState("");
  const [budget, setBudget] = useState("All");

  useEffect(() => {
    fetchBuses();
  }, []);

  async function fetchBuses() {
    try {
      setLoading(true);
      const res = await api.get("/buses");
      setBuses(res.data || []);
    } catch (err) {
      console.log(err);
      setBuses([]);
    } finally {
      setLoading(false);
    }
  }

  // ✅ BOOK FUNCTION (IMPORTANT)
  function bookBus(bus) {
   
    navigate("/seat-booking", { state: bus });
  }

  const normalize = (str) =>
    str?.toLowerCase().replace(/[\s-]/g, "");

  const filteredBuses = buses.filter((bus) => {
    const fromMatch = searchData.from
      ? bus.from?.toLowerCase() === searchData.from.toLowerCase()
      : true;

    const toMatch = searchData.to
      ? bus.to?.toLowerCase() === searchData.to.toLowerCase()
      : true;

    const typeMatch = busType
      ? normalize(bus.busType).includes(normalize(busType))
      : true;

    let budgetMatch = true;
    if (budget === "Low") budgetMatch = bus.price <= 500;
    else if (budget === "Medium")
      budgetMatch = bus.price > 500 && bus.price <= 1000;
    else if (budget === "High")
      budgetMatch = bus.price > 1000;

    return fromMatch && toMatch && typeMatch && budgetMatch;
  });

  const finalBuses = [...filteredBuses].sort((a, b) => {
    if (sortPrice === "low") return a.price - b.price;
    if (sortPrice === "high") return b.price - a.price;
    return 0;
  });

  if (loading) return <Loader />;

  return (
    <div className="bus-results">

      {/* HEADER */}
      <div className="search-header">
       

        <div>
          <FaBus /> {finalBuses.length} Buses Available
        </div>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <select value={busType} onChange={(e) => setBusType(e.target.value)}>
          <option value="">All Types</option>
          <option value="AC">AC</option>
          <option value="Non AC">Non AC</option>
          <option value="Sleeper">Sleeper</option>
        </select>

        <select value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="All">All Budget</option>
          <option value="Low">Low (≤ 500)</option>
          <option value="Medium">500 - 1000</option>
          <option value="High">Above 1000</option>
        </select>

        <select value={sortPrice} onChange={(e) => setSortPrice(e.target.value)}>
          <option value="">Sort By Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* RESULTS */}
      {finalBuses.length === 0 ? (
        <p>No buses found</p>
      ) : (
        finalBuses.map((bus) => (
          <div className="bus-card" key={bus.id}>

            {/* LEFT */}
            <div className="bus-left">
              <img src={bus.image} alt={bus.busName} />
              <div>
                <h3>{bus.busName}</h3>
                <span className="badge">{bus.busType}</span>
                <p>{bus.operator}</p>
              </div>
            </div>

            {/* MIDDLE */}
            <div className="bus-middle">
              <p>
                <b>{bus.from}</b> → <b>{bus.to}</b>
              </p>
              <p>🕒 Departure: {bus.departure}</p>
              <p>⏱ Duration: {bus.duration}</p>
              <p>📍 Arrival: {bus.arrival}</p>
              <p>
                🪑 Seats: {bus.availableSeats}/{bus.totalSeats}
              </p>
            </div>

            {/* RIGHT */}
            <div className="bus-right">
              <h2>₹{bus.price}</h2>

              {/* ✅ BUTTON FIXED */}
              <button
                className="book-btn"
                onClick={() => bookBus(bus)}
              >
                Book Now
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default SearchResults;