import BottomNav from "../components/layout/BottomNav";

export default function Prayer() {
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
      <h1
        style={{
          textAlign: "center",
          color: "#4C1D95",
          fontSize: "44px",
        }}
      >
        🕌 الصلاة
      </h1>

      <BottomNav />
    </div>
  );
}
