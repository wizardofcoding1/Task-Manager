import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import TaskForm from "../features/tasks/TaskForm.jsx";
import TaskList from "../features/tasks/TaskList.jsx";
import { useTasks } from "../features/tasks/tasks.hooks.js";
import { useAuth } from "../hooks/useAuth.js";

function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { tasks, isLoading, error, loadTasks, createTask, updateTask, updateTaskStatus, deleteTask } =
    useTasks();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const stats = tasks.reduce(
    (summary, task) => {
      summary.total += 1;
      summary[task.status.toLowerCase()] += 1;
      return summary;
    },
    { total: 0, pending: 0, active: 0, completed: 0 }
  );

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <main className="dashboard-shell">
      <div className="ambient-shape ambient-shape-left" aria-hidden="true" />
      <div className="ambient-shape ambient-shape-right" aria-hidden="true" />

      <Navbar user={user} onLogout={handleLogout} isLoggingOut={isLoggingOut} />

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total Tasks</span>
          <strong>{stats.total}</strong>
        </article>
        <article className="stat-card">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </article>
        <article className="stat-card">
          <span>Active</span>
          <strong>{stats.active}</strong>
        </article>
        <article className="stat-card">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </article>
      </section>

      <section className="dashboard-grid">
        <TaskForm onCreate={createTask} />

        <section className="panel task-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Workspace</p>
              <h2>My tasks</h2>
            </div>
            <button type="button" className="text-button" onClick={loadTasks}>
              Refresh
            </button>
          </div>

          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            error={error}
            onRetry={loadTasks}
            onUpdate={updateTask}
            onAdvance={updateTaskStatus}
            onDelete={deleteTask}
          />
        </section>
      </section>
    </main>
  );
}

export default DashboardPage;
