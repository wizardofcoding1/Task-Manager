function Loader({ label = "Loading...", fullscreen = false }) {
  return (
    <div className={fullscreen ? "loader-screen" : "loader-inline"}>
      <div className="loader-orbit" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export default Loader;
