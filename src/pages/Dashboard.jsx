import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

// Translation Data
const DASHBOARD_TRANSLATIONS = {
  English: {
    ui: {
      savingsTitle: "You could save ₹1,240 / month",
      savingsNote: "Estimated based on your spending patterns",
      recommendedHeader: "Recommended for You",
      otherHeader: "Other Benefits",
      claimBtn: "Claim Now",
      claimedBtn: "Claimed ✓",
      viewBtn: "View Details",
      whyHeader: "ℹ️ Why am I seeing this?",
      howToUse: "How to use:",
      nudgeTitle: "Right place, right time!",
      nudgeText: "You’re near a Visa partner café — use your card to get 5% cashback.",
      nudgeBtn: "View Benefit",
      dismissBtn: "Dismiss"
    },
    data: {
      1: { title: "5% Cashback on Dining", description: "Save on your next meal at partner restaurants.", howToUse: "Select your Visa card on the payment gateway or swipe at the terminal.", why: ["Based on your location (near IIT Chennai)", "You dine out frequently on weekends", "Highest savings potential this week"] },
      2: { title: "Airport Lounge Access", description: "Complimentary access to domestic lounges.", howToUse: "Present your Visa card and boarding pass at the lounge reception.", why: ["You have an upcoming flight detected", "Premium benefit for your card tier", "Relax before you fly"] },
      3: { title: "Buy 1 Get 1 Movie Ticket", description: "Valid on BookMyShow for weekend shows.", howToUse: "Select 'Visa Offer' under offers section on checkout.", why: ["New release 'Kalki' is trending", "Weekend offer available"] },
      4: { title: "10% Off at Croma", description: "Get instant discount on electronics.", howToUse: "Ask for the 'Visa Instant Discount' at the billing counter.", why: ["Great deals on gadgets this week", "Partner offer"] },
      5: { title: "Udemy Course Discount", description: "Flat 20% off on upskilling courses.", howToUse: "Use coupon code VISA20 at checkout.", why: ["Upskill for your career", "Student benefit"] }
    }
  },
  Hindi: {
    ui: {
      savingsTitle: "आप ₹1,240 / माह बचा सकते हैं",
      savingsNote: "आपके खर्च के पैटर्न पर आधारित अनुमान",
      recommendedHeader: "आपके लिए अनुशंसित",
      otherHeader: "अन्य लाभ",
      claimBtn: "अभी दावा करें",
      claimedBtn: "दावा किया गया ✓",
      viewBtn: "विवरण देखें",
      whyHeader: "ℹ️ मुझे यह क्यों दिख रहा है?",
      howToUse: "उपयोग कैसे करें:",
      nudgeTitle: "सही जगह, सही समय!",
      nudgeText: "आप वीज़ा पार्टनर कैफे के पास हैं — 5% कैशबैक पाने के लिए अपने कार्ड का उपयोग करें।",
      nudgeBtn: "लाभ देखें",
      dismissBtn: "खारिज करें"
    },
    data: {
      1: { title: "डाइनिंग पर 5% कैशबैक", description: "पार्टनर रेस्तरां में अपने अगले भोजन पर बचत करें।", howToUse: "पेमेंट गेटवे पर अपना वीज़ा कार्ड चुनें या टर्मिनल पर स्वाइप करें।", why: ["आपके स्थान के आधार पर (IIT चेन्नई के पास)", "आप अक्सर सप्ताहांत पर बाहर खाना खाते हैं", "इस सप्ताह सबसे अधिक बचत की संभावना"] },
      2: { title: "एयरपोर्ट लाउंज एक्सेस", description: "घरेलू लाउंज में मुफ्त प्रवेश।", howToUse: "लाउंज रिसेप्शन पर अपना वीज़ा कार्ड और बोर्डिंग पास दिखाएं।", why: ["आपकी आगामी उड़ान का पता चला है", "आपके कार्ड टियर के लिए प्रीमियम लाभ", "उड़ान भरने से पहले आराम करें"] },
      3: { title: "1 मूवी टिकट पर 1 मुफ्त", description: "सप्ताहांत के शो के लिए BookMyShow पर मान्य।", howToUse: "चेकआउट पर ऑफ़र अनुभाग के तहत 'वीज़ा ऑफ़र' चुनें।", why: ["नई रिलीज़ 'कल्कि' ट्रेंड कर रही है", "सप्ताहांत ऑफ़र उपलब्ध है"] },
      4: { title: "क्रोमा पर 10% की छूट", description: "इलेक्ट्रॉनिक्स पर तुरंत छूट प्राप्त करें।", howToUse: "बिलिंग काउंटर पर 'वीज़ा इंस्टेंट डिस्काउंट' मांगें।", why: ["इस सप्ताह गैजेट्स पर शानदार सौदे", "पार्टनर ऑफ़र"] },
      5: { title: "Udemy कोर्स डिस्काउंट", description: "अपस्किलिंग कोर्सेस पर फ्लैट 20% की छूट।", howToUse: "चेकआउट पर कूपन कोड VISA20 का उपयोग करें।", why: ["अपने करियर के लिए अपस्किल करें", "छात्र लाभ"] }
    }
  },
  Marathi: {
    ui: {
      savingsTitle: "तुम्ही ₹1,240 / महिना वाचवू शकता",
      savingsNote: "तुमच्या खर्चाच्या पद्धतींवर आधारित अंदाज",
      recommendedHeader: "तुमच्यासाठी शिफारस केलेले",
      otherHeader: "इतर फायदे",
      claimBtn: "आता दावा करा",
      claimedBtn: "दावा केला ✓",
      viewBtn: "तपशील पहा",
      whyHeader: "ℹ️ मला हे का दिसत आहे?",
      howToUse: "कसे वापरावे:",
      nudgeTitle: "योग्य जागा, योग्य वेळ!",
      nudgeText: "तुम्ही व्हिसा पार्टनर कॅफेच्या जवळ आहात — 5% कॅशबॅक मिळवण्यासाठी तुमचे कार्ड वापरा.",
      nudgeBtn: "फायदा पहा",
      dismissBtn: "रद्द करा"
    },
    data: {
      1: { title: "डायनिंगवर 5% कॅशबॅक", description: "पार्टनर रेस्टॉरंटमध्ये तुमच्या पुढील जेवणावर बचत करा.", howToUse: "पेमेंट गेटवेवर तुमचे व्हिसा कार्ड निवडा किंवा टर्मिनलवर स्वाइप करा.", why: ["तुमच्या स्थानावर आधारित (IIT चेन्नई जवळ)", "तुम्ही वारंवार आठवड्याच्या शेवटी बाहेर जेवता", "या आठवड्यात सर्वाधिक बचतीची शक्यता"] },
      2: { title: "विमानतळ लाउंज प्रवेश", description: "देशांतर्गत लाउंजमध्ये मोफत प्रवेश.", howToUse: "लाउंज रिसेप्शनवर तुमचे व्हिसा कार्ड आणि बोर्डिंग पास दाखवा.", why: ["तुमची आगामी फ्लाइट आढळली आहे", "तुमच्या कार्ड टियरसाठी प्रीमियम फायदा", "उड्डाण करण्यापूर्वी आराम करा"] },
      3: { title: "1 मूव्ही तिकीट खरेदी करा 1 मोफत मिळवा", description: "आठवड्याच्या शेवटच्या शोसाठी BookMyShow वर वैध.", howToUse: "चेकआउटवर ऑफर्स विभागाअंतर्गत 'व्हिसा ऑफर' निवडा.", why: ["नवीन रिलीज 'कल्की' ट्रेंडिंगमध्ये आहे", "वीकेंड ऑफर उपलब्ध"] },
      4: { title: "क्रोमावर 10% सूट", description: "इलेक्ट्रॉनिक्सवर त्वरित सूट मिळवा.", howToUse: "बिलिंग काउंटरवर 'व्हिसा इन्स्टंट डिस्काउंट' मागा.", why: ["या आठवड्यात गॅझेट्सवर उत्तम सौदे", "पार्टनर ऑफर"] },
      5: { title: "Udemy कोर्स सवलत", description: "अपस्किलिंग कोर्सेसवर फ्लॅट 20% सूट.", howToUse: "चेकआउटवर कूपन कोड VISA20 वापरा.", why: ["तुमच्या करिअरसाठी अपस्किल करा", "विद्यार्थी लाभ"] }
    }
  },
  Gujarati: {
    ui: {
      savingsTitle: "તમે ₹1,240 / મહિને બચાવી શકો છો",
      savingsNote: "તમારી ખર્ચની પદ્ધતિઓ પર આધારિત અંદાજ",
      recommendedHeader: "તમારા માટે ભલામણ કરેલ",
      otherHeader: "અન્ય લાભો",
      claimBtn: "હવે દાવો કરો",
      claimedBtn: "દાવો કર્યો ✓",
      viewBtn: "વિગતો જુઓ",
      whyHeader: "ℹ️ મને આ શા માટે દેખાઈ રહ્યું છે?",
      howToUse: "કેવી રીતે ઉપયોગ કરવો:",
      nudgeTitle: "યોગ્ય જગ્યા, યોગ્ય સમય!",
      nudgeText: "તમે વિઝા પાર્ટનર કાફેની નજીક છો — 5% કેશબેક મેળવવા માટે તમારા કાર્ડનો ઉપયોગ કરો.",
      nudgeBtn: "લાભ જુઓ",
      dismissBtn: "રદ કરો"
    },
    data: {
      1: { title: "ડાઇનિંગ પર 5% કેશબેક", description: "પાર્ટનર રેસ્ટોરન્ટ્સમાં તમારા આગામી ભોજન પર બચત કરો.", howToUse: "પેમેન્ટ ગેટવે પર તમારું વિઝા કાર્ડ પસંદ કરો અથવા ટર્મિનલ પર સ્વાઇપ કરો.", why: ["તમારા સ્થાન પર આધારિત (IIT ચેન્નાઈ નજીક)", "તમે વારંવાર સપ્તાહના અંતે બહાર જમો છો", "આ અઠવાડિયે સૌથી વધુ બચતની સંભાવના"] },
      2: { title: "એરપોર્ટ લાઉન્જ એક્સેસ", description: "ઘરેલું લાઉન્જમાં મફત પ્રવેશ.", howToUse: "લાઉન્જ રિસેપ્શન પર તમારું વિઝા કાર્ડ અને બોર્ડિંગ પાસ બતાવો.", why: ["તમારી આગામી ફ્લાઇટ મળી આવી છે", "તમારા કાર્ડ ટિયર માટે પ્રીમિયમ લાભ", "ઉડાન ભરતા પહેલા આરામ કરો"] },
      3: { title: "1 મૂવી ટિકિટ ખરીદો 1 મફત મેળવો", description: "સપ્તાહના અંતના શો માટે BookMyShow પર માન્ય.", howToUse: "ચેકઆઉટ પર ઑફર્સ વિભાગ હેઠળ 'વિઝા ઑફર' પસંદ કરો.", why: ["નવી રિલીઝ 'કલ્કી' ટ્રેન્ડિંગમાં છે", "વીકેન્ડ ઑફર ઉપલબ્ધ"] },
      4: { title: "ક્રોમા પર 10% છૂટ", description: "ઇલેક્ટ્રોનિક્સ પર ત્વરિત ડિસ્કાઉન્ટ મેળવો.", howToUse: "બિલિંગ કાઉન્ટર પર 'વિઝા ઇન્સ્ટન્ટ ડિસ્કાઉન્ટ' માંગો.", why: ["આ અઠવાડિયે ગેજેટ્સ પર શ્રેષ્ઠ સોદા", "પાર્ટનર ઑફર"] },
      5: { title: "Udemy કોર્સ ડિસ્કાઉન્ટ", description: "અપસ્કિલિંગ કોર્સ પર ફ્લેટ 20% છૂટ.", howToUse: "ચેકઆઉટ પર કૂપન કોડ VISA20 નો ઉપયોગ કરો.", why: ["તમારી કારકિર્દી માટે અપસ્કિલ કરો", "વિદ્યાર્થી લાભ"] }
    }
  },
  Tamil: {
    ui: {
      savingsTitle: "நீங்கள் மாதம் ₹1,240 சேமிக்கலாம்",
      savingsNote: "உங்கள் செலவு முறைகளின் அடிப்படையில் மதிப்பிடப்பட்டுள்ளது",
      recommendedHeader: "உங்களுக்காக பரிந்துரைக்கப்படுகிறது",
      otherHeader: "பிற நன்மைகள்",
      claimBtn: "இப்போது கோருங்கள்",
      claimedBtn: "கோரப்பட்டது ✓",
      viewBtn: "விவரங்களைப் பார்க்கவும்",
      whyHeader: "ℹ️ நான் ஏன் இதைப் பார்க்கிறேன்?",
      howToUse: "எப்படி பயன்படுத்துவது:",
      nudgeTitle: "சரியான இடம், சரியான நேரம்!",
      nudgeText: "நீங்கள் விசா பார்ட்னர் ஓட்டலுக்கு அருகில் உள்ளீர்கள் — 5% கேஷ்பேக் பெற உங்கள் அட்டையைப் பயன்படுத்தவும்.",
      nudgeBtn: "நன்மையைப் பார்க்கவும்",
      dismissBtn: "நிராகரி"
    },
    data: {
      1: { title: "உணவருந்துவதில் 5% கேஷ்பேக்", description: "பங்காளர் உணவகங்களில் உங்கள் அடுத்த உணவில் சேமிக்கவும்.", howToUse: "கட்டண நுழைவாயிலில் உங்கள் விசா அட்டையைத் தேர்ந்தெடுக்கவும் அல்லது முனையத்தில் ஸ்வைப் செய்யவும்.", why: ["உங்கள் இருப்பிடத்தின் அடிப்படையில் (IIT சென்னைக்கு அருகில்)", "நீங்கள் வார இறுதி நாட்களில் அடிக்கடி வெளியே சாப்பிடுகிறீர்கள்", "இந்த வாரத்தில் அதிக சேமிப்பு சாத்தியம்"] },
      2: { title: "விமான நிலைய ஓய்வறை அணுகல்", description: "உள்நாட்டு ஓய்வறைகளுக்கு இலவச அணுகல்.", howToUse: "ஓய்வறை வரவேற்பறையில் உங்கள் விசா அட்டை மற்றும் போர்டிங் பாஸைக் காட்டுங்கள்.", why: ["உங்கள் வரவிருக்கும் விமானம் கண்டறியப்பட்டது", "உங்கள் அட்டை அடுக்குக்கான பிரீமியம் நன்மை", "பறப்பதற்கு முன் ஓய்வெடுங்கள்"] },
      3: { title: "1 திரைப்பட டிக்கெட் வாங்கினால் 1 இலவசம்", description: "வார இறுதி காட்சிகளுக்கு BookMyShow இல் செல்லுபடியாகும்.", howToUse: "செக்அவுட்டில் சலுகைகள் பிரிவின் கீழ் 'விசா சலுகை' என்பதைத் தேர்ந்தெடுக்கவும்.", why: ["புதிய வெளியீடு 'கல்கி' பிரபலமாக உள்ளது", "வார இறுதி சலுகை கிடைக்கிறது"] },
      4: { title: "குரோமாவில் 10% தள்ளுபடி", description: "எலக்ட்ரானிக்ஸ் மீது உடனடி தள்ளுபடி பெறுங்கள்.", howToUse: "பில்லிங் கவுண்டரில் 'விசா உடனடி தள்ளுபடி' கேட்கவும்.", why: ["இந்த வாரத்தில் கேஜெட்களில் சிறந்த சலுகைகள்", "பங்காளர் சலுகை"] },
      5: { title: "Udemy பாடநெறி தள்ளுபடி", description: "திறன் மேம்பாட்டு படிப்புகளில் 20% தள்ளுபடி.", howToUse: "செக்அவுட்டில் கூப்பன் குறியீடு VISA20 ஐப் பயன்படுத்தவும்.", why: ["உங்கள் தொழிலுக்காக திறனை வளர்த்துக் கொள்ளுங்கள்", "மாணவர் நன்மை"] }
    }
  },
  Kannada: {
    ui: {
      savingsTitle: "ನೀವು ತಿಂಗಳಿಗೆ ₹1,240 ಉಳಿಸಬಹುದು",
      savingsNote: "ನಿಮ್ಮ ಖರ್ಚು ಮಾದರಿಗಳ ಆಧಾರದ ಮೇಲೆ ಅಂದಾಜಿಸಲಾಗಿದೆ",
      recommendedHeader: "ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",
      otherHeader: "ಇತರೆ ಪ್ರಯೋಜನಗಳು",
      claimBtn: "ಈಗ ಕ್ಲೈಮ್ ಮಾಡಿ",
      claimedBtn: "ಕ್ಲೈಮ್ ಮಾಡಲಾಗಿದೆ ✓",
      viewBtn: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
      whyHeader: "ℹ️ ನಾನೇಕೆ ಇದನ್ನು ನೋಡುತ್ತಿದ್ದೇನೆ?",
      howToUse: "ಬಳಸುವುದು ಹೇಗೆ:",
      nudgeTitle: "ಸರಿಯಾದ ಸ್ಥಳ, ಸರಿಯಾದ ಸಮಯ!",
      nudgeText: "ನೀವು ವೀಸಾ ಪಾಲುದಾರ ಕೆಫೆಯ ಹತ್ತಿರವಿದ್ದೀರಿ — 5% ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಪಡೆಯಲು ನಿಮ್ಮ ಕಾರ್ಡ್ ಬಳಸಿ.",
      nudgeBtn: "ಪ್ರಯೋಜನವನ್ನು ವೀಕ್ಷಿಸಿ",
      dismissBtn: "ವಜಾಗೊಳಿಸಿ"
    },
    data: {
      1: { title: "ಊಟದ ಮೇಲೆ 5% ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್", description: "ಪಾಲುದಾರ ರೆಸ್ಟೋರೆಂಟ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ಮುಂದಿನ ಊಟದಲ್ಲಿ ಉಳಿತಾಯ ಮಾಡಿ.", howToUse: "ಪಾವತಿ ಗೇಟ್‌ವೇಯಲ್ಲಿ ನಿಮ್ಮ ವೀಸಾ ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಸ್ವೈಪ್ ಮಾಡಿ.", why: ["ನಿಮ್ಮ ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ (IIT ಚೆನ್ನೈ ಹತ್ತಿರ)", "ನೀವು ವಾರಾಂತ್ಯಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಹೊರಗೆ ಊಟ ಮಾಡುತ್ತೀರಿ", "ಈ ವಾರದಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಉಳಿತಾಯದ ಸಾಮರ್ಥ್ಯ"] },
      2: { title: "ವಿಮಾನ ನಿಲ್ದಾಣ ಲೌಂಜ್ ಪ್ರವೇಶ", description: "ದೇಶೀಯ ಲೌಂಜ್‌ಗಳಿಗೆ ಉಚಿತ ಪ್ರವೇಶ.", howToUse: "ಲೌಂಜ್ ರಿಸೆಪ್ಷನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ವೀಸಾ ಕಾರ್ಡ್ ಮತ್ತು ಬೋರ್ಡಿಂಗ್ ಪಾಸ್ ತೋರಿಸಿ.", why: ["ನಿಮ್ಮ ಮುಂಬರುವ ವಿಮಾನ ಪತ್ತೆಯಾಗಿದೆ", "ನಿಮ್ಮ ಕಾರ್ಡ್ ಶ್ರೇಣಿಗೆ ಪ್ರೀಮಿಯಂ ಪ್ರಯೋಜನ", "ಹಾರಾಟದ ಮೊದಲು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ"] },
      3: { title: "1 ಸಿನಿಮಾ ಟಿಕೆಟ್ ಖರೀದಿಸಿ 1 ಉಚಿತ ಪಡೆಯಿರಿ", description: "ವಾರಾಂತ್ಯದ ಪ್ರದರ್ಶನಗಳಿಗೆ BookMyShow ನಲ್ಲಿ ಮಾನ್ಯವಾಗಿದೆ.", howToUse: "ಚೆಕ್‌ಔಟ್‌ನಲ್ಲಿ ಆಫರ್‌ಗಳ ವಿಭಾಗದ ಅಡಿಯಲ್ಲಿ 'ವೀಸಾ ಆಫರ್' ಆಯ್ಕೆಮಾಡಿ.", why: ["ಹೊಸ ಬಿಡುಗಡೆ 'ಕಲ್ಕಿ' ಟ್ರೆಂಡಿಂಗ್‌ನಲ್ಲಿದೆ", "ವಾರಾಂತ್ಯದ ಆಫರ್ ಲಭ್ಯವಿದೆ"] },
      4: { title: "ಕ್ರೋಮಾದಲ್ಲಿ 10% ರಿಯಾಯಿತಿ", description: "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮೇಲೆ ತ್ವರಿತ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ.", howToUse: "ಬಿಲ್ಲಿಂಗ್ ಕೌಂಟರ್‌ನಲ್ಲಿ 'ವೀಸಾ ಇನ್‌ಸ್ಟಂಟ್ ಡಿಸ್ಕೌಂಟ್' ಕೇಳಿ.", why: ["ಈ ವಾರ ಗ್ಯಾಜೆಟ್‌ಗಳಲ್ಲಿ ಉತ್ತಮ ಡೀಲ್‌ಗಳು", "ಪಾಲುದಾರ ಆಫರ್"] },
      5: { title: "Udemy ಕೋರ್ಸ್ ರಿಯಾಯಿತಿ", description: "ಅಪ್‌ಸ್ಕಿಲ್ಲಿಂಗ್ ಕೋರ್ಸ್‌ಗಳ ಮೇಲೆ ಫ್ಲಾಟ್ 20% ರಿಯಾಯಿತಿ.", howToUse: "ಚೆಕ್‌ಔಟ್‌ನಲ್ಲಿ ಕೂಪನ್ ಕೋಡ್ VISA20 ಬಳಸಿ.", why: ["ನಿಮ್ಮ ವೃತ್ತಿಜೀವನಕ್ಕಾಗಿ ಕೌಶಲ್ಯ ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ", "ವಿದ್ಯಾರ್ಥಿ ಪ್ರಯೋಜನ"] }
    }
  },
  Bengali: {
    ui: {
      savingsTitle: "আপনি মাসে ₹1,240 বাঁচাতে পারেন",
      savingsNote: "আপনার খরচের ধরণগুলির উপর ভিত্তি করে অনুমান করা হয়েছে",
      recommendedHeader: "আপনার জন্য প্রস্তাবিত",
      otherHeader: "অন্যান্য সুবিধা",
      claimBtn: "এখনই দাবি করুন",
      claimedBtn: "দাবি করা হয়েছে ✓",
      viewBtn: "বিবরণ দেখুন",
      whyHeader: "ℹ️ আমি কেন এটি দেখছি?",
      howToUse: "কিভাবে ব্যবহার করবেন:",
      nudgeTitle: "সঠিক জায়গা, সঠিক সময়!",
      nudgeText: "আপনি একটি ভিসা পার্টনার ক্যাফের কাছে আছেন — 5% ক্যাশব্যাক পেতে আপনার কার্ড ব্যবহার করুন।",
      nudgeBtn: "সুবিধা দেখুন",
      dismissBtn: "খারিজ করুন"
    },
    data: {
      1: { title: "ডাইনিংয়ে 5% ক্যাশব্যাক", description: "পার্টনার রেস্তোরাঁগুলিতে আপনার পরবর্তী খাবারে সাশ্রয় করুন।", howToUse: "পেমেন্ট গেটওয়েতে আপনার ভিসা কার্ড নির্বাচন করুন বা টার্মিনালে সোয়াইপ করুন।", why: ["আপনার অবস্থানের উপর ভিত্তি করে (IIT চেন্নাইয়ের কাছে)", "আপনি প্রায়শই সপ্তাহান্তে বাইরে খান", "এই সপ্তাহে সর্বোচ্চ সাশ্রয়ের সম্ভাবনা"] },
      2: { title: "এয়ারপোর্ট লাউঞ্জ অ্যাক্সেস", description: "ঘরোয়া লাউঞ্জে বিনামূল্যে প্রবেশ।", howToUse: "লাউঞ্জ রিসেপশনে আপনার ভিসা কার্ড এবং বোর্ডিং পাস দেখান।", why: ["আপনার আসন্ন ফ্লাইট সনাক্ত করা হয়েছে", "আপনার কার্ড টিয়ারের জন্য প্রিমিয়াম সুবিধা", "উড়ার আগে বিশ্রাম নিন"] },
      3: { title: "1টি মুভি টিকিট কিনলে 1টি ফ্রি", description: "সপ্তাহান্তের শোগুলির জন্য BookMyShow-তে বৈধ।", howToUse: "চেকআউটে অফার বিভাগের অধীনে 'ভিসা অফার' নির্বাচন করুন।", why: ["নতুন রিলিজ 'কল্কি' ট্রেন্ডিংয়ে আছে", "উইকএন্ড অফার উপলব্ধ"] },
      4: { title: "ক্রোমাতে 10% ছাড়", description: "ইলেকট্রনিক্সে তাত্ক্ষণিক ছাড় পান।", howToUse: "বিলিং কাউন্টারে 'ভিসা ইনস্ট্যান্ট ডিসকাউন্ট' চান।", why: ["এই সপ্তাহে গ্যাজেটগুলিতে দুর্দান্ত ডিল", "পার্টনার অফার"] },
      5: { title: "Udemy কোর্স ডিসকাউন্ট", description: "আপস্কিলিং কোর্সে ফ্ল্যাট 20% ছাড়।", howToUse: "চেকআউটে কুপন কোড VISA20 ব্যবহার করুন।", why: ["আপনার ক্যারিয়ারের জন্য দক্ষতা বাড়ান", "ছাত্র সুবিধা"] }
    }
  }
};

