import { useMemo, useState } from 'react';
import KochSnowflake from './KochSnowflake';

function App() {
  const [inverted, setInverted] = useState(false);
  const [scale, setScale] = useState(300);

  const scaleLabel = useMemo(() => `${scale}px`, [scale]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 16 }}>
      <h1>Koch Snowflake</h1>
      <KochSnowflake inverted={inverted} size={scale} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <button type="button" onClick={() => setInverted(v => !v)}>
          Invert Snowflake
        </button>
        <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <span>Scale: {scaleLabel}</span>
          <input
            type="range"
            min={150}
            max={800}
            value={scale}
            onChange={e => setScale(Number(e.currentTarget.value))}
          />
        </label>
      </div>
    </div>
  );
}

export default App
