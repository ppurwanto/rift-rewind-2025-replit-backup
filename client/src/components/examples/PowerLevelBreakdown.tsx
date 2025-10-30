import PowerLevelBreakdown from '../PowerLevelBreakdown';

export default function PowerLevelBreakdownExample() {
  return (
    <div className="p-8 bg-background">
      <div className="max-w-2xl mx-auto space-y-6">
        <PowerLevelBreakdown
          combat={2450}
          objectives={1850}
          vision={1200}
          economy={1100}
          clutch={1250}
        />
        
        <PowerLevelBreakdown
          combat={2850}
          objectives={2200}
          vision={1400}
          economy={1350}
          clutch={1450}
        />
      </div>
    </div>
  );
}
