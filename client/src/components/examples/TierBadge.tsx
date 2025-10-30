import TierBadge from '../TierBadge';

export default function TierBadgeExample() {
  return (
    <div className="p-8 space-y-6 bg-background">
      <div>
        <h3 className="text-sm font-medium mb-3 text-muted-foreground">Small Size</h3>
        <div className="flex flex-wrap gap-3">
          <TierBadge powerLevel={9500} size="sm" />
          <TierBadge powerLevel={7000} size="sm" />
          <TierBadge powerLevel={5500} size="sm" />
          <TierBadge powerLevel={4000} size="sm" />
          <TierBadge powerLevel={2500} size="sm" />
          <TierBadge powerLevel={1200} size="sm" />
          <TierBadge powerLevel={500} size="sm" />
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium mb-3 text-muted-foreground">Medium Size (Default)</h3>
        <div className="flex flex-wrap gap-3">
          <TierBadge powerLevel={9500} />
          <TierBadge powerLevel={7000} />
          <TierBadge powerLevel={5500} />
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium mb-3 text-muted-foreground">Large Size</h3>
        <div className="flex flex-wrap gap-3">
          <TierBadge powerLevel={9500} size="lg" />
          <TierBadge powerLevel={5500} size="lg" />
          <TierBadge powerLevel={2500} size="lg" />
        </div>
      </div>
    </div>
  );
}
