import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [language, setLanguage] = useState("हिंदी");
  const [message, setMessage] = useState("");
const [reply, setReply] = useState("");
  const hindi = language === "हिंदी";

  const features = [
    ["🤖", "AI Assistant", "अपने सवालों के जवाब प्राप्त करें"],
    ["🏦", "Banking Assistant", "बैंकिंग कार्यों में सहायता"],
    ["📄", "Letter Generator", "पत्र एवं आवेदन तैयार करें"],
    ["📊", "Report Generator", "रिपोर्ट एवं विश्लेषण तैयार करें"],
    ["💰", "Loan Assistant", "ऋण नीति एवं ऋण फॉर्म"],
    ["📁", "PDF & Excel", "फाइल एवं रिपोर्ट प्रबंधन"],
    ["👥", "Employee Management", "कर्मचारी प्रबंधन"],
    ["⚙️", "Super Admin", "एडमिन कंट्रोल पैनल"]
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f6fc",
      fontFamily: "Arial, sans-serif",
      color: "#172033"
    }}>

      <header style={{
        background: "#101b35",
        color: "white",
        padding: "22px 6%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 15
      }}>
        <div>
          <h1 style={{margin: 0, fontSize: 30}}>
            KAUSTAR <span style={{color: "#55d6be"}}>AI</span>
          </h1>
          <p style={{margin: "6px 0 0", color: "#cbd5e1"}}>
            YOUR PERSONAL AI PLATFORM
          </p>
        </div>

        <div>
          <button onClick={() =>
            setLanguage(hindi ? "English" : "हिंदी")
          } style={buttonStyle}>
            🌐 {language}
          </button>

          <button
  onClick={() => alert("Login button working")}
  style={buttonStyle}
>
  Login
</button>
            Login
          </button>
        </div>
      </header>

      <main style={{
        maxWidth: 1150,
        margin: "auto",
        padding: "35px 18px"
      }}>

        <section style={{
          background: "linear-gradient(120deg,#142b55,#1769e0)",
          color: "white",
          padding: "45px 25px",
          borderRadius: 20,
          textAlign: "center"
        }}>
          <h1 style={{fontSize: 34}}>
            {hindi
              ? "KAUSTAR AI में आपका स्वागत है!"
              : "Welcome to KAUSTAR AI!"}
          </h1>

          <p style={{fontSize: 18}}>
            {hindi
              ? "आपका अपना स्मार्ट AI प्लेटफॉर्म"
              : "Your Personal Smart AI Platform"}
          </p>

          <p>
            Banking • Business • Documents • Reports
          </p>
        </section>

        <section style={{
          background: "white",
          padding: 25,
          borderRadius: 18,
          marginTop: 25,
          boxShadow: "0 4px 18px #00000010"
        }}>
          <h2>
            🤖 {hindi ? "KAUSTAR AI से पूछें" : "Ask KAUSTAR AI"}
          </h2>

          <p>
            {hindi
              ? "आज आप क्या जानना चाहते हैं?"
              : "What would you like to know today?"}
          </p>

          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder={
              hindi
                ? "अपना सवाल यहाँ लिखें..."
                : "Type your question here..."
            }
            style={{
              width: "100%",
              height: 100,
              padding: 15,
              boxSizing: "border-box",
              border: "1px solid #ccd3df",
              borderRadius: 10,
              fontSize: 16
            }}
          />

          <button
  onClick={async () => {
    if (!message.trim()) {
      alert("कृपया अपना सवाल लिखें");
      return;
    }

    try {
      const response = await fetch(
        "https://kaustat-ai.onrender.com/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message })
        }
      );

      const data = await response.json();

      if (data.success) {
      setReply(data.reply);  
      } else {
        alert(data.error || "AI Error");
      }
    } catch (error) {
      alert("Server connection failed");
    }
  }}
  style={{
    background: "#1769e0",
    color: "white",
    padding: "14px 28px",
    border: 0,
    borderRadius: 9,
    marginTop: 12,
    fontSize: 16
  }}
>
  Send Message ➤
</button>
  {reply && (
  <div style={{
    marginTop: 20,
    padding: 18,
    background: "#e8f5e9",
    borderRadius: 12,
    whiteSpace: "pre-wrap",
    lineHeight: 1.7
  }}>
    <h3>🤖 KAUSTAR AI का जवाब</h3>
    {reply}
  </div>
)}      </section>

        <h2 style={{marginTop: 40}}>
          {hindi ? "KAUSTAR की सुविधाएँ" : "KAUSTAR Features"}
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 18
        }}>
          {features.map((item, index) => (
            <div key={index} style={{
              background: "white",
              padding: 22,
              borderRadius: 15,
              boxShadow: "0 3px 14px #00000010"
            }}>
              <div style={{fontSize: 35}}>{item[0]}</div>

              <h3>{item[1]}</h3>

              <p style={{color: "#64748b"}}>
                {item[2]}
              </p>

              <button
                onClick={() => {
  if (item[1] === "AI Assistant") {
  setMessage("नमस्ते KAUSTAR AI, मेरी सहायता करें।");
  document.querySelector("textarea")?.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
} else if (item[1] === "Banking Assistant") {
    
    setMessage("मैं एक सहकारी बैंक के लिए Banking Assistant की सहायता चाहता हूँ। कृपया मेरे अगले प्रश्न का बैंकिंग-केंद्रित उत्तर दें।");
    document.querySelector("textarea")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  } else {
    alert(item[1] + " will be configured soon.");
  }
}}
                style={{
                  background: "#101b35",
                  color: "white",
                  border: 0,
                  padding: "10px 18px",
                  borderRadius: 7
                }}>
                Open →
              </button>
            </div>
          ))}
        </div>

        <footer style={{
          textAlign: "center",
          marginTop: 45,
          padding: 20,
          color: "#64748b"
        }}>
          © 2026 KAUSTAR AI | All Rights Reserved
        </footer>

      </main>
    </div>
  );
}

const buttonStyle = {
  background: "#1769e0",
  color: "white",
  padding: "12px 18px",
  border: 0,
  borderRadius: 8,
  marginLeft: 8,
  fontSize: 15
};

createRoot(document.getElementById("root")).render(<App />);
