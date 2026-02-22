import { useState } from "react";
import Card from "../../components/Card";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
}

export default function Projects() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Landing Page UI",
      description: "Design the new landing page",
      priority: "High",
      status: "To Do",
    },
    {
      id: 2,
      title: "Integration API",
      description: "Connect CRM backend",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Fix Dashboard Bugs",
      description: "Resolve UI issues on mobile",
      priority: "Low",
      status: "Review",
    },
  ]);

  const statuses = ["To Do", "In Progress", "Review", "Done"];

  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  const openAddModal = () => {
    setEditTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditTask(task);
    setModalOpen(true);
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const newTask = {
      id: editTask?.id || Date.now(),
      title: form.get("title")!.toString(),
      description: form.get("description")!.toString(),
      priority: form.get("priority")!.toString(),
      status: form.get("status")!.toString(),
    };

    if (editTask) {
      setTasks(tasks.map((t) => (t.id === editTask.id ? newTask : t)));
    } else {
      setTasks([...tasks, newTask]);
    }

    setModalOpen(false);
  };

  // Drag & Drop Handlers
  const onDragStart = (e: any, taskId: number) => {
    e.dataTransfer.setData("taskId", taskId.toString());
  };

  const onDrop = (e: any, status: string) => {
    const taskId = parseInt(e.dataTransfer.getData("taskId"));
    setTasks(
      tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: status,
            }
          : t
      )
    );
  };

  const allowDrop = (e: any) => e.preventDefault();

  // Priority Badge
  const badgeStyle: any = {
    High: { background: "#ef4444", color: "white" },
    Medium: { background: "#f59e0b", color: "white" },
    Low: { background: "#3b82f6", color: "white" },
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Project Management (Kanban Board)</h1>

      <button
        onClick={openAddModal}
        style={{
          background: "#0065ff",
          color: "white",
          padding: "10px 20px",
          borderRadius: 8,
          border: "none",
          marginBottom: 20,
        }}
      >
        + Add Task
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
        }}
      >
        {statuses.map((status) => (
          <Card key={status} title={status}>
            <div
              onDrop={(e) => onDrop(e, status)}
              onDragOver={allowDrop}
              style={{ minHeight: 400 }}
            >
              {tasks
                .filter((t) => t.status === status)
                .map((t) => (
                  <div
                    key={t.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, t.id)}
                    style={{
                      padding: 15,
                      background: "#fff",
                      borderRadius: 12,
                      marginBottom: 12,
                      border: "1px solid #ddd",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                    }}
                  >
                    <h4>{t.title}</h4>
                    <p style={{ fontSize: 14, color: "#555" }}>{t.description}</p>

                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 12,
                        ...badgeStyle[t.priority],
                      }}
                    >
                      {t.priority}
                    </span>

                    <div style={{ marginTop: 10 }}>
                      <button
                        onClick={() => openEditModal(t)}
                        style={{ marginRight: 8 }}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTask(t.id)}
                        style={{ color: "red" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div style={backdropStyle}>
          <div style={modalStyle}>
            <h3>{editTask ? "Edit Task" : "Add Task"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Title</label>
              <input
                name="title"
                required
                defaultValue={editTask?.title}
                style={inputStyle}
              />

              <label>Description</label>
              <textarea
                name="description"
                required
                defaultValue={editTask?.description}
                style={{ ...inputStyle, height: 70 }}
              />

              <label>Priority</label>
              <select
                name="priority"
                defaultValue={editTask?.priority || "Medium"}
                style={inputStyle}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <label>Status</label>
              <select
                name="status"
                defaultValue={editTask?.status || "To Do"}
                style={inputStyle}
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <button type="submit" style={submitBtn}>
                Save
              </button>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={cancelBtn}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle: any = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #ccc",
};

const backdropStyle: any = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modalStyle: any = {
  background: "white",
  padding: 25,
  borderRadius: 14,
  width: 420,
};

const submitBtn: any = {
  background: "#0065ff",
  color: "white",
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
};

const cancelBtn: any = {
  marginLeft: 10,
  padding: "10px 20px",
  borderRadius: 8,
  background: "#ddd",
};