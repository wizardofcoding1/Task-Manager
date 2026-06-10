import { useState } from "react";
import Button from "../../components/ui/Button.jsx";

const nextStatusByCurrent = {
  Pending: "Active",
  Active: "Completed",
  Completed: null,
};

function TaskCard({ task, onUpdate, onAdvance, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({
    title: task.title,
    description: task.description || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const nextStatus = nextStatusByCurrent[task.status];

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      await onUpdate(task._id, draft);
      setIsEditing(false);
    } catch (saveError) {
      setError(saveError.message || "Unable to update task");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleAdvance() {
    if (!nextStatus) {
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      await onAdvance(task._id, nextStatus);
    } catch (advanceError) {
      setError(advanceError.message || "Unable to update status");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    setError("");
    setIsSaving(true);

    try {
      await onDelete(task._id);
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete task");
      setIsSaving(false);
    }
  }

  return (
    <article className={`task-card status-${task.status.toLowerCase()}`}>
      <div className="task-card-head">
        <div>
          <span className="status-pill">{task.status}</span>
          <h3>{task.title}</h3>
        </div>

        <button
          type="button"
          className="text-button"
          onClick={() => setIsEditing((current) => !current)}
          disabled={isSaving}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      {isEditing ? (
        <form className="task-edit-form" onSubmit={handleSave}>
          <label className="field">
            <span className="field-label">Title</span>
            <input
              className="field-input"
              name="title"
              value={draft.title}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span className="field-label">Description</span>
            <textarea
              className="field-textarea"
              name="description"
              rows="3"
              value={draft.description}
              onChange={handleChange}
            />
          </label>

          {error ? <p className="banner banner-error">{error}</p> : null}

          <div className="task-actions">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p className="task-description">
            {task.description || "No description added yet."}
          </p>

          <div className="task-meta">
            <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
            <span>Updated {new Date(task.updatedAt).toLocaleDateString()}</span>
          </div>

          {error ? <p className="banner banner-error">{error}</p> : null}

          <div className="task-actions">
            <Button
              variant="secondary"
              onClick={handleDelete}
              disabled={isSaving}
            >
              {isSaving ? "Working..." : "Delete"}
            </Button>

            {nextStatus ? (
              <Button onClick={handleAdvance} disabled={isSaving}>
                {isSaving ? "Updating..." : `Move to ${nextStatus}`}
              </Button>
            ) : (
              <Button disabled variant="ghost">
                Task Complete
              </Button>
            )}
          </div>
        </>
      )}
    </article>
  );
}

export default TaskCard;
