import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { typography } from "../../theme/typography";
import { radius } from "../../theme/radius";
import { shadows } from "../../theme/shadows";

export default function TaskCard({ title, status, icon }) {
  const isDone = status === "done";

  return (
    <div
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = shadows.lg;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = shadows.md;
      }}
      style={{
        width: "100%",
        background: isDone
          ? "linear-gradient(135deg,#ECFDF5,#FFFFFF)"
          : colors.white,
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: radius.xl,
        padding: spacing.lg,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: shadows.md,
        transition: ".25s",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: spacing.md,
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: radius.md,
            background: isDone ? "#D1FAE5" : colors.primarySoft,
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
              ...typography.body,
              fontWeight: "700",
              color: colors.text,
            }}
          >
            {title}
          </div>

          <div
            style={{
              ...typography.caption,
              color: isDone ? colors.success : colors.muted,
              marginTop: spacing.xs,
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
          borderRadius: radius.pill,
          background: isDone ? colors.success : colors.primarySoft,
          color: isDone ? "#fff" : colors.primary,
          display: "grid",
          placeItems: "center",
          fontWeight: "700",
        }}
      >
        {isDone ? "✓" : "○"}
      </div>
    </div>
  );
}
