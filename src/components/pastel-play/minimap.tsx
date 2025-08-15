import type { Note } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Map } from 'lucide-react';

type MinimapProps = {
  notes: Note[];
};

const MAP_SCALE = 0.05;
const CANVAS_WIDTH = 3000;
const CANVAS_HEIGHT = 2000;

export function Minimap({ notes }: MinimapProps) {
  return (
    <div className="absolute bottom-4 right-4 z-40 bg-background/80 backdrop-blur-sm p-2 rounded-lg shadow-md border overflow-hidden">
      <div className="flex items-center gap-2 mb-2 text-sm font-medium">
        <Map className="h-4 w-4" />
        <span>Minimap</span>
      </div>
      <div 
        className="relative bg-background border rounded-md"
        style={{ 
          width: CANVAS_WIDTH * MAP_SCALE, 
          height: CANVAS_HEIGHT * MAP_SCALE 
        }}
      >
        {notes.map(note => (
          <div
            key={note.id}
            className={cn('absolute opacity-80', {
              'bg-note-pink': note.color === 'pink',
              'bg-note-mint': note.color === 'mint',
              'bg-note-butter': note.color === 'butter',
              'bg-note-sky': note.color === 'sky',
              'bg-note-lavender': note.color === 'lavender',
              'bg-note-peach': note.color === 'peach',
            })}
            style={{
              left: note.position.x * MAP_SCALE,
              top: note.position.y * MAP_SCALE,
              width: note.size.width * MAP_SCALE,
              height: note.size.height * MAP_SCALE,
              transform: `rotate(${note.rotation}deg)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
