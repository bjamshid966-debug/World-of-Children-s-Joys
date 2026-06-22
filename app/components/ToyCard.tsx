"use client";
import { Toy } from "../data";

interface ToyCardProps {
  toy: Toy;
  onAdd: (toy: Toy) => void;
}

export default function ToyCard({ toy, onAdd }: ToyCardProps) {
  return (
    <div className="card-hover" style={{
      background: "white",
      borderRadius: 24,
      overflow: "hidden",
      boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
    }}>
      {/* Emoji block */}
      <div style={{
        background: toy.color + "22",
        padding: "28px 20px",
        textAlign: "center",
        position: "relative",
      }}>
        <div style={{ fontSize: 64 }}>{toy.emoji}</div>
        {toy.badge && (
          <span style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: "white",
            borderRadius: 20,
            padding: "4px 10px",
            fontSize: 11,
            fontWeight: 800,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}>{toy.badge}</span>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "16px 20px 20px" }}>
        <div style={{ fontSize: 12, color: toy.color, fontWeight: 700, marginBottom: 4 }}>
          {toy.category} · {toy.age}
        </div>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6, fontFamily: "Nunito" }}>
          {toy.name}
        </div>
        <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12, lineHeight: 1.4 }}>
          {toy.description}
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          <span style={{ color: "#F59E0B", fontSize: 14 }}>{"⭐".repeat(Math.round(toy.rating))}</span>
          <span style={{ fontSize: 12, fontWeight: 700 }}>{toy.rating}</span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>({toy.reviews})</span>
        </div>

        {/* Price + Button */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontWeight: 900, fontSize: 20, color: toy.color, fontFamily: "Nunito" }}>
              {toy.price.toLocaleString()} ₽
            </span>
            {toy.oldPrice && (
              <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "line-through", marginLeft: 8 }}>
                {toy.oldPrice.toLocaleString()} ₽
              </span>
            )}
          </div>
          <button
            onClick={() => onAdd(toy)}
            style={{
              background: toy.color,
              color: "white",
              border: "none",
              borderRadius: 30,
              padding: "8px 18px",
              fontWeight: 800,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "Nunito",
              transition: "transform 0.1s",
            }}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.95)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            + В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
