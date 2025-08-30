import React from "react";

const Trash = ({ trash, setTrash, notes, setNotes }) => {
  const handleRestore = (index) => {
    setNotes([...notes, trash[index]]);
    setTrash(trash.filter((_, i) => i !== index));
  };

  const handlePermanentDelete = (index) => {
    setTrash(trash.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Trash</h2>
      <div className="grid gap-4 max-w-md">
        {trash.length === 0 ? <p className="text-gray-500">Trash is empty</p> :
          trash.map((note, index) => (
            <div key={index} className="bg-red-100 p-4 rounded shadow flex justify-between items-center">
              <p>{note.title}</p>
              <div className="flex gap-2">
                <button onClick={() => handleRestore(index)} className="text-green-600 hover:text-green-800">Restore</button>
                <button onClick={() => handlePermanentDelete(index)} className="text-red-600 hover:text-red-800">Delete Forever</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Trash;
