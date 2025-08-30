import React from "react";

const Archive = ({ archive, setArchive, notes, setNotes }) => {
  const handleUnarchive = (index) => {
    setNotes([...notes, archive[index]]);
    setArchive(archive.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Archive</h2>
      <div className="grid gap-4 max-w-md">
        {archive.length === 0 ? <p className="text-gray-500">Archive is empty</p> :
          archive.map((note, index) => (
            <div key={index} className="bg-purple-100 p-4 rounded shadow flex justify-between items-center">
              <p>{note.title}</p>
              <button onClick={() => handleUnarchive(index)} className="text-purple-600 hover:text-purple-800">Unarchive</button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Archive;
