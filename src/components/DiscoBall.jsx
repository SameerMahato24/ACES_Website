import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const LATITUDE_BANDS = 22;
const LONGITUDE_TILES = 44;

// Reflect a studio of rectangular light panels in each mirror tile.
const PANELS = [
  { az: -0.8, el: 0.55, width: 0.43, height: 0.7, color: [220, 237, 255] },
  { az: 1.15, el: 0.18, width: 0.27, height: 0.8, color: [255, 176, 220] },
  { az: -2.05, el: 0.1, width: 0.21, height: 0.62, color: [137, 225, 255] },
  { az: 0.2, el: -0.72, width: 0.7, height: 0.13, color: [255, 213, 145] },
];

function reflectedLight(normal, variation) {
  const [nx, ny, nz] = normal;
  const az = Math.atan2(2 * nx * nz, 2 * nz * nz - 1) + (variation - 0.5) * 0.035;
  const el = Math.asin(Math.max(-1, Math.min(1, 2 * ny * nz)));
  const rgb = [30 + 24 * nz, 37 + 26 * nz, 47 + 30 * nz];
  let peak = 0;
  for (const panel of PANELS) {
    const delta = Math.atan2(Math.sin(az - panel.az), Math.cos(az - panel.az));
    const edge = Math.max(Math.abs(delta) / panel.width, Math.abs(el - panel.el) / panel.height);
    const strength = Math.max(0, Math.min(1, (1.12 - edge) / 0.2));
    peak = Math.max(peak, strength);
    for (let channel = 0; channel < 3; channel += 1) {
      rgb[channel] += panel.color[channel] * strength * 0.88;
    }
  }
  return { rgb: rgb.map((v) => Math.min(255, Math.round(v * (0.91 + variation * 0.15)))), peak };
}

function spherePoint(latitude, longitude, angle, radius, cameraDistance) {
  const x = radius * Math.cos(latitude) * Math.sin(longitude);
  const y = radius * Math.sin(latitude);
  const z = radius * Math.cos(latitude) * Math.cos(longitude);
  const rotatedX = x * Math.cos(angle) + z * Math.sin(angle);
  const rotatedZ = -x * Math.sin(angle) + z * Math.cos(angle);
  const perspective = cameraDistance / (cameraDistance - rotatedZ);

  return {
    x: rotatedX * perspective,
    y: y * perspective,
    z: rotatedZ,
  };
}

