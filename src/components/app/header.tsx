import { AudioLines } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div className="flex items-center gap-3">
          <AudioLines className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">Sound Embrace</h1>
        </div>
      </div>
    </header>
  );
}
