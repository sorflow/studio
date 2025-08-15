import { StickyNote, ZoomIn, ZoomOut, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

type ToolbarProps = {
    onAddNote: () => void;
};

export function Toolbar({ onAddNote }: ToolbarProps) {
    return (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40">
            <div className="flex items-center gap-2 p-1.5 bg-background rounded-lg shadow-md border">
                <Button variant="ghost" size="icon">
                    <MousePointer2 className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={onAddNote}>
                    <StickyNote className="h-5 w-5" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="ghost" size="icon">
                    <ZoomIn className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                    <ZoomOut className="h-5 w-5" />
                </Button>
            </div>
        </div>
    );
}
