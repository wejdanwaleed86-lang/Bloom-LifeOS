import Card from "./Card";

export default function StatCard({
  icon,
  title,
  value,
  color = "#7C3AED",
}) {
  return (
    <Card>
      <div
        style={{
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "34px",
            marginBottom: "10px",
          }}
        >
          {icon}
        </div>

        <div
          style={{
            fontSize: "16px",
            color: "#666",
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: color,
            marginTop: "8px",
          }}
        >
          {value}
        </div>
      </div>
    </Card>
  );
}
