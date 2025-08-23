import React, { useState } from 'react';

const Notepad = () => {
  const [text, setText] = useState('');
  const [input, setInput] = useState('');

  const addLine = () => {
    if (input.trim()) {
      setText(prev => (prev ? prev + '\n' : '') + input);
      setInput('');
    }
  };

  const deleteLine = () => {
    setText(prev => {
      const lines = prev.split('\n');
      lines.pop();
      return lines.join('\n');
    });
  };

  const saveNotepad = () => {
    localStorage.setItem('notepad', text);
    alert('Notepad saved!');
  };

  return (
    <div className="p-4">
      <textarea
        className="form-control w-full h-48 mb-4 p-2 border rounded"
        readOnly
        value={text}
        placeholder="Your notepad is empty"
      />
      <textarea
        className="form-control w-full h-24 mb-4 p-2 border rounded"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a new line here"
      />
      <div className="space-x-2">
        <button
          type="button"
          className="btn btn-primary bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          onClick={addLine}
        >
          Add line
        </button>
        <button
          type="button"
          className="btn btn-danger bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          onClick={deleteLine}
        >
          Delete line
        </button>
        <button
          type="button"
          className="btn btn-success bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          onClick={saveNotepad}
        >
          Save notepad
        </button>
      </div>
    </div>
  );
};

export default Notepad;

