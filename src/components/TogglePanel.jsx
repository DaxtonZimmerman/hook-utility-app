import useToggle from "../hooks/useToggle.js";

export default function TogglePanel() {
  const [isOpen, toggle] = useToggle();

  return (
    <section className="card help" aria-labelledby="help-heading">
      <div className="heading">
        <h2 id="help-heading">How it works</h2>
        <button
          className="secondary"
          type="button"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-controls="help-panel"
        >
          {isOpen ? "Hide help" : "Show help"}
        </button>
      </div>
      <div id="help-panel" hidden={!isOpen}>
        <p>
          Add an action when you finish something. Undo one if you added it by
          accident, or reset the count to start over.
        </p>
        <p>
          The note stays here when you refresh. The counter and help panel start
          fresh.
        </p>
      </div>
    </section>
  );
}
