import React, { useState } from "react";

const Card = ({ note, index, onDelete, onEdit, onPin, onArchive }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newNote, setNewNote] = useState(note);

  const saveEdit = () => {
    onEdit(index, newNote);
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col gap-2">
      {isEditing ? (
        <>
          <input
            value={newNote.title}
            onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            className="border p-1 rounded"
          />
          <textarea
            value={newNote.content}
            onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
            className="border p-1 rounded"
          />
          <button onClick={saveEdit} className="bg-green-500 text-white px-2 py-1 rounded">
            Save
          </button>
        </>
      ) : (
        <>
          <div className="flex justify-between">
            <h3 className="font-bold">{note.title}</h3>
            {note.pinned && <span className="text-yellow-500">📌</span>}
          </div>
          <p>{note.content}</p>
          {note.tags?.length > 0 && (
            <div className="flex gap-2 mt-1">
              {note.tags.map((tag, i) => (
                <span key={i} className="text-xs bg-gray-200 px-2 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </>
      )}

      <div className="flex justify-end gap-2 mt-2">
        {!isEditing && (
          <>
            <button onClick={() => setIsEditing(true)} className="text-blue-500 hover:text-blue-700">Edit</button>
            <button onClick={() => onPin(index)} className="text-yellow-500 hover:text-yellow-700">Pin</button>
            <button onClick={() => onArchive(index)} className="text-purple-500 hover:text-purple-700">Archive</button>
            <button onClick={onDelete} className="text-red-500 hover:text-red-700">Delete</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Card;
