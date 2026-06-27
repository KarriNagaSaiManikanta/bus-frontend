

function FilterPanel({
  busType,
  setBusType,
  sortPrice,
  setSortPrice,
}) {
  return (
    <div className="filter-panel">

      <div className="filter-group">
        <label>Bus Type</label>

        <select
          value={busType}
          onChange={(e) =>
            setBusType(e.target.value)
          }
        >
          <option value="">All</option>
          <option value="AC Sleeper">
            AC Sleeper
          </option>
          <option value="AC Seater">
            AC Seater
          </option>
          <option value="Non AC Seater">
            Non AC Seater
          </option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By Price</label>

        <select
          value={sortPrice}
          onChange={(e) =>
            setSortPrice(e.target.value)
          }
        >
          <option value="">Default</option>
          <option value="low">
            Low to High
          </option>
          <option value="high">
            High to Low
          </option>
        </select>
      </div>

    </div>
  );
}

export default FilterPanel;