// Base Mock Data (Structure only, text replaced by translation)
const BASE_BENEFITS = [
  { id: 1, type: "Dining", icon: "🍽️", redirectUrl: "https://www.zomato.com" },
  { id: 2, type: "Travel", icon: "✈️", redirectUrl: "https://www.loungekey.com" },
  { id: 3, type: "Movies", icon: "🎬", redirectUrl: "https://in.bookmyshow.com" },
  { id: 4, type: "Shopping", icon: "🛍️", redirectUrl: "https://www.croma.com" },
  { id: 5, type: "Education", icon: "📚", redirectUrl: "https://www.udemy.com" }
];

export default function Dashboard() {
  const location = useLocation();
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const storedLang = localStorage.getItem("language");
    if (storedLang) setLanguage(storedLang);
  }, []);

  const t = DASHBOARD_TRANSLATIONS[language] || DASHBOARD_TRANSLATIONS["English"];
  // Fallback to English data if specific language data is missing
  const tData = t.data || DASHBOARD_TRANSLATIONS["English"].data;

  // Merge base data with translated text
  const benefits = BASE_BENEFITS.map(b => ({
    ...b,
    ...tData[b.id]
  }));

  const [selectedId, setSelectedId] = useState(1);
  const [claimed, setClaimed] = useState({});
  const [showWhy, setShowWhy] = useState(false);
  const [showNudge, setShowNudge] = useState(true);

  const selectedBenefit = benefits.find(b => b.id === selectedId) || benefits[0];
  const otherBenefits = benefits.filter(b => b.id !== selectedId);

  const handleClaim = (benefit) => {
    if (confirm(`${t.ui.howToUse}\n${benefit.howToUse}\n\nProceed to ${benefit.type} partner site?`)) {
      setClaimed(prev => ({ ...prev, [benefit.id]: true }));
      window.open(benefit.redirectUrl, "_blank");
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto", paddingBottom: 100 }}>

      {/* 4. SAVINGS TRACKER */}
      <div className="savings-tracker">
        <div className="savings-icon">💰</div>
        <div>
          <div className="savings-amount">{t.ui.savingsTitle}</div>
          <div className="savings-note">{t.ui.savingsNote}</div>
        </div>
      </div>

      <h2>{t.ui.recommendedHeader}</h2>

      {/* MAIN RECOMMENDATION CARD */}
      <div className="highlight">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <div>
            <div className="category-badge">{selectedBenefit.icon} {selectedBenefit.type}</div>
            <h3>{selectedBenefit.title}</h3>
            <p>{selectedBenefit.description}</p>

            <div style={{ marginTop: 16, marginBottom: 16, background: 'rgba(255,255,255,0.1)', padding: 12, borderRadius: 8 }}>
              <strong>{t.ui.howToUse}</strong>
              <div style={{ fontSize: '0.9em', marginTop: 4 }}>{selectedBenefit.howToUse}</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => handleClaim(selectedBenefit)}
        >
          {claimed[selectedBenefit.id] ? t.ui.claimedBtn : t.ui.claimBtn}
        </button>

        {/* 1. AI EXPLANATION PANEL */}
        <div className="why-panel">
          <div className="why-header" onClick={() => setShowWhy(!showWhy)}>
            <span>{t.ui.whyHeader}</span>
            <span>{showWhy ? "▲" : "▼"}</span>
          </div>
          {showWhy && (
            <ul className="why-content">
              {selectedBenefit.why.map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h3>{t.ui.otherHeader}</h3>

      {/* 3. ICONS & CATEGORY-BASED BENEFITS */}
      <div className="grid">
        {otherBenefits.map((b) => (
          <div key={b.id} className="benefit" onClick={() => { setSelectedId(b.id); setShowWhy(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ cursor: 'pointer' }}>
            <div className="benefit-header">
              <span className="benefit-icon">{b.icon}</span>
              <span className="benefit-type">{b.type}</span>
            </div>
            <strong>{b.title}</strong>
            <p>{b.description}</p>
            <button
              className="secondary-btn"
              onClick={(e) => { e.stopPropagation(); setSelectedId(b.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              {t.ui.viewBtn}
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
              <strong>{t.ui.nudgeTitle}</strong>
              <p>{t.ui.nudgeText}</p>
            </div>
          </div>
          <div className="nudge-actions">
            <button onClick={() => { setSelectedId(1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t.ui.nudgeBtn}</button>
            <button className="dismiss-btn" onClick={() => setShowNudge(false)}>{t.ui.dismissBtn}</button>
          </div>
        </div>
      )}

    </div>
  );
}