function drawBall(context, size, angle) {
  const center = size / 2;
  const radius = size * 0.405;
  const cameraDistance = radius * 3.6;

  context.clearRect(0, 0, size, size);
  context.save();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.clip();

  const base = context.createRadialGradient(
    center - radius * 0.32,
    center - radius * 0.38,
    radius * 0.04,
    center,
    center,
    radius * 1.18
  );
  base.addColorStop(0, '#aab7c5');
  base.addColorStop(0.45, '#445366');
  base.addColorStop(0.82, '#1a2330');
  base.addColorStop(1, '#090e16');
  context.fillStyle = base;
  context.fillRect(0, 0, size, size);

  const cells = [];
  for (let row = 0; row < LATITUDE_BANDS; row += 1) {
    const lat0 = -Math.PI / 2 + (row * Math.PI) / LATITUDE_BANDS;
    const lat1 = -Math.PI / 2 + ((row + 1) * Math.PI) / LATITUDE_BANDS;

    for (let column = 0; column < LONGITUDE_TILES; column += 1) {
      const lon0 = (column * Math.PI * 2) / LONGITUDE_TILES;
      const lon1 = ((column + 1) * Math.PI * 2) / LONGITUDE_TILES;
      const lat = (lat0 + lat1) / 2;
      const lon = (lon0 + lon1) / 2;
      const normal = spherePoint(lat, lon, angle, 1, 1000);
      if (normal.z <= 0.015) continue;

      const points = [
        spherePoint(lat0, lon0, angle, radius, cameraDistance),
        spherePoint(lat0, lon1, angle, radius, cameraDistance),
        spherePoint(lat1, lon1, angle, radius, cameraDistance),
        spherePoint(lat1, lon0, angle, radius, cameraDistance),
      ].map((point) => ({ x: center + point.x, y: center - point.y }));

      const variation = ((row * 17 + column * 29) % 11) / 11;
      const { rgb, peak } = reflectedLight([normal.x, normal.y, normal.z], variation);
      cells.push({ points, depth: normal.z, color: rgb.join(','), specular: peak, variation });
    }
  }

  cells.sort((a, b) => a.depth - b.depth);
  for (const cell of cells) {
    context.beginPath();
    cell.points.forEach((point, index) => {
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    });
    context.closePath();
    const tileSheen = context.createLinearGradient(
      cell.points[0].x, cell.points[0].y, cell.points[2].x + 0.01, cell.points[2].y + 0.01
    );
    tileSheen.addColorStop(0, `rgba(255,255,255,${0.08 + cell.specular * 0.19})`);
    tileSheen.addColorStop(0.48, `rgb(${cell.color})`);
    tileSheen.addColorStop(1, `rgba(0,0,0,${0.22 + cell.variation * 0.13})`);
    context.fillStyle = `rgb(${cell.color})`;
    context.fill();
    context.fillStyle = tileSheen;
    context.fill();
    context.lineWidth = Math.max(0.7, size / 380);
    context.strokeStyle = 'rgba(4, 9, 16, 0.78)';
    context.stroke();

    if (cell.specular > 0.92 && cell.variation > 0.72 && cell.depth > 0.35) {
      const x = cell.points.reduce((sum, point) => sum + point.x, 0) / 4;
      const y = cell.points.reduce((sum, point) => sum + point.y, 0) / 4;
      const glow = context.createRadialGradient(x, y, 0, x, y, size * 0.028);
      glow.addColorStop(0, 'rgba(255,255,255,0.95)');
      glow.addColorStop(0.18, 'rgba(232,245,255,0.55)');
      glow.addColorStop(1, 'rgba(220,240,255,0)');
      context.fillStyle = glow;
      context.fillRect(x - size * 0.028, y - size * 0.028, size * 0.056, size * 0.056);
    }
  }

  const sheen = context.createRadialGradient(
    center - radius * 0.35,
    center - radius * 0.42,
    0,
    center - radius * 0.12,
    center - radius * 0.1,
    radius * 0.85
  );
  sheen.addColorStop(0, 'rgba(255,255,255,0.23)');
  sheen.addColorStop(0.17, 'rgba(232,243,255,0.07)');
  sheen.addColorStop(0.52, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.36)');
  context.fillStyle = sheen;
  context.fillRect(0, 0, size, size);

  context.beginPath();
  context.arc(center, center, radius - size * 0.006, 0, Math.PI * 2);
  context.lineWidth = Math.max(1, size * 0.003);
  const rim = context.createLinearGradient(center - radius, center - radius, center + radius, center + radius);
  rim.addColorStop(0, 'rgba(244, 250, 255, 0.8)');
  rim.addColorStop(0.45, 'rgba(164, 195, 224, 0.3)');
  rim.addColorStop(1, 'rgba(125, 151, 182, 0.12)');
  context.strokeStyle = rim;
  context.stroke();
  context.restore();
}

export default function DiscoBall({ className = '' }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const size = 360;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * pixelRatio;
    canvas.height = size * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    let frameId;
    let lastFrame = -Infinity;
    let visible = true;
    const render = (time) => {
      if (visible && time - lastFrame >= 33) {
        const angle = reduceMotion ? 0 : time * 0.00042;
        drawBall(context, size, angle);
        lastFrame = time;
      }
      if (!reduceMotion) frameId = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);
    render(0);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A slowly rotating mirrored disco ball"
      className={`block h-44 w-44 drop-shadow-[0_18px_28px_rgba(0,0,0,0.7)] sm:h-52 sm:w-52 ${className}`}
    />
  );
}
