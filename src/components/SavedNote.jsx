import useLocalStorage from "../hooks/useLocalStorage.js";

export default function SavedNote() {
  const [note, setNote, error] = useLocalStorage("day8-mini-note", "");

  return (
    <section className="card" aria-labelledby="note-heading">
      <h2 id="note-heading">My note</h2>
      <label htmlFor="note">What do I need to remember?</label>
      <textarea
        id="note"
        rows="6"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Work on TriasWear, practice guitar, finish class projects..."
        aria-describedby="save-status"
      />
      <p id="save-status" className="save-status" role="status">
        {error || "Saved automatically in this browser."}
      </p>
      <button
        className="secondary"
        type="button"
        onClick={() => setNote("")}
        disabled={!note}
      >
        Clear note
      </button>
    </section>
  );
}
