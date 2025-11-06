import { Link, useLocation } from "wouter";
import { Search, ChevronLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Navigation({ showBackButton = false }: { showBackButton?: boolean }) {
  const [location] = useLocation();
  
  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Leaderboard", path: "/leaderboard" },
    { name: "Mini-Game", path: "/mini-game" },
    { name: "LoL Wrapped", path: "/lol-wrapped" },
  ];

  return (
    <nav className="w-full bg-background/50 backdrop-blur-sm border-b border-border/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-6">
          {showBackButton && (
            <Link href="/home">
              <Button variant="ghost" size="icon" className="mr-2" data-testid="button-back">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
          )}
          
          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search"
              className="pl-11 bg-card/50 border-border/50"
              data-testid="input-search"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="button-language">
              English
            </button>
            <Button variant="ghost" className="text-sm" data-testid="button-sign-in">
              Sign In
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-8 mt-4">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <button
                className={`text-sm font-semibold transition-colors relative pb-2 ${
                  location === item.path
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.name}
                {location === item.path && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
