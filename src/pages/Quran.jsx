import BottomNav from "../components/layout/BottomNav";
import Card from "../components/ui/Card";

export default function Quran() {
  const plan = {
    duration: "سنة",
    surah: "سورة البقرة",
    from: 1,
    to: 20,
    progress: 25,
    streak: 0,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8F5FF",
        padding: "40px",
        paddingBottom: "120px",
        direction: "rtl",
      }}
    >
      <header
        style={{
          textAlign: "center",
          marginBottom: "28px",
        }}
      >
        <div
          style={{
            color: "#7C3AED",
            fontWeight: "700",
            fontSize: "15px",
            marginBottom: "8px",
          }}
        >
          📖 القرآن الكريم
        </div>

        <h1
          style={{
            margin: 0,
            color: "#4C1D95",
            fontSize: "42px",
            fontWeight: "800",
          }}
        >
          ورد اليوم
        </h1>

        <p
          style={{
            marginTop: "10px",
            color: "#7C6F91",
          }}
        >
          خطوة هادئة تقربك من ختم القرآن
        </p>
      </header>

      <Card>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "52px" }}>📘</div>

          <h2
            style={{
              margin: "10px 0 6px",
              color: "#4C1D95",
            }}
          >
            {plan.surah}
          </h2>

          <p
            style={{
              color: "#7C6F91",
              marginBottom: "22px",
            }}
          >
            من الآية {plan.from} إلى الآية {plan.to}
          </p>

          <div
            style={{
              height: "12px",
              background: "#E9D5FF",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${plan.progress}%`,
                height: "100%",
                background:
                  "linear-gradient(90deg,#7C3AED,#A855F7)",
                borderRadius: "999px",
              }}
            />
          </div>

          <div
            style={{
              marginTop: "12px",
              color: "#5B21B6",
              fontWeight: "700",
            }}
          >
            {plan.progress}%
          </div>

          <button
            style={{
              width: "100%",
              marginTop: "24px",
              padding: "15px",
              border: "none",
              borderRadius: "18px",
              background:
                "linear-gradient(90deg,#EC4899,#DB2777)",
              color: "white",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 14px 35px rgba(219,39,119,.30)",
            }}
          >
            ✓ أنهيت ورد اليوم
          </button>
        </div>
      </Card>

      <div style={{ height: "20px" }} />

      <Card>
        <h3
          style={{
            marginTop: 0,
            color: "#4C1D95",
          }}
        >
          الخطة
        </h3>

        <div
          style={{
            display: "grid",
            gap: "14px",
            color: "#4B5563",
          }}
        >
          <div>📅 ختم القرآن خلال {plan.duration}</div>

          <div>
            📖 ورد اليوم: من {plan.from} إلى {plan.to}
          </div>

          <div>🔥 الأيام المتتالية: {plan.streak}</div>
        </div>
      </Card>

      <BottomNav />
    </div>
  );
}

