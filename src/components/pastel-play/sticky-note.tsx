"use client";

import React, { useState } from 'react';
import type { Note } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Bold, Italic, Underline, Tag } from "lucide-react";
import { AITagSuggester } from './ai-tag-suggester';

type StickyNoteProps = {
  note: Note;
  onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
  isSelected: boolean;
  onSelect: (noteId: string) => void;
  onNoteUpdate: (note: Note) => void;
};

export function StickyNote({ note, onMouseDown, isSelected, onSelect, onNoteUpdate }: StickyNoteProps) {
  const [content, setContent] = useState(note.content);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };
  
  const handleContentBlur = () => {
    if (content !== note.content) {
      onNoteUpdate({ ...note, content });
    }
  };

  const handleTagsUpdate = (newTags: string[]) => {
    onNoteUpdate({ ...note, tags: newTags });
  };
  
  const noteColorClasses = {
    pink: 'bg-note-pink',
    mint: 'bg-note-mint',
    butter: 'bg-note-butter',
    sky: 'bg-note-sky',
    lavender: 'bg-note-lavender',
    peach: 'bg-note-peach',
  };

  return (
    <div
      className={cn(
        'absolute p-4 rounded-lg shadow-lg flex flex-col cursor-grab active:cursor-grabbing transition-all duration-150 ease-out',
        noteColorClasses[note.color],
        { 'ring-2 ring-ring ring-offset-2 ring-offset-background': isSelected, 'hover:shadow-xl': !isSelected }
      )}
      style={{
        left: note.position.x,
        top: note.position.y,
        width: note.size.width,
        height: note.size.height,
        transform: `rotate(${note.rotation}deg)`,
        zIndex: note.zIndex,
      }}
      onMouseDown={onMouseDown}
      onClick={(e) => { e.stopPropagation(); onSelect(note.id); }}
    >
        <div className="flex items-center justify-between mb-2 pb-2 border-b border-foreground/10">
            <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={note.author.avatarUrl} alt={note.author.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{note.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-xs font-medium">{note.author.name}</span>
            </div>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-6 w-6"><Bold className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-6 w-6"><Italic className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-6 w-6"><Underline className="h-4 w-4" /></Button>
            </div>
        </div>

        <Textarea
            value={content}
            onChange={handleContentChange}
            onBlur={handleContentBlur}
            className="flex-1 bg-transparent border-none focus-visible:ring-0 p-0 resize-none text-base"
            placeholder="What's on your mind?"
        />
        
        <div className="mt-2 pt-2 border-t border-foreground/10">
          <div className="flex flex-wrap gap-1 mb-2 items-center">
              <Tag className="h-3 w-3 text-muted-foreground" />
              {note.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="font-normal">{tag}</Badge>
              ))}
          </div>
          <div className="flex items-center justify-between">
              <AITagSuggester note={note} onTagsUpdate={handleTagsUpdate} />
              <Button variant="ghost" size="sm" onClick={() => onSelect(note.id)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  {note.comments.length > 0 ? note.comments.length : 'Comment'}
              </Button>
          </div>
        </div>
    </div>
  );
}
