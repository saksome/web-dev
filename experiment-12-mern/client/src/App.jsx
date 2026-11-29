import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    });
    setTitle("");
    setContent("");
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "system-ui, sans-serif", padding: "0 1rem" }}>
      <h1>Experiment 12: Full-Stack MERN App</h1>
      <p>MongoDB Atlas • Express • React • Node.js</p>

      <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.75rem", marginBottom: "2rem" }}>
        <input
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "0.6rem", fontSize: "1rem" }}
        />
        <textarea
          placeholder="Note Content"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ padding: "0.6rem", fontSize: "1rem" }}
        />
        <button type="submit" style={{ padding: "0.6rem", cursor: "pointer", background: "#0f172a", color: "#fff", border: "none" }}>
          Save to MongoDB
        </button>
      </form>

      <div style={{ display: "grid", gap: "1rem" }}>
        {notes.map((n) => (
          <div key={n._id} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong>{n.title}</strong>
              <button onClick={() => handleDelete(n._id)} style={{ color: "#dc2626", background: "none", border: "none", cursor: "pointer" }}>
                Delete
              </button>
            </div>
            <p style={{ margin: "0.5rem 0 0" }}>{n.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
