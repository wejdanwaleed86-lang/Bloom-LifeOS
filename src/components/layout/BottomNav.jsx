export default function BottomNav() {
  return (
    <nav
      style={{
        position: "fixed",
        bottom: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(520px, calc(100% - 32px))",
        background: "rgba(255,255,255,0.88)",
        border: "1px solid #F3E8FF",
        borderRadius: "28px",
        padding: "12px",
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "8px",
        boxShadow: "0 20px 60px rgba(88,28,135,0.16)",
        backdropFilter: "blur(18px)",
        zIndex: 50,
      }}
    >
      <NavItem icon="🏠" label="الرئيسية" active />
      <NavItem icon="📖" label="القرآن" />
      <NavItem icon="✅" label="المهام" />
      <NavItem icon="💪" label="الصحة" />
      <NavItem icon="👤" label="أنا" />
    </nav>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <button
      style={{
        border: "none",
        background: active ? "#F3E8FF" : "transparent",
        borderRadius: "20px",
        padding: "10px 6px",
        color: active ? "#5B21B6" : "#7C6F91",
        fontWeight: active ? "700" : "500",
        cursor: "pointer",
      }}
    >
      <div style={{ fontSize: "20px" }}>{icon}</div>
      <div style={{ fontSize: "12px", marginTop: "4px" }}>{label}</div>
    </button>
  );
}
