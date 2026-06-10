import LoginForm from "../features/auth/LoginForm.jsx";

function LoginPage() {
  return (
    <main className="auth-shell">
      <section className="auth-hero">
        <p className="eyebrow">React + Vite</p>
        <h1>Stay on top of your tasks without losing your flow.</h1>
        <p>
          Sign in to manage your board, move tasks from pending to completed,
          and keep everything synced with your backend session.
        </p>
      </section>

      <section className="auth-card">
        <div className="auth-card-copy">
          <p className="eyebrow">Welcome back</p>
          <h2>Login to your workspace</h2>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}

export default LoginPage;
