import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroProps {
  onSearch?: (gameName: string, tagLine: string) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [gameName, setGameName] = useState("");
  const [tagLine, setTagLine] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (gameName.trim() && tagLine.trim()) {
      setIsSearching(true);
      console.log('Searching for player:', gameName, tagLine);
      
      if (onSearch) {
        onSearch(gameName.trim(), tagLine.trim());
      }
      
      sessionStorage.setItem('selectedPlayer', JSON.stringify({
        gameName: gameName.trim(),
        tagLine: tagLine.trim(),
        timestamp: Date.now()
      }));
      
      setTimeout(() => {
        setIsSearching(false);
      }, 1500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(12, 15, 23, 0.95), rgba(12, 15, 23, 0.8), rgba(12, 15, 23, 1)), url("https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            RIFT REWIND
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Your 2024 League Journey Analyzed by AI
          </p>
        </div>

        <div className="backdrop-blur-md bg-card/50 rounded-xl p-8 border border-card-border shadow-2xl max-w-2xl mx-auto">
          <h2 className="text-lg font-semibold mb-6 text-foreground">
            Search for a Summoner
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Game Name"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="h-12 text-base bg-background/80"
                data-testid="input-game-name"
              />
            </div>
            <div className="sm:w-32">
              <Input
                type="text"
                placeholder="Tag"
                value={tagLine}
                onChange={(e) => setTagLine(e.target.value)}
                onKeyPress={handleKeyPress}
                className="h-12 text-base bg-background/80"
                data-testid="input-tag-line"
              />
            </div>
            <Button 
              size="lg"
              onClick={handleSearch}
              disabled={isSearching || !gameName.trim() || !tagLine.trim()}
              className="h-12 px-8 font-semibold"
              data-testid="button-search"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-5 w-5" />
                  Search
                </>
              )}
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-4">
            Example: <span className="font-mono text-foreground">Hide on bush</span> • <span className="font-mono text-foreground">NA1</span>
          </p>
        </div>

        <p className="text-sm text-muted-foreground mt-8">
          Powered by AWS & Riot Games API
        </p>
        
        <p className="text-xs text-muted-foreground/60 mt-4 max-w-2xl mx-auto">
          Rift Rewind is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
        </p>
      </div>
    </div>
  );
}
