
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>Bus Finder & Ticket Booking</h1>

        <p>
          Search buses, compare prices, select your seats,
          and book tickets quickly and securely.
        </p>

        <div className="hero-buttons">

          <Link to="/buses" className="hero-btn">
            Explore Buses
          </Link>

          <Link to="/my-bookings" className="hero-btn secondary">
            My Bookings
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;