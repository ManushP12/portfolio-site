import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <a className="flex items-center space-x-2" href="/">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/headshot.jpeg" alt="Manush Patel" />
              <AvatarFallback>MP</AvatarFallback>
            </Avatar>
            <span className="font-bold">Manush Patel</span>
          </a>
          <nav className="hidden md:flex items-center space-x-1">
            <Button asChild variant="link" className="text-foreground">
              <a href="#about">About Me</a>
            </Button>
            <Button asChild variant="link" className="text-foreground">
              <a href="#experience">Experience</a>
            </Button>
            <Button asChild variant="link" className="text-foreground">
              <a href="#projects">Projects</a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
