import Loader from "../../components/ui/Loader.jsx";
import TaskCard from "./TaskCard.jsx";

function TaskList({
  tasks,
  isLoading,
  error,
  onRetry,
  onUpdate,
  onAdvance,
  onDelete,
}) {
  if (isLoading) {
    return <Loader label="Loading your tasks..." />;
  }

  if (error) {
    return (
      <section className="panel">
        <p className="banner banner-error">{error}</p>
        <button type="button" className="button button-primary" onClick={onRetry}>
          Retry
        </button>
      </section>
    );
  }

  if (!tasks.length) {
    return (
      <section className="panel empty-panel">
        <p className="eyebrow">No tasks yet</p>
        <h2>Your board is ready for its first task.</h2>
        <p>Use the create panel to add something and start moving it forward.</p>
      </section>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onUpdate={onUpdate}
          onAdvance={onAdvance}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
