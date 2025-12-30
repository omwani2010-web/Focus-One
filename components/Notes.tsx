
import React, { useState } from 'react';
import { Note, NoteCategory } from '../types';

interface NotesProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}

const Notes: React.FC<NotesProps> = ({ notes, setNotes }) => {
  const [newNote, setNewNote] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<NoteCategory | 'All'>('All');

  const addNote = (category: NoteCategory) => {
    if (newNote.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        content: newNote.trim(),
        category,
        createdAt: Date.now()
      };
      setNotes([note, ...notes]);
      setNewNote('');
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const filteredNotes = notes.filter((n) => {
    const matchesCategory = activeCategory === 'All' || n.category === activeCategory;
    const matchesSearch = n.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Smart Notes</h1>
        <p className="text-slate-500">A peaceful place for your thoughts and links.</p>
      </header>

      <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
        <textarea
          placeholder="Paste a link or write an idea..."
          className="w-full min-h-[120px] bg-slate-50 p-4 rounded-2xl focus:ring-2 focus:ring-teal-100 border-none resize-none placeholder-slate-300 text-slate-700"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => addNote('Important')}
            className="flex-1 bg-red-50 text-red-600 py-3 rounded-xl hover:bg-red-100 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <span>🚩</span> Important
          </button>
          <button
            onClick={() => addNote('Later')}
            className="flex-1 bg-teal-50 text-teal-600 py-3 rounded-xl hover:bg-teal-100 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <span>⏳</span> Later
          </button>
          <button
            onClick={() => addNote('Not needed')}
            className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl hover:bg-slate-200 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <span>🗑️</span> Not needed
          </button>
        </div>
      </section>

      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-2">
          <div className="flex gap-4">
            {(['All', 'Important', 'Later', 'Not needed'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pb-2 px-2 text-sm font-medium transition-all relative ${
                  activeCategory === cat ? 'text-teal-600' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 rounded-full" />
                )}
              </button>
            ))}
          </div>
          
          <div className="relative flex-1 max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-teal-100 placeholder-slate-400 text-slate-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotes.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 italic">
            {searchQuery 
              ? "No notes match your search. Try different keywords." 
              : "No notes here yet. Let your mind breathe."}
          </div>
        ) : (
          filteredNotes.map(note => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-3 group animate-in zoom-in-95 duration-300"
            >
              <div className="flex justify-between items-start">
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md ${
                  note.category === 'Important' ? 'bg-red-50 text-red-600' :
                  note.category === 'Later' ? 'bg-teal-50 text-teal-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {note.category}
                </span>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all"
                >
                  ✕
                </button>
              </div>
              <p className="text-slate-700 whitespace-pre-wrap break-words">{note.content}</p>
              <span className="mt-auto text-[10px] text-slate-300">
                {new Date(note.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
