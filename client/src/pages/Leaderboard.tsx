import Navigation from "@/components/Navigation";
import Poro from "@/components/Poro";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import wrappedImage from "@assets/3.2-Leaderboard Contents_1762428539286.png";

export default function Leaderboard() {
  const topThree = [
    { rank: 2, player: "PLAYER 2", name: "XYZ", rp: "2331 RP", color: "primary" },
    { rank: 1, player: "PLAYER 1", name: "XYZ", rp: "2331 RP", color: "accent" },
    { rank: 3, player: "PLAYER 3", name: "XYZ", rp: "2331 RP", color: "orange-600" },
  ];

  const leaderboardData = [
    { player: "PLAYER A", rank: "ABC", xyz1: "ABC", xyz2: "ABC", xbe: "XBC" },
    { player: "PLAYER B", rank: "XT1", xyz1: "ABC", xyz2: "XT1", xbe: "XBC" },
    { player: "PLAYER C", rank: "YOU", xyz1: "ABC", xyz2: "ABC", xbe: "YOU" },
    { player: "PLAYER C", rank: "YOU", xyz1: "XOU", xyz2: "ABC", xbe: "XOU" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1128] via-[#0d1741] to-[#0a1128] relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <Navigation />

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-16 relative">
            <div className="flex items-end justify-center gap-8">
              {topThree.map((player, idx) => {
                const isFirst = player.rank === 1;
                const heights = { 1: "h-96", 2: "h-80", 3: "h-72" };
                const borderColors = {
                  1: "border-accent",
                  2: "border-primary",
                  3: "border-orange-600",
                };

                return (
                  <motion.div
                    key={player.rank}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                    className={`relative ${heights[player.rank as keyof typeof heights]}`}
                    data-testid={`podium-${player.rank}`}
                  >
                    <div
                      className={`w-64 h-full rounded-[80px] border-4 ${borderColors[player.rank as keyof typeof borderColors]} bg-card/30 backdrop-blur-sm flex flex-col items-center justify-start pt-8 px-6 relative overflow-hidden`}
                    >
                      <div className="absolute top-4 text-xs font-bold text-muted-foreground tracking-wider">
                        {player.player}
                      </div>

                      <div className="mt-8 w-32 h-32 rounded-full border-4 border-primary/50 overflow-hidden">
                        <img
                          src={wrappedImage}
                          alt={player.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="mt-6 text-center">
                        <h3 className="text-xl font-bold">{player.name}</h3>
                        <p className="text-sm text-muted-foreground mt-2">{player.rp}</p>
                      </div>

                      {isFirst && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/50">
                            <Crown className="h-8 w-8 text-accent-foreground" fill="currentColor" />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-primary/10 border-t border-primary/50 backdrop-blur-sm flex items-center justify-center">
              <button className="text-sm font-semibold text-foreground hover:text-primary transition-colors" data-testid="button-view-all-podium">
                View All
              </button>
            </div>
          </div>

          <Card className="p-8 bg-card/30 border-primary/40 backdrop-blur-md">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">LEADERBOARD</h2>
              <p className="text-sm text-muted-foreground">Description</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-5 gap-4 text-sm font-semibold text-muted-foreground border-b border-border/30 pb-2">
                <span>PLAYER</span>
                <span>RANK</span>
                <span>XYZ</span>
                <span>XYZ</span>
                <span>XBE</span>
              </div>

              {leaderboardData.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-5 gap-4 text-sm py-3 hover-elevate rounded-md px-2 transition-all"
                  data-testid={`leaderboard-row-${idx}`}
                >
                  <span className="font-bold">{row.player}</span>
                  <span>{row.rank}</span>
                  <span>{row.xyz1}</span>
                  <span>{row.xyz2}</span>
                  <span>{row.xbe}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="fixed right-8 top-1/2 -translate-y-1/2">
            <div className="w-24 h-32 bg-gradient-to-b from-primary/20 to-cyan-400/20 rounded-2xl border-2 border-primary/50 flex items-center justify-center">
              <div className="w-12 h-16 bg-accent/50 rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      <Poro />
    </div>
  );
}
