import { useState } from "react";
import Header from "../components/layout/Header";
import BottomNav from "../components/layout/BottomNav";
import ProgressCard from "../components/ui/ProgressCard";
import StatCard from "../components/ui/StatCard";
import Card from "../components/ui/Card";

export default function Dashboard() {
  const [water, setWater] = useState(0);

  function addWater() {
    setWater((current) => Math.min(current + 1, 8));
  }

  function removeWater() {
    setWater((current) => Math.max(current - 1, 0));
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8F5FF",
        padding: "40px",
        paddingBottom: "120px",
      }}
    >
      <Header />

      <ProgressCard />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        <Card>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "36px" }}>💧</div>
            <div style={{ color: "#666", marginTop: "8px" }}>الماء</div>

            <div
              style={{
                fontSize: "34px",
                fontWeight: "bold",
                color: "#2563EB",
                margin: "10px 0",
              }}
            >
              {water}/8
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <button onClick={removeWater} style={waterButtonStyle}>
                −
              </button>
              <button onClick={addWater} style={waterButtonStyle}>
                +
              </button>
            </div>
          </div>
        </Card>

        <StatCard icon="📖" title="القرآن" value="0%" color="#DB2777" />
        <StatCard icon="🤲" title="الأذكار" value="0/12" color="#059669" />
        <StatCard icon="✅" title="المهام" value="0/7" color="#2563EB" />
        <StatCard icon="🏃" title="الرياضة" value="0 دقيقة" color="#EA580C" />
        <StatCard icon="😴" title="النوم" value="0 ساعة" color="#7C3AED" />
      </div>

      <div style={{ marginTop: "24px" }}>
        <Card>
          <h2 style={{ marginTop: 0, color: "#4C1D95" }}>خطة اليوم</h2>

          <div style={{ display: "grid", gap: "12px" }}>
            <label><input type="checkbox" /> قراءة ورد القرآن</label>
            <label><input type="checkbox" /> شرب 8 أكواب ماء</label>
            <label><input type="checkbox" /> مشي أو رياضة خفيفة</label>
            <label><input type="checkbox" /> أذكار الصباح والمساء</label>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}

const waterButtonStyle = {
  width: "38px",
  height: "38px",
  borderRadius: "14px",
  border: "none",
  background: "#EFF6FF",
  color: "#2563EB",
  fontSize: "22px",
  fontWeight: "bold",
  cursor: "pointer",
};
