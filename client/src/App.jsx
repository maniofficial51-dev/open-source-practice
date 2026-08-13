import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadNotes() {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/notes`);
      if (!response.ok) throw new Error("Unable to load notes");
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage("Title and content are required.");
      return;
    }

    const payload = {
      title: title.trim(),
      content: content.trim()
    };

    try {
      const url = editingId
        ? `${API_URL}/notes/${editingId}`
        : `${API_URL}/notes`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Request failed");
      }

      setMessage(editingId ? "Note updated." : "Note created.");
      resetForm();
      await loadNotes();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function startEdit(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteNote(id) {
    if (!window.confirm("Delete this note?")) return;

    try {
      const response = await fetch(`${API_URL}/notes/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Unable to delete note");

      setMessage("Note deleted.");
      await loadNotes();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">OPEN SOURCE PRACTICE</p>
        <h1>Build. Learn. Contribute.</h1>
        <p className="subtitle">
          A simple full-stack project for practicing React, Node.js, Express,
          REST APIs, Git, and GitHub workflows.
        </p>
      </header>

      <section className="card">
        <h2>{editingId ? "Edit Note" : "Create Note"}</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter note title"
              maxLength={100}
            />
          </label>

          <label>
            Content
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write something you learned..."
              rows={5}
              maxLength={1000}
            />
          </label>

          <div className="actions">
            <button type="submit">
              {editingId ? "Update Note" : "Add Note"}
            </button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="message">{message}</p>}
      </section>

      <section>
        <div className="section-heading">
          <h2>Notes</h2>
          <span>{notes.length} total</span>
        </div>

        {loading ? (
          <p className="empty">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="empty">No notes yet. Create your first note.</p>
        ) : (
          <div className="grid">
            {notes.map((note) => (
              <article className="note" key={note.id}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <small>
                  {new Date(note.createdAt).toLocaleString()}
                </small>
                <div className="note-actions">
                  <button className="secondary" onClick={() => startEdit(note)}>
                    Edit
                  </button>
                  <button className="danger" onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
