"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import ToyCard from "./components/ToyCard";
import { toys, parks, Toy } from "./data";

export default function Home() {
  const [cart, setCart] = useState<Toy[]>([]);
  const [toast, setToast] = useState("");

  const addToCart = (toy: Toy) => {
    setCart(prev => [...prev, toy]);
    setToast("🎉 " + toy.name + " добавлен в корзину!");
    setTimeout(() => setToast(""), 2500);
  };

  const featuredToys = toys.slice(0, 4);
  const featuredParks = parks.slice(0, 3);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar cartCount={cart.length} />

      {toast && (
        <div style={{
          position: "fixed", bottom: 30, right: 30,
          background: "#1A1A2E", color: "white",
          padding: "14px 22px", borderRadius: 16, fontWeight: 700,
          zIndex: 999, fontSize: 15, boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
        }}>{toast}</div>
      )}

      {/* HERO */}
      <section style={{
        background: "linear-gradient(135deg, #FF6B35 0%, #FF8C61 50%, #FFE66D 100%)",
        padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 20, left: "5%", fontSize: 40, opacity: 0.3 }} className="float">🌟</div>
        <div style={{ position: "absolute", top: 40, right: "8%", fontSize: 50, opacity: 0.3 }} className="float">🎈</div>
        <div style={{ position: "absolute", bottom: 20, left: "12%", fontSize: 35, opacity: 0.3 }} className="float">🦋</div>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div style={{ fontSize: 72, marginBottom: 16 }}>🎠</div>
          <h1 style={{
            fontFamily: "Nunito", fontWeight: 900,
            fontSize: "clamp(36px, 6vw, 64px)", color: "white",
            margin: "0 0 16px", lineHeight: 1.1,
          }}>Мир детских радостей</h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 20, fontWeight: 600, marginBottom: 36 }}>
            Лучшие игрушки 🧸 · Красивые парки 🌳 · Счастливые дети 🎉
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/toys" style={{
              background: "#1A1A2E", color: "white", borderRadius: 30,
              padding: "16px 32px", fontWeight: 900, fontSize: 16,
              textDecoration: "none", fontFamily: "Nunito",
            }}>🛒 Купить игрушки</Link>
            <Link href="/parks" style={{
              background: "transparent", color: "white", border: "2px solid white",
              borderRadius: 30, padding: "16px 32px", fontWeight: 900, fontSize: 16,
              textDecoration: "none", fontFamily: "Nunito",
            }}>🌳 Найти парк</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "white", padding: "40px 24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
        <div style={{
          maxWidth: 900, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24, textAlign: "center",
        }}>
          {[
            { emoji: "🧸", num: "500+", label: "Видов игрушек" },
            { emoji: "🌳", num: "50+", label: "Парков мира" },
            { emoji: "😊", num: "10K+", label: "Счастливых детей" },
            { emoji: "🚚", num: "Бесплатно", label: "Доставка от 2000₽" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: 36 }}>{s.emoji}</div>
              <div style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 28, color: "var(--primary)" }}>{s.num}</div>
              <div style={{ color: "var(--text-muted)", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TOYS */}
      <section style={{ padding: "64px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
          <div>
            <div style={{ fontSize: 13, color: "var(--primary)", fontWeight: 700, marginBottom: 4 }}>МАГАЗИН</div>
            <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 34, margin: 0 }}>🧸 Популярные игрушки</h2>
          </div>
          <Link href="/toys" style={{
            background: "var(--primary)", color: "white", textDecoration: "none",
            padding: "12px 24px", borderRadius: 30, fontWeight: 800, fontFamily: "Nunito",
          }}>Все игрушки →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {featuredToys.map(toy => <ToyCard key={toy.id} toy={toy} onAdd={addToCart} />)}
        </div>
      </section>

      {/* PARKS */}
      <section style={{ background: "white", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
            <div>
              <div style={{ fontSize: 13, color: "var(--secondary)", fontWeight: 700, marginBottom: 4 }}>ОТДЫХ</div>
              <h2 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 34, margin: 0 }}>🌳 Лучшие парки для детей</h2>
            </div>
            <Link href="/parks" style={{
              background: "var(--secondary)", color: "white", textDecoration: "none",
              padding: "12px 24px", borderRadius: 30, fontWeight: 800, fontFamily: "Nunito",
            }}>Все парки →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
            {featuredParks.map(park => (
              <div key={park.id} className="card-hover" style={{
                background: park.color + "11", border: "2px solid " + park.color + "33", borderRadius: 24, padding: 28,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
                  <div style={{
                    background: park.color + "22", borderRadius: 16, width: 64, height: 64,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36,
                  }}>{park.emoji}</div>
                  <div>
                    <div style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: 18 }}>{park.name}</div>
                    <div style={{ color: park.color, fontWeight: 700, fontSize: 13 }}>📍 {park.city}</div>
                  </div>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.5, marginBottom: 14 }}>{park.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {park.features.map((f, i) => (
                    <span key={i} style={{
                      background: "white", borderRadius: 20, padding: "4px 12px",
                      fontSize: 12, fontWeight: 700, boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    }}>{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1A1A2E", color: "white", padding: "48px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🎠</div>
        <div style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 24, color: "var(--primary)", marginBottom: 8 }}>КидЗона</div>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 24 }}>Делаем детство ярким и счастливым!</p>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {["О нас", "Доставка", "Возврат", "Контакты"].map(link => (
            <a key={link} href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontWeight: 600 }}>{link}</a>
          ))}
        </div>
        <div style={{ marginTop: 32, color: "rgba(255,255,255,0.3)", fontSize: 13 }}>© 2025 КидЗона. Все права защищены.</div>
      </footer>
    </div>
  );
}
