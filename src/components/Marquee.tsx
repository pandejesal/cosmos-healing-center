const INTENTIONS = [
  'Reiki',
  'Crystal bracelets',
  'Access Bars',
  'Angel therapies',
  'Crystal healing',
  'Tarot reading',
  'Reiki workshops',
];

function IntentionStrip({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marqueeGroup" aria-hidden={hidden || undefined}>
      {INTENTIONS.map((intention) => (
        <span className="marqueeItem" key={intention}>
          <span className="marqueeDot" aria-hidden="true" />
          {intention}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-label="What you can explore at Cosmos Healing Center">
      <div className="marqueeTrack">
        <IntentionStrip />
        <IntentionStrip hidden />
      </div>
    </div>
  );
}
