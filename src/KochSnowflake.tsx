import React from 'react';

interface Complex {
  real: number;
  imag: number;
}

function add(a: Complex, b: Complex): Complex {
  return { real: a.real + b.real, imag: a.imag + b.imag };
}

function sub(a: Complex, b: Complex): Complex {
  return { real: a.real - b.real, imag: a.imag - b.imag };
}

function mul(a: Complex, b: Complex): Complex {
  return { real: a.real * b.real - a.imag * b.imag, imag: a.real * b.imag + a.imag * b.real };
}

function mulScalar(a: Complex, s: number): Complex {
  return { real: a.real * s, imag: a.imag * s };
}

export function generateKoch(order: number, size: number): { x: number; y: number }[] {
  if (order < 0) {
    throw new RangeError('order must be >= 0');
  }

  function kochSnowflakeComplex(ord: number): Complex[] {
    if (ord === 0) {
      const angles = [90, 210, 330]; // in degrees
      const scaleFactor = size / Math.sqrt(3);
      return angles.map(angle => {
        const rad = (angle * Math.PI) / 180;
        const c = Math.cos(rad);
        const s = Math.sin(rad);
        return { real: scaleFactor * c, imag: scaleFactor * s };
      });
    } else {
      const ZR: Complex = { real: 0.5, imag: -0.5 * Math.sqrt(3) / 3 };
      const p1 = kochSnowflakeComplex(ord - 1);
      const p2: Complex[] = [];
      for (let i = 0; i < p1.length; i++) {
        p2[i] = p1[(i + 1) % p1.length];
      }
      const dp: Complex[] = p2.map((p, i) => sub(p, p1[i]));
      const newPoints: Complex[] = new Array(p1.length * 4);
      for (let i = 0; i < p1.length; i++) {
        const idx = i * 4;
        newPoints[idx] = p1[i];
        newPoints[idx + 1] = add(p1[i], mulScalar(dp[i], 1 / 3));
        newPoints[idx + 2] = add(p1[i], mul(dp[i], ZR));
        newPoints[idx + 3] = add(p1[i], mulScalar(dp[i], 2 / 3));
      }
      return newPoints;
    }
  }

  const points = kochSnowflakeComplex(order);
  return points.map(p => ({ x: p.real, y: p.imag }));
}

interface KochSnowflakeProps {
  order?: number;
}

export default function KochSnowflake({ order = 5 }: KochSnowflakeProps) {
  const points = generateKoch(order, 300);

  // Compute bounding box
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const width = maxX - minX;
  const height = maxY - minY;
  const scale = 300 / Math.max(width, height);

  // Transform points
  const transformedPoints = points.map(p => ({
    x: (p.x - minX) * scale,
    y: (p.y - minY) * scale,
  }));

  // Center
  const newWidth = width * scale;
  const newHeight = height * scale;
  const offsetX = (300 - newWidth) / 2;
  const offsetY = (300 - newHeight) / 2;
  const finalPoints = transformedPoints.map(p => ({
    x: p.x + offsetX,
    y: p.y + offsetY,
  }));

  const pathData = `M ${finalPoints[0].x} ${finalPoints[0].y} ${finalPoints
    .slice(1)
    .map(p => `L ${p.x} ${p.y}`)
    .join(' ')} Z`;

  return (
    <svg viewBox="0 0 300 300" width="300" height="300">
      <path
        d={pathData}
        fill="lightskyblue"
        stroke="royalblue"
        strokeWidth={2}
      />
    </svg>
  );
}