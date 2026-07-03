import { useState } from "react";
import BottomNav from "../components/layout/BottomNav";
import Card from "../components/ui/Card";
import TaskCard from "../components/tasks/TaskCard";

export default function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "حفظ سورة البقرة", status: "pending", icon: "📖" },
    { id: 2, title: "تمرين المقاومة", status: "done", icon: "💪" },
    { id: 3, title: "قراءة 20 صفحة", status: "pending", icon: "📚" },
  ]);

  const completed = tasks.filter((task) => task.status === "done").length;
  const progress = Math.round((completed / tasks.length) * 100);

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "done" ? "pending" : "done" }
          : task
      )
    );
  }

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
      <header style={{ textAlign: "center", marginBottom: "24px" }}>
        <div style={{ color: "#7C3AED", fontWeight: "800" }}>✅ المهام</div>

        <h1 style={{ color: "#4C1D95", fontSize: "44px", margin: "8px 0" }}>
          خطة اليوم
        </h1>

        <p style={{ color: "#7C6F91", margin: 0 }}>
          خطوات صغيرة تصنع يومًا أجمل
        </p>
      </header>

      <Card>
        <div style={{ textAlign: "center" }}>
          <div style={{ color: "#7C6F91", fontWeight: "700" }}>إنجاز المهام</div>

          <div
            style={{
              color: "#5B21B6",
              fontSize: "46px",
              fontWeight: "900",
              marginTop: "8px",
            }}
          >
            {progress}%
          </div>

          <div style={{ color: "#7C6F91", marginTop: "6px" }}>
            {completed} من {tasks.length} مكتملة
          </div>

          <div
            style={{
              height: "12px",
              background: "#E9D5FF",
              borderRadius: "999px",
              overflow: "hidden",
              marginTop: "18px",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(90deg,#7C3AED,#EC4899)",
                borderRadius: "999px",
              }}
            />
          </div>
        </div>
      </Card>

      <div style={{ marginTop: "24px", display: "grid", gap: "16px" }}>
        {tasks.map((task) => (
          <div key={task.id} onClick={() => toggleTask(task.id)}>
            <TaskCard title={task.title} status={task.status} icon={task.icon} />
          </div>
        ))}
      </div>

      <button
        style={{
          marginTop: "22px",
          width: "100%",
          border: "none",
          borderRadius: "22px",
          padding: "16px",
          background: "linear-gradient(90deg,#7C3AED,#EC4899)",
          color: "white",
          fontWeight: "900",
          fontSize: "15px",
          cursor: "pointer",
          boxShadow: "0 18px 45px rgba(124,58,237,.24)",
        }}
      >
        + إضافة مهمة جديدة
      </button>

      <BottomNav />
    </div>
  );
}
