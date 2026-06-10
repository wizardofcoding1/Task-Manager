import { useState } from "react";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";

function TaskForm({ onCreate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onCreate(form);
      setForm({
        title: "",
        description: "",
      });
    } catch (submitError) {
      setError(submitError.message || "Could not create task");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="panel create-form" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">Create</p>
          <h2>Build your next task</h2>
        </div>
      </div>

      <Input
        id="task-title"
        name="title"
        type="text"
        label="Title"
        placeholder="Ship frontend dashboard"
        value={form.title}
        onChange={handleChange}
        required
      />

      <label className="field" htmlFor="task-description">
        <span className="field-label">Description</span>
        <textarea
          id="task-description"
          name="description"
          className="field-textarea"
          placeholder="Add context, details, or a quick plan..."
          rows="4"
          value={form.description}
          onChange={handleChange}
        />
      </label>

      {error ? <p className="banner banner-error">{error}</p> : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create Task"}
      </Button>
    </form>
  );
}

export default TaskForm;
