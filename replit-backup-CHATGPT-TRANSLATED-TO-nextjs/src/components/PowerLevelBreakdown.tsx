import { Card } from "@/components/ui/card";
import { Sword, Target, Eye, Coins, Zap } from "lucide-react";

interface PowerLevelBreakdownProps {
  combat: number;
  objectives: number;
  vision: number;
  economy: number;
  clutch: number;
}

const categories = [
  { key: 'combat', label: 'Combat', max: 3000, icon: Sword, color: 'from-red-500 to-orange-500' },
  { key: 'objectives', label: 'Objectives', max: 2500, icon: Target, color: 'from-purple-500 to-pink-500' },
  { key: 'vision', label: 'Vision', max: 1500, icon: Eye, color: 'from-cyan-500 to-blue-500' },
  { key: 'economy', label: 'Economy', max: 1500, icon: Coins, color: 'from-accent to-yellow-400' },
  { key: 'clutch', label: 'Clutch', max: 1500, icon: Zap, color: 'from-primary to-cyan-400' },
];

export default function PowerLevelBreakdown({ combat, objectives, vision, economy, clutch }: PowerLevelBreakdownProps) {
  const values = { combat, objectives, vision, economy, clutch };
  const total = combat + objectives + vision + economy + clutch;

  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold mb-6">Power Level Breakdown</h3>
      
      <div className="space-y-5">
        {categories.map(({ key, label, max, icon: Icon, color }) => {
          const value = values[key as keyof typeof values];
          const percentage = (value / max) * 100;
          
          return (
            <div key={key} data-testid={`stat-${key}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">{label}</span>
                </div>
                <span className="font-mono font-bold text-sm">
                  {value.toLocaleString()} <span className="text-muted-foreground">/ {max.toLocaleString()}</span>
                </span>
              </div>
              
              <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg">Total Power Level</span>
          <span className="font-mono font-bold text-2xl text-primary" data-testid="text-total-power">
            {total.toLocaleString()}
          </span>
        </div>
      </div>
    </Card>
  );
}
