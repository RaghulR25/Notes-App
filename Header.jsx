// components/Header.jsx
import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

const Header = ({ onAddNote }) => {
  const [showModal, setShowModal] = useState(false);
  const [text, setText] = useState('');
  const charLimit = 100;

  const handleSave = () => {
    if (text.trim() === '') return;
    onAddNote(text);
    setText('');
    setShowModal(false);
  };

  return (
    <>
      <div className="flex items-center justify-center gap-6">
        <h1 className="text-4xl font-semibold">Notes</h1>
        <input
          className="w-96 border border-gray-800 bg-gray-200 p-3 rounded-3xl"
          placeholder="Search"
        />
        <button className="bg-blue-500 text-white px-5 py-3 rounded-3xl">
          <FaSearch />
        </button>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white px-5 py-3 rounded-3xl"
        >
          Add Note
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-5 rounded-xl shadow-xl w-[400px]">
            <textarea
              className="w-full h-40 p-3 rounded-xl border border-gray-300 resize-none"
              placeholder="Type your note..."
              maxLength={charLimit}
              value={text}
              onChange={(e) => setText(e.target.value)}
            ></textarea>

            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-500 text-sm">
                {charLimit - text.length} characters left
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-gray-300 px-4 py-2 rounded-md text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
