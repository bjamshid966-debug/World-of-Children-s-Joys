"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function CartPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />
      <div style={{ maxWidth: 600, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
        <div style={{ fontSize: 80, marginBottom: 24 }}>🛒</div>
        <h1 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 36, marginBottom: 16 }}>
          Корзина
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 18, marginBottom: 32 }}>
          Ваша корзина пуста. Добавьте игрушки с главной страницы!
        </p>
        <Link href="/toys" style={{
          background: "var(--primary)", color: "white", textDecoration: "none",
          padding: "16px 32px", borderRadius: 30, fontWeight: 800, fontSize: 16,
          fontFamily: "Nunito", display: "inline-block",
        }}>
          🧸 Перейти в магазин
        </Link>
      </div>
    </div>
  );
}
