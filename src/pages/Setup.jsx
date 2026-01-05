
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Setup() {
  const [region, setRegion] = useState("New York");
  const navigate = useNavigate();

  return (
    <div className="center">
      <div className="card">
        <h2>Personalize Your Experience</h2>

        <label>Select City</label>
        <select value={region} onChange={e => setRegion(e.target.value)}>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
          <option>Chennai</option>
          <option>Kolkata</option>
          <option>Pune</option>
          <option>Ahmedabad</option>
          <option>Jaipur</option>
          <option>Surat</option>
        </select>

        <button onClick={() => navigate("/card")}>Continue</button>
      </div>
    </div>
  );
}
