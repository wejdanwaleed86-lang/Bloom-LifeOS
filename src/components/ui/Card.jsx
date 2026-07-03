import { colors } from "../../theme/colors";

export default function Card({ children, style }) {
  return (
    <section
      style={{
        background: "rgba(255, 255, 255, 0.78)",
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: "28px",
        padding: "24px",
        boxShadow: colors.cardShadow,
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
