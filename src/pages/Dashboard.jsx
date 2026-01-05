import { useState } from "react";
import { useLocation } from "react-router-dom";

// Mock Data for Demo
const MOCK_BENEFITS = [
  {
    id: 1,
    title: "5% Cashback on Dining",
    description: "Save on your next meal at partner restaurants.",
    type: "Dining",
    icon: "🍽️",
    why: [
      "Based on your location (near IIT Chennai)",
      "You dine out frequently on weekends",
      "Highest savings potential this week"
    ]
  },
  {
    id: 2,
    title: "Airport Lounge Access",
    description: "Complimentary access to domestic lounges.",
    type: "Travel",
    icon: "✈️"
  },
  {
    id: 3,
    title: "Buy 1 Get 1 Movie Ticket",
    description: "Valid on BookMyShow for weekend shows.",
    type: "Movies",
    icon: "🎬"
  },
  {
    id: 4,
    title: "10% Off at Croma",
    description: "Get instant discount on electronics.",
    type: "Shopping",
    icon: "🛍️"
  },
  {
    id: 5,
    title: "Udemy Course Discount",
    description: "Flat 20% off on upskilling courses.",
    type: "Education",
    icon: "📚"
  }
];

export default function Dashboard() {
  const location = useLocation();
  // Use mock data for a robust demo, ignoring backend for now as requested
  const benefits = MOCK_BENEFITS;

  const [claimed, setClaimed] = useState({});
  const [showWhy, setShowWhy] = useState(false);
  const [showNudge, setShowNudge] = useState(true);

  const handleClaim = (id) => {
    setClaimed(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto", paddingBottom: 100 }}>

      {/* 4. SAVINGS TRACKER */}
      <div className="savings-tracker">
        <div className="savings-icon">💰</div>
        <div>
          <div className="savings-amount">You could save ₹1,240 / month</div>
          <div className="savings-note">Estimated based on your spending patterns • Awareness only</div>
        </div>
      </div>

      <h2>Recommended for You</h2>

      {/* MAIN RECOMMENDATION CARD */}
      <div className="highlight">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <div>
            <div className="category-badge">{benefits[0].icon} {benefits[0].type}</div>
            <h3>{benefits[0].title}</h3>
            <p>{benefits[0].description}</p>
          </div>
        </div>

        <button
          onClick={() => handleClaim(benefits[0].id)}
          disabled={claimed[benefits[0].id]}
        >
          {claimed[benefits[0].id] ? "Claimed ✓" : "Claim Now"}
        </button>

        {/* 1. AI EXPLANATION PANEL */}
        <div className="why-panel">
          <div className="why-header" onClick={() => setShowWhy(!showWhy)}>
            <span>ℹ️ Why am I seeing this?</span>
            <span>{showWhy ? "▲" : "▼"}</span>
          </div>
          {showWhy && (
            <ul className="why-content">
              {benefits[0].why.map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h3>Other Benefits</h3>

      {/* 3. ICONS & CATEGORY-BASED BENEFITS */}
      <div className="grid">
        {benefits.slice(1).map((b) => (
          <div key={b.id} className="benefit">
            <div className="benefit-header">
              <span className="benefit-icon">{b.icon}</span>
              <span className="benefit-type">{b.type}</span>
            </div>
            <strong>{b.title}</strong>
            <p>{b.description}</p>
            <button
              className="secondary-btn"
              onClick={() => handleClaim(b.id)}
              disabled={claimed[b.id]}
            >
              {claimed[b.id] ? "Active" : "Activate"}
            </button>
          </div>
        ))}
      </div>

      {/* 2. PROACTIVE CONTEXTUAL NUDGE */}
      {showNudge && (
        <div className="nudge-container">
          <div className="nudge-content">
            <div className="nudge-icon">📍</div>
            <div>
              <strong>Right place, right time!</strong>
              <p>You’re near a Visa partner café — use your card to get 5% cashback.</p>
            </div>
          </div>
          <div className="nudge-actions">
            <button onClick={() => alert("Showing offer details...")}>View Benefit</button>
            <button className="dismiss-btn" onClick={() => setShowNudge(false)}>Dismiss</button>
          </div>
        </div>
      )}

    </div>
  );
}
