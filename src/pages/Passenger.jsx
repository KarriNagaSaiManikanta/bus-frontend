import React from "react";
import { toast } from "react-toastify";

function Passenger({
  name,
  setName,
  age,
  setAge,
  email,
  setEmail,
  goToPayment,
}) {

  const handleNext = () => {

    if (!name.trim()) {
      toast.error("Please enter passenger name");
      return;
    }

    if (!age) {
      toast.error("Please enter passenger age");
      return;
    }

    if (Number(age) < 1 || Number(age) > 120) {
      toast.error("Please enter a valid age");
      return;
    }

    if (!email.trim()) {
      toast.error("Please enter email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    goToPayment();
  };

  return (
    <div className="passenger-page">

      <h2>Passenger Details</h2>

      <div className="form-group">
        <label>Passenger Name</label>

        <input
          type="text"
          placeholder="Enter Passenger Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Age</label>

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button onClick={handleNext}>
        Continue to Payment
      </button>

    </div>
  );
}

export default Passenger;