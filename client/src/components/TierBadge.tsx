import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Sword, Shield, Star } from "lucide-react";

interface TierBadgeProps {
  tier?: string | null;
  powerLevel: number;
  size?: "sm" | "md" | "lg";
}

const getTierInfo = (powerLevel: number) => {
  if (powerLevel >= 8000) return { name: "CHALLENGER", color: "from-accent to-yellow-400", icon: Trophy };
  if (powerLevel >= 6500) return { name: "MASTER", color: "from-purple-500 to-pink-500", icon: Zap };
  if (powerLevel >= 5000) return { name: "DIAMOND", color: "from-primary to-cyan-400", icon: Star };
  if (powerLevel >= 3500) return { name: "PLATINUM", color: "from-emerald-500 to-teal-400", icon: Sword };
  if (powerLevel >= 2000) return { name: "GOLD", color: "from-amber-500 to-yellow-500", icon: Shield };
  if (powerLevel >= 1000) return { name: "SILVER", color: "from-slate-400 to-slate-300", icon: Shield };
  return { name: "BRONZE", color: "from-orange-700 to-orange-500", icon: Shield };
};

export default function TierBadge({ tier, powerLevel, size = "md" }: TierBadgeProps) {
  const tierInfo = getTierInfo(powerLevel);
  const displayTier = tier || tierInfo.name;
  const Icon = tierInfo.icon;
  
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2"
  };
  
  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5"
  };

  return (
    <Badge 
      className={`bg-gradient-to-r ${tierInfo.color} text-background font-bold ${sizeClasses[size]} border-0`}
      data-testid={`badge-tier-${displayTier.toLowerCase()}`}
    >
      <Icon className={`${iconSizes[size]} mr-1.5`} />
      {displayTier}
    </Badge>
  );
}
