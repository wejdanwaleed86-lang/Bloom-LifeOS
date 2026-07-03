import { colors } from "../../theme/colors";
import { radius } from "../../theme/radius";
import { shadows } from "../../theme/shadows";
import { spacing } from "../../theme/spacing";

export default function Button({
  children,
  onClick,
  style,
  type = "primary",
}) {
  const variants = {
    primary: {
      background: `linear-gradient(90deg, ${colors.primary}, ${colors.pink})`,
      color: "#fff",
    },
    secondary: {
      background: colors.primarySoft,
      color: colors.primary,
    },
  };

  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        border: "none",
        padding: spacing.md,
        borderRadius: radius.lg,
        fontWeight: "700",
        cursor: "pointer",
        boxShadow: shadows.md,
        transition: ".25s",
        ...variants[type],
        ...style,
      }}
    >
      {children}
    </button>
  );
}
