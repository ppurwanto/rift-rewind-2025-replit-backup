import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TierBadge from "./TierBadge";
import { ChevronRight, Trophy, Medal } from "lucide-react";

export interface LeaderboardPlayer {
  id: number;
  puuid: string;
  gameName: string;
  tagLine: string;
  powerLevel: number;
  tier?: string | null;
}

interface LeaderboardTableProps {
  players: LeaderboardPlayer[];
  onPlayerClick?: (player: LeaderboardPlayer) => void;
}

export default function LeaderboardTable({ players, onPlayerClick }: LeaderboardTableProps) {
  const [selectedPlayerId, setSelectedPlayerId] = useState<number | null>(null);

  const handlePlayerClick = (player: LeaderboardPlayer) => {
    setSelectedPlayerId(player.id);
    console.log('Player clicked:', player);
    if (onPlayerClick) {
      onPlayerClick(player);
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-accent" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-slate-300" />;
    if (rank === 3) return <Medal className="h-6 w-6 text-orange-600" />;
    return null;
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2">
          TOP SUMMONERS
        </h2>
        <p className="text-muted-foreground">
          Global power level rankings
        </p>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 sticky top-0 z-10">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-sm">Rank</th>
                <th className="text-left py-4 px-6 font-semibold text-sm">Summoner</th>
                <th className="text-left py-4 px-6 font-semibold text-sm hidden md:table-cell">Tier</th>
                <th className="text-right py-4 px-6 font-semibold text-sm">Power Level</th>
                <th className="text-right py-4 px-6 font-semibold text-sm w-24"></th>
              </tr>
            </thead>
            <tbody>
              {players.map((player, index) => {
                const rank = index + 1;
                const isTopThree = rank <= 3;
                const isSelected = selectedPlayerId === player.id;
                
                return (
                  <tr 
                    key={player.id}
                    className={`
                      border-t border-border transition-all
                      hover-elevate active-elevate-2 cursor-pointer
                      ${isTopThree ? 'bg-accent/5' : ''}
                      ${isSelected ? 'bg-primary/10' : ''}
                    `}
                    onClick={() => handlePlayerClick(player)}
                    data-testid={`row-player-${player.id}`}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {getRankIcon(rank) || (
                          <span className={`font-mono font-bold ${isTopThree ? 'text-lg' : 'text-base'}`}>
                            #{rank}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-semibold">{player.gameName}</span>
                        <span className="text-sm text-muted-foreground font-mono">#{player.tagLine}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <TierBadge tier={player.tier} powerLevel={player.powerLevel} size="sm" />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-mono font-bold text-lg text-primary">
                        {player.powerLevel.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-view-${player.id}`}
                      >
                        View
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
