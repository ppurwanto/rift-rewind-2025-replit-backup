import { useState } from "react";
import Hero from "@/components/Hero";
import LeaderboardTable, { type LeaderboardPlayer } from "@/components/LeaderboardTable";
import PlayerMetricsModal from "@/components/PlayerMetricsModal";

export default function Home() {
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardPlayer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mockPlayers: LeaderboardPlayer[] = [
    { id: 1, puuid: 'p1', gameName: 'Faker', tagLine: 'KR1', powerLevel: 9847, tier: 'CHALLENGER' },
    { id: 2, puuid: 'p2', gameName: 'Dopa', tagLine: 'KR1', powerLevel: 9654, tier: 'CHALLENGER' },
    { id: 3, puuid: 'p3', gameName: 'TheShy', tagLine: 'KR1', powerLevel: 9423, tier: 'CHALLENGER' },
    { id: 4, puuid: 'p4', gameName: 'Rookie', tagLine: 'KR1', powerLevel: 8967, tier: 'CHALLENGER' },
    { id: 5, puuid: 'p5', gameName: 'Chovy', tagLine: 'KR1', powerLevel: 8745, tier: 'CHALLENGER' },
    { id: 6, puuid: 'p6', gameName: 'Canyon', tagLine: 'KR1', powerLevel: 8532, tier: 'CHALLENGER' },
    { id: 7, puuid: 'p7', gameName: 'ShowMaker', tagLine: 'KR1', powerLevel: 8321, tier: 'CHALLENGER' },
    { id: 8, puuid: 'p8', gameName: 'Keria', tagLine: 'KR1', powerLevel: 7845, tier: 'MASTER' },
    { id: 9, puuid: 'p9', gameName: 'Gumayusi', tagLine: 'KR1', powerLevel: 7623, tier: 'MASTER' },
    { id: 10, puuid: 'p10', gameName: 'Zeus', tagLine: 'KR1', powerLevel: 7421, tier: 'MASTER' },
    { id: 11, puuid: 'p11', gameName: 'Oner', tagLine: 'KR1', powerLevel: 7189, tier: 'MASTER' },
    { id: 12, puuid: 'p12', gameName: 'Viper', tagLine: 'KR1', powerLevel: 6954, tier: 'MASTER' },
    { id: 13, puuid: 'p13', gameName: 'Meiko', tagLine: 'CN1', powerLevel: 6723, tier: 'MASTER' },
    { id: 14, puuid: 'p14', gameName: 'Knight', tagLine: 'CN1', powerLevel: 6512, tier: 'MASTER' },
    { id: 15, puuid: 'p15', gameName: 'JackeyLove', tagLine: 'CN1', powerLevel: 6287, tier: 'DIAMOND' },
  ];

  const handlePlayerClick = (player: LeaderboardPlayer) => {
    setSelectedPlayer(player);
    setIsModalOpen(true);
  };

  const handleSearch = (gameName: string, tagLine: string) => {
    console.log('Searching for:', gameName, tagLine);
  };

  const getMockPowerLevel = (powerLevel: number) => {
    const ratio = powerLevel / 10000;
    return {
      combat: Math.floor(3000 * ratio * (0.9 + Math.random() * 0.2)),
      objectives: Math.floor(2500 * ratio * (0.9 + Math.random() * 0.2)),
      vision: Math.floor(1500 * ratio * (0.9 + Math.random() * 0.2)),
      economy: Math.floor(1500 * ratio * (0.9 + Math.random() * 0.2)),
      clutch: Math.floor(1500 * ratio * (0.9 + Math.random() * 0.2)),
    };
  };

  const mockMatches = [
    { matchId: 'm1', championName: 'Azir', kills: 12, deaths: 2, assists: 8, win: true, gameDuration: 1845 },
    { matchId: 'm2', championName: 'LeBlanc', kills: 8, deaths: 4, assists: 15, win: true, gameDuration: 2100 },
    { matchId: 'm3', championName: 'Orianna', kills: 5, deaths: 3, assists: 12, win: false, gameDuration: 1980 },
    { matchId: 'm4', championName: 'Sylas', kills: 10, deaths: 1, assists: 9, win: true, gameDuration: 1750 },
    { matchId: 'm5', championName: 'Zed', kills: 7, deaths: 5, assists: 6, win: false, gameDuration: 2250 },
  ];

  const mockStats = {
    avgKDA: 3.62,
    avgCS: 7.2,
    winRate: 68,
    totalMatches: 156,
    avgVisionScore: 62.3,
    avgDamage: 23450
  };

  return (
    <div className="min-h-screen">
      <Hero onSearch={handleSearch} />
      
      <section className="py-16 px-6">
        <LeaderboardTable 
          players={mockPlayers} 
          onPlayerClick={handlePlayerClick}
        />
      </section>

      {selectedPlayer && (
        <PlayerMetricsModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          player={selectedPlayer}
          powerLevelBreakdown={getMockPowerLevel(selectedPlayer.powerLevel)}
          recentMatches={mockMatches}
          detailedStats={mockStats}
        />
      )}
    </div>
  );
}
