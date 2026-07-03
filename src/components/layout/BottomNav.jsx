import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {
  const location = useLocation();

  const items = [
    { to: "/", icon: "🏠", label: "الرئيسية" },
    { to: "/quran", icon: "📖", label: "القرآن" },
    { to: "/tasks", icon: "✅", label: "المهام" },
    { to: "/prayer", icon: "🕌", label: "الصلاة" },
    { to: "/", icon: "👤", label: "أنا" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        bottom: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(520px, calc(100% - 32px))",
        background: "rgba(255,255,255,.88)",
        backdropFilter: "blur(18px)",
        borderRadius: "28px",
        padding: "12px",
        display: "grid",
        gridTemplateColumns: "repeat(5,1fr)",
        gap: "8px",
        boxShadow: "0 20px 60px rgba(88,28,135,.12)",
        border: "1px solid rgba(168,85,247,.12)",
        zIndex: 100,
      }}
    >
      {items.map((item) => {
        const active = location.pathname === item.to;

        return (
          <Link
            key={item.label}
            to={item.to}
            style={{
              textDecoration: "none",
              textAlign: "center",
              padding: "10px",
              borderRadius: "18px",
              color: active ? "#6D28D9" : "#8B7AA8",
              background: active ? "#F3E8FF" : "transparent",
              transition: ".25s",
            }}
          >
            <div style={{ fontSize: "20px" }}>{item.icon}</div>
            <div
              style={{
                fontSize: "12px",
                marginTop: "5px",
                fontWeight: active ? "700" : "500",
              }}
            >
              {item.label}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
