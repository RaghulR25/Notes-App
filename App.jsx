import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Trash from "./components/Trash";
import Archive from "./components/Archive";
import { saveToStorage, loadFromStorage } from "./utils/storage";

function App() {
  // Load notes from localStorage on first render
  const [notes, setNotes] = useState(() => loadFromStorage("notes", []));
  const [trash, setTrash] = useState(() => loadFromStorage("trash", []));
  const [archive, setArchive] = useState(() => loadFromStorage("archive", []));

  // Save notes, trash, archive to localStorage whenever they change
  useEffect(() => saveToStorage("notes", notes), [notes]);
  useEffect(() => saveToStorage("trash", trash), [trash]);
  useEffect(() => saveToStorage("archive", archive), [archive]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">Notes Manager</h1>
        <div className="flex gap-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/archive" className="hover:underline">Archive</Link>
          <Link to="/trash" className="hover:underline">Trash</Link>
        </div>
      </nav>

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home notes={notes} setNotes={setNotes} trash={trash} setTrash={setTrash} archive={archive} setArchive={setArchive} />} />
        <Route path="/trash" element={<Trash trash={trash} setTrash={setTrash} notes={notes} setNotes={setNotes} />} />
        <Route path="/archive" element={<Archive archive={archive} setArchive={setArchive} notes={notes} setNotes={setNotes} />} />
      </Routes>
    </div>
  );
}

export default App;
