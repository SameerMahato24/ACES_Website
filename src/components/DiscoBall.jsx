import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const LATITUDE_BANDS = 18;
const LONGITUDE_TILES = 36;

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
  const lightA = [-0.48, -0.62, 0.62];
  const lightB = [0.72, -0.1, 0.42];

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

      const n = [normal.x, normal.y, normal.z];
      const diffuseA = Math.max(0, n[0] * lightA[0] + n[1] * lightA[1] + n[2] * lightA[2]);
      const diffuseB = Math.max(0, n[0] * lightB[0] + n[1] * lightB[1] + n[2] * lightB[2]);
      const specular = Math.pow(diffuseA, 18);
      const variation = ((row * 17 + column * 29) % 11) / 11;
      const value = Math.min(244, Math.round(58 + diffuseA * 116 + specular * 78 + variation * 22));
      const red = Math.min(255, Math.round(value + diffuseB * 28));
      const green = Math.min(255, Math.round(value + diffuseB * 14));
      const blue = Math.min(255, Math.round(value + diffuseA * 8));

      cells.push({ points, depth: normal.z, color: `rgb(${red}, ${green}, ${blue})`, specular });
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
    context.fillStyle = cell.color;
    context.fill();
    context.lineWidth = Math.max(0.7, size / 380);
    context.strokeStyle = 'rgba(4, 9, 16, 0.78)';
    context.stroke();

    if (cell.specular > 0.6) {
      const x = cell.points.reduce((sum, point) => sum + point.x, 0) / 4;
      const y = cell.points.reduce((sum, point) => sum + point.y, 0) / 4;
      context.fillStyle = `rgba(255, 255, 255, ${Math.min(0.7, cell.specular * 0.8)})`;
      context.fillRect(x - size * 0.004, y - size * 0.004, size * 0.008, size * 0.008);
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
  sheen.addColorStop(0, 'rgba(255,255,255,0.42)');
  sheen.addColorStop(0.17, 'rgba(232,243,255,0.12)');
  sheen.addColorStop(0.52, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.58)');
  context.fillStyle = sheen;
  context.fillRect(0, 0, size, size);

  context.beginPath();
  context.arc(center, center, radius - size * 0.006, 0, Math.PI * 2);
  context.lineWidth = Math.max(1, size * 0.006);
  context.strokeStyle = 'rgba(240, 247, 255, 0.64)';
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
    const render = (time) => {
      const angle = reduceMotion ? 0 : time * 0.00042;
      drawBall(context, size, angle);
      if (!reduceMotion) frameId = window.requestAnimationFrame(render);
    };

    render(0);
    return () => window.cancelAnimationFrame(frameId);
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
