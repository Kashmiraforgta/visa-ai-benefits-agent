
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CardEntry() {
  const [card, setCard] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handleCardChange = (e) => {
    // Remove all non-digit characters
    const rawValue = e.target.value.replace(/\D/g, "");

    // Limit to 16 digits
    const truncatedValue = rawValue.slice(0, 16);

    setCard(truncatedValue);
  };

  // Function to format the display value
  const getDisplayValue = () => {
    if (!card) return "";

    const len = card.length;
    let formatted = "";

    for (let i = 0; i < len; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += " ";
      }
      formatted += card[i];
    }
    return formatted;
  };

  return (
    <div className="center">
      <div className="card">
        <h2>Enter Visa Card</h2>
        <p>Full card number</p>
        <input
          maxLength="19"
          value={getDisplayValue()}
          onChange={handleCardChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="•••• •••• •••• ••••"
          style={{ fontFamily: 'monospace', letterSpacing: '2px' }}
        />
        <button disabled={card.length !== 16} onClick={() => navigate("/loading")}>
          Discover Benefits
        </button>
        <small>Data is encrypted & secure</small>
      </div>
    </div>
  );
}
