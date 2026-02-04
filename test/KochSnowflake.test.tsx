import React from 'react';
import { render, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

import KochSnowflake, { generateKoch } from '../src/KochSnowflake';

// helper to detect clockwise orientation
function signedArea(pts: { x: number; y: number }[]) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    a += p.x * q.y - q.x * p.y;
  }
  return a / 2;
}

// generateKoch tests
describe('generateKoch()', () => {
  it('should return 3 vertices when order === 0', () => {
    expect(generateKoch(0, 100)).toHaveLength(3);
  });

  it('should return 3 × 4^order vertices for order ≥ 1', () => {
    for (const order of [1, 2, 3]) {
      expect(generateKoch(order, 80)).toHaveLength(3 * Math.pow(4, order));
    }
  });

  it('should list vertices clockwise starting at the apex', () => {
    const pts = generateKoch(1, 100);
    // clockwise check
    expect(signedArea(pts)).toBeLessThan(0);

    const apexY   = pts[0].y;
    const otherYs = pts.slice(1).map(p => p.y);
    expect(Math.max(...otherYs)).toBeLessThan(apexY);
  });

  it('should be pure (same data, new reference each call)', () => {
    const a = generateKoch(2, 70);
    const b = generateKoch(2, 70);
    expect(a).toEqual(b);
    expect(a).not.toBe(b);
  });

  it('should throw RangeError for negative order', () => {
    expect(() => generateKoch(-1, 50)).toThrow(RangeError);
  });
});

// component tests
describe('<KochSnowflake /> component', () => {
  afterEach(cleanup);

  it('should render an <svg> with the correct styling', () => {
    const { container } = render(<KochSnowflake />);
    const svg  = container.querySelector('svg');
    const path = container.querySelector('path');

    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('viewBox', '0 0 300 300');
    expect(path).toBeInTheDocument();
    expect(path).toHaveAttribute('fill',   'lightskyblue');
    expect(path).toHaveAttribute('stroke', 'royalblue');
    expect(path).toHaveAttribute('stroke-width', '2');
  });

  it('should update the path when the order prop changes', () => {
    const { container, rerender } = render(<KochSnowflake order={0} />);
    const firstD = container.querySelector('path')!.getAttribute('d');

    rerender(<KochSnowflake order={2} />);
    const secondD = container.querySelector('path')!.getAttribute('d');

    expect(secondD).not.toBe(firstD);
  });
});