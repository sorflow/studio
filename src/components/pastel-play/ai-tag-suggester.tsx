"use client";

import { useState, useTransition } from 'react';
import type { Note } from '@/lib/types';
import { suggestNoteTags } from '@/app/actions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AITagSuggesterProps = {
  note: Note;
  onTagsUpdate: (tags: string[]) => void;
};

export function AITagSuggester({ note, onTagsUpdate }: AITagSuggesterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleFetchSuggestions = async () => {
    startTransition(async () => {
      if (!note.content || note.content.split(' ').length < 3) {
          toast({
              variant: "destructive",
              title: "Note too short",
              description: "Please write a bit more content before suggesting tags.",
          });
          return;
      }

      const result = await suggestNoteTags({ noteContent: note.content });
      setSuggestions(result.tags);
      setSelectedTags([]);
    });
  };

  const handleTagClick = (tag: string) => {
    setSelectedTags(prev => 
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAddTags = () => {
    const newTags = Array.from(new Set([...note.tags, ...selectedTags]));
    onTagsUpdate(newTags);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" onClick={handleFetchSuggestions}>
          <Sparkles className="mr-2 h-4 w-4" />
          AI Suggest
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Tag Suggestions</DialogTitle>
          <DialogDescription>
            Based on your note's content. Click tags to select them, then add to your note.
          </DialogDescription>
        </DialogHeader>
        <div className="min-h-[100px] flex items-center justify-center">
            {isPending ? (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p>Thinking...</p>
                </div>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {suggestions.map(tag => (
                        <Badge
                            key={tag}
                            variant={selectedTags.includes(tag) ? 'default' : 'secondary'}
                            onClick={() => handleTagClick(tag)}
                            className="cursor-pointer transition-all hover:scale-105 active:scale-95 text-base py-1 px-3"
                        >
                            {tag}
                        </Badge>
                    ))}
                    {suggestions.length === 0 && <p className="text-muted-foreground">No suggestions found.</p>}
                </div>
            )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleAddTags} disabled={selectedTags.length === 0}>
            Add {selectedTags.length > 0 ? selectedTags.length : ''} Tag(s)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
