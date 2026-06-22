"use client";
import Navbar from "../components/Navbar";
import { parks } from "../data";

export default function ParksPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #22C55E, #4ECDC4)",
        padding: "60px 24px 40px", textAlign: "center",
      }}>
        <div style={{ fontSize: 60, marginBottom: 12 }}>🌳</div>
        <h1 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 44, color: "white", margin: "0 0 12px" }}>
          Лучшие парки для детей
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 18, fontWeight: 600, margin: 0 }}>
          {parks.length} удивительных мест по всему миру
        </p>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 28 }}>
          {parks.map(park => (
            <div key={park.id} className="card-hover" style={{
              background: "white", borderRadius: 28, overflow: "hidden",
              boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            }}>
              {/* Park image area */}
              <div style={{
                background: "linear-gradient(135deg, " + park.color + "33, " + park.color + "11)",
                padding: "48px 24px",
                textAlign: "center",
                position: "relative",
              }}>
                <div style={{ fontSize: 80 }}>{park.emoji}</div>
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  background: "white", borderRadius: 20, padding: "6px 14px",
                  fontWeight: 800, fontSize: 13, color: park.color,
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                }}>
                  ⭐ {park.rating}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "24px 28px 28px" }}>
                <div style={{ color: park.color, fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  📍 {park.city}
                </div>
                <h3 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 22, margin: "0 0 12px" }}>
                  {park.name}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>
                  {park.description}
                </p>

                {/* Features */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                  {park.features.map((f, i) => (
                    <span key={i} style={{
                      background: park.color + "18", color: park.color,
                      borderRadius: 20, padding: "6px 14px",
                      fontSize: 13, fontWeight: 700,
                    }}>{f}</span>
                  ))}
                </div>

                <button style={{
                  width: "100%", background: park.color, color: "white",
                  border: "none", borderRadius: 30, padding: "14px",
                  fontWeight: 800, fontSize: 15, cursor: "pointer",
                  fontFamily: "Nunito",
                }}>
                  🗺️ Узнать больше
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Fun facts */}
        <div style={{
          marginTop: 60, background: "linear-gradient(135deg, #FFE66D, #FF6B35)",
          borderRadius: 28, padding: "40px 32px", textAlign: "center",
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💡</div>
          <h3 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 28, margin: "0 0 12px", color: "#1A1A2E" }}>
            Знаете ли вы?
          </h3>
          <p style={{ fontSize: 17, color: "#1A1A2E", opacity: 0.8, maxWidth: 600, margin: "0 auto 24px" }}>
            Дети, которые регулярно гуляют в парках, на 40% более активны и счастливы! 
            Природа развивает воображение и творческое мышление.
          </p>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { num: "2 часа", label: "в день на улице" },
              { num: "+40%", label: "счастья" },
              { num: "3x", label: "лучше сон" },
            ].map((s, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.5)", borderRadius: 16, padding: "16px 24px",
              }}>
                <div style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 26, color: "#1A1A2E" }}>{s.num}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A2E", opacity: 0.7 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
