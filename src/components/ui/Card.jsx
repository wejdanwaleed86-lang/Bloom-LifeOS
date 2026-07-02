export default function Card({ children, style }) {
  return (
    <section
      style={{
        background: "rgba(255, 255, 255, 0.78)",
        border: "1px solid rgba(168, 85, 247, 0.14)",
        borderRadius: "28px",
        padding: "24px",
        boxShadow: "0 24px 70px rgba(88, 28, 135, 0.10)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        ...style,
      }}
    >
      {children}
    </section>
  );
}
