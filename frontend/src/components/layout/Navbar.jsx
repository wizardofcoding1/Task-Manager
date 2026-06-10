function Navbar({ user, onLogout, isLoggingOut }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Task Flow</p>
        <h1 className="topbar-title">Personal Task Command Center</h1>
      </div>

      <div className="topbar-actions">
        <div className="user-chip">
          <span className="user-chip-name">{user?.username}</span>
          <span className="user-chip-email">{user?.email}</span>
        </div>

        <button
          type="button"
          className="button button-secondary"
          onClick={onLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
