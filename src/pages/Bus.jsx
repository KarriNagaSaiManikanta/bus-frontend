import { useEffect, useState } from "react";
import api from "../services/api";
import BusCard from "../components/BusCard";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Bus() {
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate(); // ✅ ADD THIS

  useEffect(() => {
    getBuses();
  }, []);

  async function getBuses() {
    try {
      const response = await api.get("/buses");
      setBuses(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteBus(id) {
    try {
      await api.delete(`/buses/${id}`);

      setBuses((prev) =>
        prev.filter((bus) => bus.id !== id)
      );

      toast.success("Bus deleted successfully!", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });

    } catch (error) {
      console.log(error);

      toast.error("Failed to delete bus!", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
    }
  }

  // 🚀 FIX: ADD BOOK FUNCTION
  function bookBus(bus) {
    navigate("/seat-booking", { state: bus });
  }

  return (
    <>
      <Link to="/add-bus" className="add-btn">
        Add Bus
      </Link>

      <h1>Available Buses</h1>

      <div className="buses">
        {buses.map((bus) => (
          <BusCard
            key={bus.id}
            bus={bus}
            onDelete={deleteBus}
            onBook={bookBus}   // ✅ NOW IT WORKS
          />
        ))}
      </div>
    </>
  );
}

export default Bus;