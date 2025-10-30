import { useState } from 'react';
import PlayerMetricsModal from '../PlayerMetricsModal';
import { Button } from '@/components/ui/button';

export default function PlayerMetricsModalExample() {
  const [open, setOpen] = useState(true);

  const mockPlayer = {
    gameName: 'Faker',
    tagLine: 'KR1',
    powerLevel: 9847,
    tier: 'CHALLENGER'
  };

  const mockPowerLevel = {
    combat: 2850,
    objectives: 2200,
    vision: 1400,
    economy: 1350,
    clutch: 1450
  };

  const mockMatches = [
    { matchId: 'm1', championName: 'Azir', kills: 12, deaths: 2, assists: 8, win: true, gameDuration: 1845 },
    { matchId: 'm2', championName: 'LeBlanc', kills: 8, deaths: 4, assists: 15, win: true, gameDuration: 2100 },
    { matchId: 'm3', championName: 'Orianna', kills: 5, deaths: 3, assists: 12, win: false, gameDuration: 1980 },
    { matchId: 'm4', championName: 'Sylas', kills: 10, deaths: 1, assists: 9, win: true, gameDuration: 1750 },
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
    <div className="p-8 bg-background min-h-screen">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <PlayerMetricsModal
        open={open}
        onOpenChange={setOpen}
        player={mockPlayer}
        powerLevelBreakdown={mockPowerLevel}
        recentMatches={mockMatches}
        detailedStats={mockStats}
      />
    </div>
  );
}
