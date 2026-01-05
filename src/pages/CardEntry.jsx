
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function CardEntry() {
  const [card, setCard] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handleCardChange = (e) => {
    // Simple robust logic: just strip non-digits
    const rawValue = e.target.value.replace(/\D/g, "");
    setCard(rawValue.slice(0, 16));
  };

  // Helper to format the real card number with spaces (for the invisible input)
  const formatCardNumber = (value) => {
    if (!value) return "";
    const chunks = value.match(/.{1,4}/g) || [];
    return chunks.join(" ");
  };

  // Function to format the display value (for the visible overlay)
  const getDisplayValue = () => {
    if (!card) return "";

    const len = card.length;
    let formatted = "";

    for (let i = 0; i < len; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += " ";
      }
      // Mask all digits except the last 4
      if (i < len - 4) {
        formatted += "•";
      } else {
        formatted += card[i];
      }
    }
    return formatted;
  };

  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const storedLang = localStorage.getItem("language");
    if (storedLang) setLanguage(storedLang);
  }, []);

  const translations = {
    English: {
      title: "Enter Visa Card",
      label: "Full card number",
      button: "Discover Benefits",
      secure: "Data is encrypted & secure"
    },
    Hindi: {
      title: "वीज़ा कार्ड दर्ज करें",
      label: "पूरा कार्ड नंबर",
      button: "लाभ जानें",
      secure: "डेटा एन्क्रिप्टेड और सुरक्षित है"
    },
    Marathi: {
      title: "व्हिसा कार्ड प्रविष्ट करा",
      label: "पूर्ण कार्ड क्रमांक",
      button: "फायदे शोधा",
      secure: "डेटा एनक्रिप्टेड आणि सुरक्षित आहे"
    },
    Gujarati: {
      title: "વિઝા કાર્ડ દાખલ કરો",
      label: "સંપૂર્ણ કાર્ડ નંબર",
      button: "લાભો શોધો",
      secure: "ડેટા એન્ક્રિપ્ટેડ અને સુરક્ષિત છે"
    },
    Tamil: {
      title: "விசா அட்டையை உள்ளிடவும்",
      label: "முழு அட்டை எண்",
      button: "நன்மைகளைக் கண்டறியவும்",
      secure: "தரவு குறியாக்கம் செய்யப்பட்டு பாதுகாப்பானது"
    },
    Kannada: {
      title: "ವೀಸಾ ಕಾರ್ಡ್ ನಮೂದಿಸಿ",
      label: "ಪೂರ್ಣ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ",
      button: "ಪ್ರಯೋಜನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      secure: "ಡೇಟಾ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದೆ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿದೆ"
    },
    Bengali: {
      title: "ভিসা কার্ড লিখুন",
      label: "সম্পূর্ণ কার্ড নম্বর",
      button: "সুবিধাগুলি আবিষ্কার করুন",
      secure: "ডেটা এনক্রিপ্ট করা এবং নিরাপদ"
    }
  };

  const t = translations[language] || translations["English"];

  return (
    <div className="center">
      <div className="card" style={{ maxWidth: '400px', padding: '40px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>{t.title}</h2>
        <p style={{ color: '#666', marginBottom: '24px' }}>{t.label}</p>
        <div style={{ position: 'relative', width: '100%' }}>
          {/* Masked Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              padding: '16px',
              marginTop: '8px',
              border: '1px solid transparent',
              fontFamily: 'monospace',
              letterSpacing: '3px',
              fontSize: '18px',
              pointerEvents: 'none',
              color: '#1a1f71',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              zIndex: 1
            }}
          >
            {getDisplayValue()}
          </div>

          {/* Transparent Input */}
          <input
            maxLength="19"
            value={formatCardNumber(card)}
            onChange={handleCardChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="•••• •••• •••• ••••"
            style={{
              fontFamily: 'monospace',
              letterSpacing: '3px',
              fontSize: '18px',
              padding: '16px',
              color: 'transparent',
              background: 'transparent',
              caretColor: '#1a1f71',
              position: 'relative',
              zIndex: 2,
              fontWeight: 'bold'
            }}
          />
        </div>
        <button
          disabled={card.length !== 16}
          onClick={() => navigate("/loading")}
          style={{ padding: '16px', fontSize: '16px', marginTop: '24px' }}
        >
          {t.button}
        </button>
        <small style={{ marginTop: '16px' }}>{t.secure}</small>
      </div>
    </div>
  );
}
