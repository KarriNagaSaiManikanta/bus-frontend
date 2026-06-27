import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Hero from "../components/Hero";
import SearchForm from "../components/SearchForm";
import Loader from "../components/Loader";

function Home() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleSearch(data) {
    

    // 👉 move to results page with data
    navigate("/search-results", { state: data });
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
    <div className="hero-content">
  <h1 className="hero-title">BusReserve</h1>
  <p className="hero-subtitle">
    Discover amazing destinations around the world.
  </p>
</div>
<SearchForm onSearch={handleSearch} />
      <Hero />

      
    </div>
  );
}

export default Home;