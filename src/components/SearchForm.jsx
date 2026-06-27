import { useState } from "react";
import { FaCity, FaExchangeAlt } from "react-icons/fa";

/* =========================
   LOCAL CITIES
========================= */
const citiesList = [
  { id: 1, city: "Hyderabad", state: "Telangana" },
  { id: 2, city: "Bangalore", state: "Karnataka" },
  { id: 3, city: "Chennai", state: "Tamil Nadu" },
  { id: 4, city: "Goa", state: "Goa" },
  { id: 5, city: "Vijayawada", state: "Andhra Pradesh" },
  { id: 6, city: "Visakhapatnam", state: "Andhra Pradesh" },
  { id: 7, city: "Mumbai", state: "Maharashtra" },
  { id: 8, city: "Pune", state: "Maharashtra" },
  { id: 9, city: "Delhi", state: "Delhi" },
  { id: 10, city: "Kolkata", state: "West Bengal" },
];

const formatDate = (date) => date.toISOString().split("T")[0];

function SearchForm({ onSearch }) {
  const [search, setSearch] = useState({
    from: "",
    to: "",
    date: "",
  });

  const [activeInput, setActiveInput] = useState(null);

  const today = formatDate(new Date());

  /* =========================
     QUICK DATE
  ========================= */
  function setQuickDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);

    setSearch((prev) => ({
      ...prev,
      date: formatDate(date),
    }));
  }

  /* =========================
     INPUT CHANGE
  ========================= */
  function handleChange(e) {
    setSearch((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  /* =========================
     SELECT CITY
  ========================= */
  function selectCity(field, city) {
    setSearch((prev) => ({
      ...prev,
      [field]: city,
    }));

    setActiveInput(null);
  }

  /* =========================
     FILTER CITIES
  ========================= */
  const getFilteredCities = (value) => {
    if (!value) return citiesList;

    return citiesList.filter((c) =>
      c.city.toLowerCase().includes(value.toLowerCase())
    );
  };

  /* =========================
     SWAP FROM ↔ TO
  ========================= */
  function handleSwap() {
    setSearch((prev) => ({
      from: prev.to,
      to: prev.from,
      date: prev.date,
    }));
  }

  /* =========================
     SUBMIT
  ========================= */
  function handleSubmit(e) {
    e.preventDefault();

    if (!search.from || !search.to || !search.date) {
      alert("Please fill all fields.");
      return;
    }

    onSearch(search);
  }

  return (
    <div className="search-container">
      <form className="search-form" onSubmit={handleSubmit}>
        {/* FROM */}
        <div className="input-box">
          <input
            type="text"
            name="from"
            placeholder="Leaving From"
            value={search.from}
            onFocus={() => setActiveInput("from")}
            onChange={handleChange}
            autoComplete="off"
          />

          {activeInput === "from" && (
            <div className="city-dropdown">
              <h4>POPULAR CITIES</h4>

              {getFilteredCities(search.from).map((city) => (
                <div
                  key={city.id}
                  className="city-item"
                  onMouseDown={() => selectCity("from", city.city)}
                >
                  <FaCity /> {city.city}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SWAP */}
        <div className="swap-btn" onClick={handleSwap}>
          <FaExchangeAlt />
        </div>

        {/* TO */}
        <div className="input-box">
          <input
            type="text"
            name="to"
            placeholder="Going To"
            value={search.to}
            onFocus={() => setActiveInput("to")}
            onChange={handleChange}
            autoComplete="off"
          />

          {activeInput === "to" && (
            <div className="city-dropdown">
              <h4>POPULAR CITIES</h4>

              {getFilteredCities(search.to).map((city) => (
                <div
                  key={city.id}
                  className="city-item"
                  onMouseDown={() => selectCity("to", city.city)}
                >
                  <FaCity /> {city.city}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DATE */}
        <div className="date-section">
          <input
            type="date"
            name="date"
            value={search.date}
            onChange={handleChange}
            min={today}
          />

          <div className="quick-date-buttons">
            <button type="button" onClick={() => setQuickDate(0)}>
              Today
            </button>

            <button type="button" onClick={() => setQuickDate(1)}>
              Tomorrow
            </button>

            <button type="button" onClick={() => setQuickDate(2)}>
              Next Day
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <button type="submit">
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchForm;