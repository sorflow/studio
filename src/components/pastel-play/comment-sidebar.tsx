"use client";

import type { Note, Comment as CommentType, User } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { CornerDownRight, ThumbsUp } from 'lucide-react';
import { Separator } from '../ui/separator';

type CommentSidebarProps = {
  note: Note | null;
  onClose: () => void;
  onNoteUpdate: (note: Note) => void;
};

function Comment({ comment }: { comment: CommentType }) {
    return (
        <div className="flex flex-col">
            <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} data-ai-hint="person portrait"/>
                    <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <div className="bg-secondary rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-sm">{comment.author.name}</span>
                            <span className="text-xs text-muted-foreground">{comment.createdAt}</span>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-1 px-3">
                        <Button variant="ghost" size="xs" className="text-muted-foreground text-xs"><ThumbsUp className="h-3 w-3 mr-1"/> Like</Button>
                        <Button variant="ghost" size="xs" className="text-muted-foreground text-xs"><CornerDownRight className="h-3 w-3 mr-1"/> Reply</Button>
                    </div>
                </div>
            </div>

            {comment.replies && comment.replies.length > 0 && (
                <div className="pl-8 mt-4 space-y-4">
                    {comment.replies.map(reply => <Comment key={reply.id} comment={reply} />)}
                </div>
            )}
        </div>
    );
}

export function CommentSidebar({ note, onClose, onNoteUpdate }: CommentSidebarProps) {
  return (
    <Sheet open={!!note} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-[400px] sm:w-[540px] flex flex-col p-0">
        {note && (
          <>
            <SheetHeader className="p-6 pb-2">
              <SheetTitle>Thread</SheetTitle>
              <SheetDescription>Comments on a note by @{note.author.name}</SheetDescription>
            </SheetHeader>
            <div className='p-6 pt-2 pb-4'>
                <div className="bg-secondary rounded-lg p-4">
                    <p className="text-sm text-foreground">{note.content}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                        {note.tags.map(tag => (
                            <Badge key={tag} variant="outline">{tag}</Badge>
                        ))}
                    </div>
                </div>
            </div>
            <Separator />
            <ScrollArea className="flex-1">
                <div className="p-6 space-y-6">
                    {note.comments.map(comment => (
                        <Comment key={comment.id} comment={comment} />
                    ))}
                </div>
            </ScrollArea>
            <div className="p-4 bg-background border-t">
                <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="https://placehold.co/32x32.png" alt="You" data-ai-hint="abstract geometric"/>
                        <AvatarFallback>Y</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <Textarea placeholder="Add a comment..." className="mb-2" />
                        <Button size="sm">Send</Button>
                    </div>
                </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
