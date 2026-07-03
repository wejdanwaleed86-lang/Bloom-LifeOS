export default function TaskCard({ title, status, icon }) {
  const isDone = status === "done";

  return (
    <div
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow =
          "0 30px 70px rgba(88,28,135,.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 22px 60px rgba(88,28,135,.10)";
      }}
      style={{
        width: "100%",
        background: isDone
          ? "linear-gradient(135deg, rgba(236,253,245,.9), rgba(255,255,255,.85))"
          : "rgba(255,255,255,0.82)",
        border: isDone
          ? "1px solid rgba(16,185,129,.22)"
          : "1px solid rgba(168,85,247,.16)",
        borderRadius: "28px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 22px 60px rgba(88,28,135,0.10)",
        backdropFilter: "blur(18px)",
        transition: "all .25s ease",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "18px",
            background: isDone ? "#D1FAE5" : "#F3E8FF",
            display: "grid",
            placeItems: "center",
            fontSize: "24px",
          }}
        >
          {icon}
        </div>

        <div>
          <div
            style={{
              color: "#4C1D95",
              fontWeight: "900",
              fontSize: "17px",
            }}
          >
            {title}
          </div>

          <div
            style={{
              color: isDone ? "#059669" : "#7C6F91",
              fontSize: "13px",
              marginTop: "6px",
              fontWeight: "600",
            }}
          >
            {isDone ? "مكتملة" : "بانتظار الإنجاز"}
          </div>
        </div>
      </div>

      <div
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "50%",
          background: isDone ? "#10B981" : "#F3E8FF",
          color: isDone ? "white" : "#7C3AED",
          display: "grid",
          placeItems: "center",
          fontWeight: "900",
          fontSize: "18px",
        }}
      >
        {isDone ? "✓" : "○"}
      </div>
    </div>
  );
}
