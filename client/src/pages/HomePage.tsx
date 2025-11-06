import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Poro from "@/components/Poro";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import wrappedImage from "@assets/3.2-Leaderboard Contents_1762428539286.png";

export default function HomePage() {
  const leaderboardPreview = [
    { player: "PLAYER A", rank: "ABC", xyz1: "ABC", xyz2: "ABC" },
    { player: "PLAYER B", rank: "ABC", xyz1: "ABC", xyz2: "ABC" },
    { player: "PLAYER C", rank: "ABC", xyz1: "ABC", xyz2: "ABC" },
    { player: "YOU", rank: "", xyz1: "", xyz2: "" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="p-8 bg-card/50 border-primary/30 backdrop-blur-sm">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-accent mb-2">LEADERBOARD</h2>
              <p className="text-sm text-muted-foreground">Description</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4 text-sm font-semibold text-muted-foreground border-b border-border/30 pb-2">
                <span>PLAYER</span>
                <span>RANK</span>
                <span>XYZ</span>
                <span>XYZ</span>
              </div>

              {leaderboardPreview.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-4 gap-4 text-sm py-2 hover-elevate rounded-md px-2"
                  data-testid={`leaderboard-row-${idx}`}
                >
                  <span className="font-bold">{row.player}</span>
                  <span>{row.rank}</span>
                  <span>{row.xyz1}</span>
                  <span>{row.xyz2}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Link href="/leaderboard">
                <Button variant="ghost" className="text-foreground" data-testid="button-view-all">
                  View All
                </Button>
              </Link>
            </div>
          </Card>

          <div className="flex flex-col gap-8">
            <Card className="p-8 bg-card/50 border-primary/30 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-accent mb-6">LOL WRAPPED</h2>
                <div className="relative">
                  <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-gradient-to-r from-primary via-accent to-primary">
                    <img
                      src={wrappedImage}
                      alt="LoL Wrapped"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -right-8 top-1/2 -translate-y-1/2">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-b from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/50">
                      <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-b from-primary to-purple-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-8 bg-card/50 border-primary/30 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-accent mb-6">MINI GAME</h2>
          <div className="flex items-center justify-center">
            <Link href="/mini-game">
              <div className="relative group cursor-pointer" data-testid="mini-game-card">
                <div className="w-48 h-72 bg-gradient-to-b from-primary/20 to-purple-600/20 rounded-2xl border-4 border-primary/50 group-hover:border-primary transition-colors flex items-center justify-center overflow-hidden">
                  <div className="w-32 h-48 bg-gradient-to-b from-primary via-cyan-400 to-blue-500 rounded-lg opacity-80" />
                </div>
              </div>
            </Link>
          </div>
        </Card>
      </div>

      <Poro />
    </div>
  );
}
