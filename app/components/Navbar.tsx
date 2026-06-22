"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar({ cartCount = 0 }: { cartCount?: number }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      background: "white",
      boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 68,
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 32 }}>🎠</span>
          <span style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 22, color: "var(--primary)" }}>
            КидЗона
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/" style={navLink}>🏠 Главная</Link>
          <Link href="/toys" style={navLink}>🧸 Игрушки</Link>
          <Link href="/parks" style={navLink}>🌳 Парки</Link>
          <Link href="/cart" style={{
            ...navLink,
            background: "var(--primary)",
            color: "white",
            borderRadius: 30,
            padding: "8px 18px",
            position: "relative",
          }}>
            🛒 Корзина
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: -6,
                right: -6,
                background: "#FFE66D",
                color: "#1A1A2E",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 800,
              }}>{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

const navLink: React.CSSProperties = {
  textDecoration: "none",
  color: "var(--text)",
  fontWeight: 700,
  fontSize: 15,
  padding: "8px 14px",
  borderRadius: 12,
  transition: "background 0.2s",
  fontFamily: "Nunito",
};
