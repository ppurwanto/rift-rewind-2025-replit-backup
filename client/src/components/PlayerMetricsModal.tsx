import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PowerLevelBreakdown from "./PowerLevelBreakdown";
import TierBadge from "./TierBadge";
import { 
  Sword, Target, Eye, Coins, Zap, 
  Trophy, Skull, TrendingUp, Clock,
  Shield, Users
} from "lucide-react";

interface PlayerMetricsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  player: {
    gameName: string;
    tagLine: string;
    powerLevel: number;
    tier?: string | null;
  };
  powerLevelBreakdown: {
    combat: number;
    objectives: number;
    vision: number;
    economy: number;
    clutch: number;
  };
  recentMatches?: Array<{
    matchId: string;
    championName: string;
    kills: number;
    deaths: number;
    assists: number;
    win: boolean;
    gameDuration: number;
  }>;
  detailedStats?: {
    avgKDA: number;
    avgCS: number;
    winRate: number;
    totalMatches: number;
    avgVisionScore: number;
    avgDamage: number;
  };
}

export default function PlayerMetricsModal({
  open,
  onOpenChange,
  player,
  powerLevelBreakdown,
  recentMatches = [],
  detailedStats
}: PlayerMetricsModalProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-player-metrics">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold mb-2">
                {player.gameName}
                <span className="text-muted-foreground font-mono ml-2">#{player.tagLine}</span>
              </DialogTitle>
              <div className="flex items-center gap-3 mt-2">
                <TierBadge tier={player.tier} powerLevel={player.powerLevel} size="md" />
                <span className="font-mono font-bold text-xl text-primary">
                  {player.powerLevel.toLocaleString()} Power
                </span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="combat" data-testid="tab-combat">Combat</TabsTrigger>
            <TabsTrigger value="vision" data-testid="tab-vision">Vision</TabsTrigger>
            <TabsTrigger value="economy" data-testid="tab-economy">Economy</TabsTrigger>
            <TabsTrigger value="clutch" data-testid="tab-clutch">Clutch</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <PowerLevelBreakdown {...powerLevelBreakdown} />

            {detailedStats && (
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Performance Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <StatCard icon={Trophy} label="Win Rate" value={`${detailedStats.winRate}%`} />
                  <StatCard icon={Skull} label="Avg KDA" value={detailedStats.avgKDA.toFixed(2)} />
                  <StatCard icon={TrendingUp} label="Avg CS" value={detailedStats.avgCS.toFixed(1)} />
                  <StatCard icon={Eye} label="Vision Score" value={detailedStats.avgVisionScore.toFixed(1)} />
                  <StatCard icon={Sword} label="Avg Damage" value={`${(detailedStats.avgDamage / 1000).toFixed(1)}k`} />
                  <StatCard icon={Clock} label="Matches" value={detailedStats.totalMatches.toString()} />
                </div>
              </Card>
            )}

            {recentMatches.length > 0 && (
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Recent Matches</h3>
                <div className="space-y-3">
                  {recentMatches.map((match) => (
                    <div 
                      key={match.matchId}
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        match.win ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'
                      }`}
                      data-testid={`match-${match.matchId}`}
                    >
                      <div className="flex items-center gap-4">
                        <Badge variant={match.win ? "default" : "destructive"}>
                          {match.win ? 'Victory' : 'Defeat'}
                        </Badge>
                        <span className="font-semibold">{match.championName}</span>
                        <span className="font-mono text-sm">
                          {match.kills}/{match.deaths}/{match.assists}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {Math.floor(match.gameDuration / 60)}m
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="combat" className="space-y-4">
            <MetricGrid
              title="Combat Metrics"
              icon={Sword}
              metrics={[
                { label: "Total Kills", value: "245" },
                { label: "Total Deaths", value: "187" },
                { label: "Total Assists", value: "432" },
                { label: "KDA Ratio", value: "3.62" },
                { label: "Damage/Min", value: "856" },
                { label: "Team Damage %", value: "28.5%" },
              ]}
            />
          </TabsContent>

          <TabsContent value="vision" className="space-y-4">
            <MetricGrid
              title="Vision Metrics"
              icon={Eye}
              metrics={[
                { label: "Vision Score", value: "62.3" },
                { label: "Wards Placed", value: "892" },
                { label: "Wards Destroyed", value: "234" },
                { label: "Vision/Min", value: "2.8" },
              ]}
            />
          </TabsContent>

          <TabsContent value="economy" className="space-y-4">
            <MetricGrid
              title="Economy Metrics"
              icon={Coins}
              metrics={[
                { label: "Gold/Min", value: "385" },
                { label: "CS/Min", value: "7.2" },
                { label: "Total CS", value: "4,523" },
                { label: "Legendary Items", value: "3.2 avg" },
              ]}
            />
          </TabsContent>

          <TabsContent value="clutch" className="space-y-4">
            <MetricGrid
              title="Clutch Metrics"
              icon={Zap}
              metrics={[
                { label: "Pentakills", value: "3" },
                { label: "Quadrakills", value: "12" },
                { label: "Triple Kills", value: "47" },
                { label: "Solo Kills", value: "89" },
                { label: "First Bloods", value: "23" },
                { label: "Kill Participation", value: "72%" },
              ]}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-mono font-bold">{value}</p>
      </div>
    </div>
  );
}

function MetricGrid({ title, icon: Icon, metrics }: { title: string; icon: any; metrics: Array<{ label: string; value: string }> }) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-6 w-6 text-primary" />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx}>
            <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
            <p className="font-mono font-bold text-lg">{metric.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
