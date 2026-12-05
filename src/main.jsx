import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [language, setLanguage] = React.useState("हिंदी");
  const [message, setMessage] = React.useState("");

  const features = [
    ["💬", "AI Chat", "हिंदी और English में बातचीत"],
    ["🏦", "Banking Assistant", "बैंकिंग कार्यों में सहायता"],
    ["📄", "Letter Generator", "पत्र एवं आवेदन तैयार करें"],
    ["📊", "Report Generator", "बैंकिंग रिपोर्ट तैयार करें"],
    ["💰", "Loan Assistant", "ऋण नीति एवं ऋण फॉर्म"],
    ["📁", "PDF & Excel", "फाइल एवं रिपोर्ट प्रबंधन"],
    ["👥", "Employee Management", "कर्मचारी ID प्रबंधन"],
    ["⚙️", "Super Admin", "एडमिन कंट्रोल पैनल"]
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5fa",
      fontFamily: "Arial, sans-serif",
      color: "#172033"
    }}>
      <header style={{
        background: "#101b35",
        color: "white",
        padding: "22px"
      }}>
        <h1 style={{margin: 0, fontSize: 30}}>
          KAUSTAR <span style={{color:"#55d6be"}}>AI</span>
        </h1>
        <p>YOUR PERSONAL AI PLATFORM</p>
        <button onClick={() => setLanguage(
          language === "हिंदी" ? "English" : "हिंदी"
        )}>
          🌐 {language}
        </button>
      </header>

      <main style={{padding: 20, maxWidth: 1100, margin:"auto"}}>
        <h2>Welcome to KAUSTAR AI 👋</h2>
        <p>आपका अपना स्मार्ट AI प्लेटफॉर्म</p>

        <div style={{
          background: "#ffffff",
          padding: 20,
          borderRadius: 15,
          marginTop: 25
        }}>
          <h2>🤖 Ask KAUSTAR AI</h2>
          <p>आज आप क्या करना चाहते हैं?</p>

          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="अपना सवाल यहाँ लिखें..."
            style={{
              width: "100%",
              height: 100,
              padding: 12,
              boxSizing: "border-box",
              borderRadius: 10,
              border: "1px solid #ccd3df",
              fontSize: 16
            }}
          />

          <button
            onClick={() => alert(
              "AI सुविधा सक्रिय करने के लिए API कनेक्शन अगला चरण है।"
            )}
            style={{
              background: "#1769e0",
              color: "white",
              padding: "13px 25px",
              border: 0,
              borderRadius: 9,
              marginTop: 12,
              fontSize: 16
            }}>
            Send Message ➤
          </button>
        </div>

        <h2 style={{marginTop: 35}}>KAUSTAR Services</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 15
        }}>
          {features.map((item, index) => (
            <div key={index} style={{
              background: "white",
              padding: 20,
              borderRadius: 14,
              boxShadow: "0 3px 12px #00000010"
            }}>
              <div style={{fontSize: 32}}>{item[0]}</div>
              <h3>{item[1]}</h3>
              <p style={{color:"#64748b"}}>{item[2]}</p>
              <button
                onClick={() => alert(item[1] + " - Coming Soon")}
                style={{
                  background:"#101b35",
                  color:"white",
                  border:0,
                  padding:"10px 15px",
                  borderRadius:7
                }}>
                Open →
              </button>
            </div>
          ))}
        </div>

        <footer style={{
          textAlign:"center",
          marginTop:45,
          padding:20,
          color:"#64748b"
        }}>
          © 2026 KAUSTAR AI | All Rights Reserved
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
