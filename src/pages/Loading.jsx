
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Loading() {
  const navigate = useNavigate();
  useEffect(() => {
    // Simulate API call or actually call it if backend is running
    // For now, we'll try to call the local backend

    const fetchBenefits = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/benefits', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            card_number: "1234567812345678", // In a real app, pass actual data
            region: "New York" // In a real app, pass actual data
          }),
        });
        const data = await response.json();
        console.log("Benefits:", data);
        // Navigate to dashboard with data (using state or context would be better, but for now just navigate)
        navigate("/dashboard", { state: { benefits: data.benefits } });
      } catch (error) {
        console.error("Error fetching benefits:", error);
        // Fallback or error handling
        navigate("/dashboard");
      }
    };

    // Add a small delay to show the loading animation
    setTimeout(fetchBenefits, 1500);
  }, []);

  return (
    <div className="center">
      <div className="card">
        <h3>Analyzing your benefits…</h3>
        <p>Using AI to personalize offers</p>
      </div>
    </div>
  );
}
