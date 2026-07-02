import Card from "./Card";

export default function ProgressCard() {
  return (
    <Card>
      <div
        style={{
          textAlign: "center",
        }}
      >
        <div
          style={{
            color: "#7C3AED",
            fontSize: "14px",
            marginBottom: "10px",
          }}
        >
          إنجاز اليوم
        </div>

        <div
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            color: "#5B21B6",
          }}
        >
          0%
        </div>
      </div>
    </Card>
  );
}
