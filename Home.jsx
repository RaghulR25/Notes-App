import React, { useState } from "react";
import Card from "./Card";

const Home = ({ notes, setNotes, trash, setTrash, archive, setArchive }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");

  // Add note
  const handleAdd = () => {
    if (!title.trim() || !content.trim()) return;
    setNotes([...notes, { title, content, tags: tag ? [tag] : [], pinned: false }]);
    setTitle(""); setContent(""); setTag("");
  };

  // Delete → move to trash
  const handleDelete = (index) => {
    setTrash([...trash, notes[index]]);
    setNotes(notes.filter((_, i) => i !== index));
  };

  // Edit
  const handleEdit = (index, editedNote) => {
    setNotes(notes.map((n, i) => (i === index ? editedNote : n)));
  };

  // Pin toggle
  const handlePin = (index) => {
    setNotes(notes.map((n, i) => i === index ? { ...n, pinned: !n.pinned } : n));
  };

  // Archive
  const handleArchive = (index) => {
    setArchive([...archive, notes[index]]);
    setNotes(notes.filter((_, i) => i !== index));
  };

  // Filtered notes by search
  const filteredNotes = notes
    .filter((n) => n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)); // pinned on top

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Notes</h2>

      {/* Create note */}
      <div className="mb-6 flex flex-col gap-2 max-w-md">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="border p-2 rounded" />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Description" className="border p-2 rounded" />
        <input value={tag} onChange={(e) => setTag(e.target.value)} placeholder="Tag (optional)" className="border p-2 rounded" />
        <button onClick={handleAdd} className="bg-green-500 text-white px-4 py-2 rounded">Add Note</button>
      </div>

      {/* Search */}
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes..." className="border p-2 rounded w-full max-w-md mb-4" />

      {/* Notes list */}
      <div className="grid gap-4 max-w-md">
        {filteredNotes.length === 0 ? <p className="text-gray-500">No notes yet</p> :
          filteredNotes.map((note, index) => (
            <Card key={index} note={note} index={index} onDelete={() => handleDelete(index)} onEdit={handleEdit} onPin={handlePin} onArchive={handleArchive} />
          ))}
      </div>
    </div>
  );
};

export default Home;
