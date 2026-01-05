
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="center">
      <div className="card">
        <h1>Visa AI Benefits Agent</h1>
        <p>Know your card benefits. Right place. Right time.</p>
        <button onClick={() => navigate("/setup")}>Get Started</button>
      </div>
    </div>
  );
}
