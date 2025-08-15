import { Users, Share2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const activeUsers = [
    { name: 'Alex', src: 'https://placehold.co/32x32.png', 'data-ai-hint': 'woman portrait' },
    { name: 'Sam', src: 'https://placehold.co/32x32.png', 'data-ai-hint': 'man portrait' },
    { name: 'Jamie', src: 'https://placehold.co/32x32.png', 'data-ai-hint': 'person portrait' },
    { name: 'You', src: 'https://placehold.co/32x32.png', 'data-ai-hint': 'abstract geometric' },
];

export function Header() {
    return (
        <header className="flex items-center justify-between p-2 border-b bg-background/80 backdrop-blur-sm z-40">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-foreground">
                    <div className="p-2 bg-primary rounded-lg">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-foreground">
                            <path d="M7 2H17C17.5304 2 18.0391 2.21071 18.4142 2.58579C18.7893 2.96086 19 3.46957 19 4V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V4C5 3.46957 5.21071 2.96086 5.58579 2.58579C5.96086 2.21071 6.46957 2 7 2ZM7 4V7H17V4H7Z" fill="currentColor"/>
                        </svg>
                    </div>
                    <h1 className="text-lg font-semibold tracking-tight">Pastel Playboard</h1>
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-2">
                    <span className="font-medium">Q3 Brainstorm</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Star className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                    <TooltipProvider>
                        {activeUsers.map((user, index) => (
                        <Tooltip key={index}>
                            <TooltipTrigger asChild>
                                <Avatar className="border-2 border-background cursor-pointer">
                                    <AvatarImage src={user.src} alt={user.name} data-ai-hint={user['data-ai-hint']} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{user.name}</p>
                            </TooltipContent>
                        </Tooltip>
                        ))}
                    </TooltipProvider>
                </div>
                <Button>
                    <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
            </div>
        </header>
    )
}
