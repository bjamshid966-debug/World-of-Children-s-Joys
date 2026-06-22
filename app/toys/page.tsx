"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import ToyCard from "../components/ToyCard";
import { toys, categories, Toy } from "../data";

export default function ToysPage() {
  const [cart, setCart] = useState<Toy[]>([]);
  const [activeCategory, setActiveCategory] = useState("Все");
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  const addToCart = (toy: Toy) => {
    setCart(prev => [...prev, toy]);
    setToast("🎉 " + toy.name + " добавлен!");
    setTimeout(() => setToast(""), 2000);
  };

  const filtered = toys.filter(toy => {
    const matchCat = activeCategory === "Все" || toy.category === activeCategory;
    const matchSearch = toy.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar cartCount={cart.length} />

      {toast && (
        <div style={{
          position: "fixed", bottom: 30, right: 30, background: "#1A1A2E", color: "white",
          padding: "14px 22px", borderRadius: 16, fontWeight: 700, zIndex: 999,
        }}>{toast}</div>
      )}

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #A855F7, #EC4899)",
        padding: "60px 24px 40px", textAlign: "center",
      }}>
        <div style={{ fontSize: 60, marginBottom: 12 }}>🧸</div>
        <h1 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 44, color: "white", margin: "0 0 12px" }}>
          Магазин игрушек
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 18, fontWeight: 600, margin: 0 }}>
          {toys.length} игрушек для счастливых детей!
        </p>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
        {/* Search */}
        <div style={{ marginBottom: 28, maxWidth: 400 }}>
          <input
            type="text"
            placeholder="🔍 Поиск игрушки..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "14px 20px", borderRadius: 30,
              border: "2px solid #E5E7EB", fontSize: 16, fontFamily: "Nunito",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Categories */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 36 }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "10px 20px", borderRadius: 30, border: "none",
                background: activeCategory === cat ? "var(--primary)" : "white",
                color: activeCategory === cat ? "white" : "var(--text)",
                fontWeight: 700, fontSize: 14, cursor: "pointer",
                fontFamily: "Nunito", boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                transition: "all 0.2s",
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
            <div style={{ fontSize: 60 }}>🔍</div>
            <div style={{ fontFamily: "Nunito", fontWeight: 800, fontSize: 22, marginTop: 16 }}>Ничего не найдено</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {filtered.map(toy => <ToyCard key={toy.id} toy={toy} onAdd={addToCart} />)}
          </div>
        )}
      </div>
    </div>
  );
}
