import RegisterForm from "../features/auth/RegisterForm.jsx";

function RegisterPage() {
  return (
    <main className="auth-shell">
      <section className="auth-hero">
        <p className="eyebrow">Task Board</p>
        <h1>Turn your backend into a full working product.</h1>
        <p>
          Create your account, start a task board, and move work through a clear
          pending-to-completed flow.
        </p>
      </section>

      <section className="auth-card">
        <div className="auth-card-copy">
          <p className="eyebrow">Get started</p>
          <h2>Create your account</h2>
        </div>
        <RegisterForm />
      </section>
    </main>
  );
}

export default RegisterPage;
