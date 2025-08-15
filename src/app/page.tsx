"use client";

import { useState, useCallback } from 'react';
import type { Note } from '@/lib/types';
import { initialNotes } from '@/lib/mock-data';
import { Header } from '@/components/pastel-play/header';
import { Canvas } from '@/components/pastel-play/canvas';
import { Toolbar } from '@/components/pastel-play/toolbar';
import { CommentSidebar } from '@/components/pastel-play/comment-sidebar';
import { Minimap } from '@/components/pastel-play/minimap';

const NOTE_COLORS: Note['color'][] = ['pink', 'mint', 'butter', 'sky', 'lavender', 'peach'];

export default function PastelPlayboardPage() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  const handleNoteSelect = useCallback((noteId: string | null) => {
    setSelectedNoteId(noteId);
  }, []);

  const handleAddNote = useCallback(() => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      author: { id: 'user-1', name: 'You', avatarUrl: 'https://placehold.co/32x32.png' },
      content: 'New Note...',
      position: { x: 200, y: 200 },
      size: { width: 250, height: 250 },
      rotation: Math.random() * 4 - 2, // -2 to 2 degrees
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      tags: [],
      comments: [],
      zIndex: Math.max(...notes.map(n => n.zIndex), 0) + 1,
    };
    setNotes(prevNotes => [...prevNotes, newNote]);
    setSelectedNoteId(newNote.id);
  }, [notes]);

  const handleNoteUpdate = useCallback((updatedNote: Note) => {
    setNotes(prevNotes => 
      prevNotes.map(note => note.id === updatedNote.id ? updatedNote : note)
    );
  }, []);

  const selectedNote = notes.find(note => note.id === selectedNoteId) || null;

  return (
    <div className="flex flex-col h-screen w-screen bg-background font-body overflow-hidden selection:bg-primary selection:text-primary-foreground">
      <Header />
      <main className="flex-1 relative">
        <Canvas 
          notes={notes} 
          setNotes={setNotes} 
          onNoteSelect={handleNoteSelect} 
          selectedNoteId={selectedNoteId}
        />
        <Toolbar onAddNote={handleAddNote} />
        <Minimap notes={notes} />
      </main>
      <CommentSidebar 
        note={selectedNote} 
        onClose={() => handleNoteSelect(null)} 
        onNoteUpdate={handleNoteUpdate}
      />
    </div>
  );
}
