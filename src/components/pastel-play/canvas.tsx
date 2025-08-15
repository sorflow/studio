"use client";

import React, { useState, useRef, useCallback } from 'react';
import type { Note } from '@/lib/types';
import { StickyNote } from './sticky-note';

type CanvasProps = {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  onNoteSelect: (noteId: string | null) => void;
  selectedNoteId: string | null;
};

export function Canvas({ notes, setNotes, onNoteSelect, selectedNoteId }: CanvasProps) {
  const [draggingNoteId, setDraggingNoteId] = useState<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleNoteMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>, note: Note) => {
    e.stopPropagation();
    setDraggingNoteId(note.id);
    onNoteSelect(note.id);

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (canvasRect) {
        dragOffset.current = {
            x: e.clientX - note.position.x - canvasRect.left,
            y: e.clientY - note.position.y - canvasRect.top,
        };
    }

    // Bring note to front
    setNotes(prevNotes => {
        const maxZIndex = Math.max(...prevNotes.map(n => n.zIndex), 0);
        return prevNotes.map(n => n.id === note.id ? { ...n, zIndex: maxZIndex + 1 } : n);
    });
  }, [onNoteSelect, setNotes]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingNoteId) return;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    const newX = e.clientX - dragOffset.current.x - canvasRect.left;
    const newY = e.clientY - dragOffset.current.y - canvasRect.top;

    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === draggingNoteId
          ? { ...note, position: { x: newX, y: newY } }
          : note
      )
    );
  }, [draggingNoteId, setNotes]);

  const handleMouseUp = useCallback(() => {
    setDraggingNoteId(null);
  }, []);

  const handleCanvasClick = () => {
    onNoteSelect(null);
  };

  return (
    <div
      ref={canvasRef}
      className="w-full h-full relative cursor-grab active:cursor-grabbing"
      style={{
        backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleCanvasClick}
    >
      {notes.map(note => (
        <StickyNote
          key={note.id}
          note={note}
          onMouseDown={(e) => handleNoteMouseDown(e, note)}
          isSelected={note.id === selectedNoteId}
          onSelect={() => onNoteSelect(note.id)}
          onNoteUpdate={(updatedNote) => setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n))}
        />
      ))}
    </div>
  );
}
