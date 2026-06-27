import React from "react";
import { toast } from "react-toastify";

function Boarding({
  bus,
  boardingPoint,
  setBoardingPoint,
  dropPoint,
  setDropPoint,
  goToDetails,
}) {
  const handleNext = () => {
    if (!boardingPoint) {
      toast.error("Please select boarding point");
      return;
    }

    if (!dropPoint) {
      toast.error("Please select drop point");
      return;
    }

    goToDetails();
  };

  return (
    <div className="boarding-page">

      <h2>Select Boarding & Drop Point</h2>

      <div className="form-group">
        <label>Boarding Point</label>

        <select
          value={boardingPoint}
          onChange={(e) => setBoardingPoint(e.target.value)}
        >
          <option value="">Select Boarding Point</option>

          {bus?.boardingPoints?.map((point, index) => (
            <option key={index} value={point}>
              {point}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Drop Point</label>

        <select
          value={dropPoint}
          onChange={(e) => setDropPoint(e.target.value)}
        >
          <option value="">Select Drop Point</option>

          {bus?.dropPoints?.map((point, index) => (
            <option key={index} value={point}>
              {point}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleNext}>
        Continue
      </button>

    </div>
  );
}

export default Boarding;