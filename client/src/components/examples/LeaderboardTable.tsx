import LeaderboardTable from '../LeaderboardTable';

export default function LeaderboardTableExample() {
  const mockPlayers = [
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
  ];

  return (
    <div className="p-8 bg-background min-h-screen">
      <LeaderboardTable 
        players={mockPlayers} 
        onPlayerClick={(player) => console.log('Clicked:', player)}
      />
    </div>
  );
}
