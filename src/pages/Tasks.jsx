import { useState } from "react";
import BottomNav from "../components/layout/BottomNav";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import TaskCard from "../components/tasks/TaskCard";
import { colors } from "../theme/colors";

export default function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "حفظ سورة البقرة", status: "pending", icon: "📖" },
    { id: 2, title: "تمرين المقاومة", status: "done", icon: "💪" },
    { id: 3, title: "قراءة 20 صفحة", status: "pending", icon: "📚" },
  ]);

  const [newTask, setNewTask] = useState("");

  const completed = tasks.filter((task) => task.status === "done").length;
  const progress = Math.round((completed / tasks.length) * 100);

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "done" ? "pending" : "done" }
          : task
      )
    );
  }

  function addTask() {
    if (!newTask.trim()) return;

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTask,
        status: "pending",
        icon: "🌸",
      },
    ]);

    setNewTask("");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.background,
        padding: "40px",
        paddingBottom: "120px",
        direction: "rtl",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "28px" }}>
        <div style={{ color: colors.primary, fontWeight: "700" }}>
          ✅ المهام
        </div>

        <h1 style={{ color: colors.primaryDark, fontSize: "42px", margin: "8px 0" }}>
          خطة اليوم
        </h1>

        <p style={{ color: colors.muted }}>أنجزي شيئًا صغيرًا اليوم 🌸</p>
      </header>

      <Card>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: colors.primaryDark, marginBottom: "10px" }}>
            {progress}%
          </h2>

          <div style={{ color: colors.muted }}>
            {completed} من {tasks.length} مكتملة
          </div>

          <div
            style={{
              marginTop: "18px",
              height: "10px",
              background: colors.primarySoft,
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${colors.primary}, ${colors.pink})`,
              }}
            />
          </div>
        </div>
      </Card>

      <div style={{ marginTop: "24px" }}>
        <Card>
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="اكتبي مهمة جديدة..."
            style={{
              width: "100%",
              border: "1px solid rgba(168,85,247,.18)",
              borderRadius: "18px",
              padding: "14px",
              outline: "none",
              color: colors.text,
              fontSize: "15px",
              boxSizing: "border-box",
            }}
          />

          <div style={{ marginTop: "14px" }}>
            <Button onClick={addTask}>+ إضافة مهمة جديدة</Button>
          </div>
        </Card>
      </div>

      <div style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
        {tasks.map((task) => (
          <div key={task.id} onClick={() => toggleTask(task.id)}>
            <TaskCard title={task.title} status={task.status} icon={task.icon} />
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
