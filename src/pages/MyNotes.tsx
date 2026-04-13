import { useState } from 'react';

export const MyNotes = () => {
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Indian Polity - Key Points',
      content: 'The Constitution of India was adopted on 26th January 1950. It has 395 articles and 12 schedules.',
      course: 'UPSC Prelims - General Studies Paper I',
      date: '2024-01-15',
    },
    {
      id: '2',
      title: 'History - Important Dates',
      content: '1857 - First War of Independence\n1947 - Independence\n1950 - Republic Day',
      course: 'UPSC Prelims - General Studies Paper I',
      date: '2024-01-14',
    },
  ]);

  const [showAddNote, setShowAddNote] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', course: '' });

  const handleAddNote = () => {
    if (newNote.title && newNote.content) {
      setNotes([...notes, {
        id: Date.now().toString(),
        ...newNote,
        date: new Date().toISOString().split('T')[0],
      }]);
      setNewNote({ title: '', content: '', course: '' });
      setShowAddNote(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Notes</h1>
          <p className="text-gray-600">Keep track of important points and insights</p>
        </div>
        <button
          onClick={() => setShowAddNote(!showAddNote)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          + Add Note
        </button>
      </div>

      {showAddNote && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Note</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Note Title"
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <textarea
              placeholder="Note Content"
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              placeholder="Course (optional)"
              value={newNote.course}
              onChange={(e) => setNewNote({ ...newNote, course: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <div className="flex space-x-3">
              <button
                onClick={handleAddNote}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Save Note
              </button>
              <button
                onClick={() => {
                  setShowAddNote(false);
                  setNewNote({ title: '', content: '', course: '' });
                }}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div key={note.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 flex-1">{note.title}</h3>
                <button className="text-red-500 hover:text-red-700 ml-2">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-3 whitespace-pre-line">{note.content}</p>
              {note.course && (
                <p className="text-xs text-indigo-600 mb-2">{note.course}</p>
              )}
              <p className="text-xs text-gray-500">{new Date(note.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No notes yet</h3>
          <p className="text-gray-600">Create notes to remember important points from your courses</p>
        </div>
      )}
    </div>
  );
};



