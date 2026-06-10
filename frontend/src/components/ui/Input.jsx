function Input({ label, id, error, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      <input id={id} className="field-input" {...props} />
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  );
}

export default Input;
