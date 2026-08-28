import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Compass,
  Radio,
  Sliders,
} from 'lucide-react';

interface SynapticShockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface OrbitalRing {
  id: string;
  name: string;
  radiusX: number;
  radiusY: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  speedMultiplier: number;
  starCount: number;
  frequency: number;
  lineWidth: number;
  dashPattern?: number[];
  color: string;
}

interface StarNode3D {
  id: string;
  name: string;
  ringId: string;
  ringName: string;
  theta: number;
  baseRadiusX: number;
  baseRadiusY: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  origX: number;
  origY: number;
  origZ: number;
  size: number;
  brightness: number;
  pulsePhase: number;
  pulseSpeed: number;
  frequency: number;
  label?: string;
  isAnchor: boolean;
}

interface BackgroundStarParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  twinkleFreq: number;
}

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Interactivity Controls State
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(0.6);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [hoveredStarInfo, setHoveredStarInfo] = useState<{
    id: string;
    name: string;
    ring: string;
    frequency: number;
    azimuth: string;
  } | null>(null);
  const [showControls, setShowControls] = useState<boolean>(true);

  // Sync refs for 60fps canvas loop
  const isRotatingRef = useRef(isRotating);
  isRotatingRef.current = isRotating;

  const speedRef = useRef(speedMultiplier);
  speedRef.current = speedMultiplier;

  const zoomRef = useRef(zoomLevel);
  zoomRef.current = zoomLevel;

  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const isMobile = width < 768;
    const scaleFactor = isMobile ? 0.72 : 1.0;

    // -------------------------------------------------------------
    // 3D GYROSCOPIC CONCENTRIC ORBITAL RINGS DEFINITION
    // -------------------------------------------------------------
    const orbitalRings: OrbitalRing[] = [
      {
        id: 'RING-01',
        name: 'Equatorial Matrix Ring',
        radiusX: 240 * scaleFactor,
        radiusY: 240 * scaleFactor,
        tiltX: 0.2,
        tiltY: 0.1,
        tiltZ: 0,
        speedMultiplier: 0.35,
        starCount: 20,
        frequency: 432,
        lineWidth: 1.0,
        dashPattern: [4, 6],
        color: 'rgba(255, 255, 255, 0.75)',
      },
      {
        id: 'RING-02',
        name: 'Meridian Prime Orbit',
        radiusX: 195 * scaleFactor,
        radiusY: 195 * scaleFactor,
        tiltX: 1.15,
        tiltY: 0.35,
        tiltZ: 0.45,
        speedMultiplier: -0.55,
        starCount: 16,
        frequency: 528,
        lineWidth: 1.2,
        color: 'rgba(255, 255, 255, 0.85)',
      },
      {
        id: 'RING-03',
        name: 'Polar Celestial Vault',
        radiusX: 155 * scaleFactor,
        radiusY: 155 * scaleFactor,
        tiltX: -0.75,
        tiltY: 0.85,
        tiltZ: -0.3,
        speedMultiplier: 0.8,
        starCount: 14,
        frequency: 639,
        lineWidth: 1.1,
        color: 'rgba(255, 255, 255, 0.8)',
      },
      {
        id: 'RING-04',
        name: 'Outer Resonance Orbit',
        radiusX: 300 * scaleFactor,
        radiusY: 300 * scaleFactor,
        tiltX: 0.45,
        tiltY: -0.5,
        tiltZ: 0.2,
        speedMultiplier: 0.22,
        starCount: 24,
        frequency: 741,
        lineWidth: 0.9,
        dashPattern: [3, 8],
        color: 'rgba(255, 255, 255, 0.45)',
      },
      {
        id: 'RING-05',
        name: 'Quantum Nucleus Gimbal',
        radiusX: 85 * scaleFactor,
        radiusY: 85 * scaleFactor,
        tiltX: 0.6,
        tiltY: 0.2,
        tiltZ: -0.7,
        speedMultiplier: -1.2,
        starCount: 10,
        frequency: 852,
        lineWidth: 1.3,
        color: 'rgba(255, 255, 255, 0.95)',
      },
      {
        id: 'RING-06',
        name: 'Deep Harmonic Coronal',
        radiusX: 120 * scaleFactor,
        radiusY: 120 * scaleFactor,
        tiltX: -0.3,
        tiltY: -0.7,
        tiltZ: 0.55,
        speedMultiplier: 0.95,
        starCount: 12,
        frequency: 963,
        lineWidth: 1.0,
        dashPattern: [2, 5],
        color: 'rgba(255, 255, 255, 0.7)',
      },
    ];

    // Build 3D Star Nodes attached to the gyroscopic rings
    const starNodes: StarNode3D[] = [];
    const techTags = [
      'NEXUS.CORE',
      'SYS.ALPHA',
      'VECTOR.01',
      'SYNAPSE.X',
      'HARMONIC.04',
      'QUANTUM.02',
      'ORBIT.ZENITH',
      'PULSE.963',
      'SYSTEMS.25K',
      'MERIDIAN.01',
    ];

    orbitalRings.forEach((ring, rIdx) => {
      for (let i = 0; i < ring.starCount; i++) {
        const theta = (i / ring.starCount) * Math.PI * 2;
        const isAnchor = i % 4 === 0;
        const label = isAnchor ? techTags[(rIdx * 2 + i) % techTags.length] : undefined;

        // Position on 2D ring plane
        const rx = Math.cos(theta) * ring.radiusX;
        const ry = 0;
        const rz = Math.sin(theta) * ring.radiusY;

        // Apply ring tilt transforms (Euler rotation Z, X, Y)
        const cosZ = Math.cos(ring.tiltZ), sinZ = Math.sin(ring.tiltZ);
        const x1 = rx * cosZ - ry * sinZ;
        const y1 = rx * sinZ + ry * cosZ;
        const z1 = rz;

        const cosX = Math.cos(ring.tiltX), sinX = Math.sin(ring.tiltX);
        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX;
        const x2 = x1;

        const cosY = Math.cos(ring.tiltY), sinY = Math.sin(ring.tiltY);
        const ox = x2 * cosY + z2 * sinY;
        const oz = -x2 * sinY + z2 * cosY;
        const oy = y2;

        starNodes.push({
          id: `${ring.id}-S${String(i + 1).padStart(2, '0')}`,
          name: label || `STAR.${ring.id.split('-')[1]}-${String(i + 1).padStart(2, '0')}`,
          ringId: ring.id,
          ringName: ring.name,
          theta,
          baseRadiusX: ring.radiusX,
          baseRadiusY: ring.radiusY,
          tiltX: ring.tiltX,
          tiltY: ring.tiltY,
          tiltZ: ring.tiltZ,
          origX: ox,
          origY: oy,
          origZ: oz,
          size: isAnchor ? 2.8 : 1.8,
          brightness: isAnchor ? 1.0 : 0.65,
          pulsePhase: (i / ring.starCount) * Math.PI * 2,
          pulseSpeed: 1.0 + Math.random() * 0.5,
          frequency: ring.frequency + i * 4,
          label,
          isAnchor,
        });
      }
    });

    // -------------------------------------------------------------
    // BACKGROUND CELESTIAL PARTICLES
    // -------------------------------------------------------------
    const bgParticles: BackgroundStarParticle[] = [];
    const totalBg = isMobile ? 60 : 120;
    for (let i = 0; i < totalBg; i++) {
      const radius = 100 + Math.random() * 320 * scaleFactor;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      bgParticles.push({
        x: radius * Math.cos(phi) * Math.cos(theta),
        y: radius * Math.sin(phi),
        z: radius * Math.cos(phi) * Math.sin(theta),
        size: Math.random() < 0.2 ? 1.8 : Math.random() * 1.0 + 0.4,
        alpha: Math.random() * 0.4 + 0.15,
        twinkleFreq: Math.random() * 2 + 0.5,
      });
    }

    // -------------------------------------------------------------
    // CAMERA & POINTER INTERACTION STATE
    // -------------------------------------------------------------
    const camera = {
      rotX: 0.15,
      rotY: 0.0,
      targetRotX: 0.15,
      targetRotY: 0.0,
      mouseXOffset: 0,
      mouseYOffset: 0,
      targetMouseXOffset: 0,
      targetMouseYOffset: 0,
    };

    resetCameraRef.current = () => {
      camera.targetRotX = 0.15;
      camera.targetRotY = 0.0;
      camera.targetMouseXOffset = 0;
      camera.targetMouseYOffset = 0;
    };

    const pointer = {
      x: width / 2,
      y: height / 2,
      isHovering: false,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      lastDragX: 0,
      lastDragY: 0,
      hoveredStarIdx: -1,
    };

    const shockwaves: SynapticShockwave[] = [];

    const triggerShockwave = (x: number, y: number) => {
      shockwaves.push({
        x,
        y,
        radius: 8,
        maxRadius: Math.min(width, height) * 0.45,
        alpha: 0.9,
        speed: 8.0,
      });
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.isHovering = true;

      // Calculate normalized mouse offset (-1 to +1) from canvas center for dynamic mouse tracking
      const normX = ((pointer.x / (width || 1)) - 0.5) * 2;
      const normY = ((pointer.y / (height || 1)) - 0.5) * 2;

      // Mouse parallax tilt angles
      camera.targetMouseXOffset = normX * 0.45;
      camera.targetMouseYOffset = -normY * 0.35;

      if (pointer.isDragging) {
        const deltaX = pointer.x - pointer.lastDragX;
        const deltaY = pointer.y - pointer.lastDragY;

        camera.targetRotY += deltaX * 0.007;
        camera.targetRotX = Math.max(-0.9, Math.min(0.9, camera.targetRotX + deltaY * 0.006));

        pointer.lastDragX = pointer.x;
        pointer.lastDragY = pointer.y;
      }
    };

    // Global window mouse listener so the rings respond smoothly across the entire screen
    const handleGlobalMouseMove = (e: MouseEvent) => {
      const normX = ((e.clientX / (window.innerWidth || 1)) - 0.5) * 2;
      const normY = ((e.clientY / (window.innerHeight || 1)) - 0.5) * 2;
      camera.targetMouseXOffset = normX * 0.45;
      camera.targetMouseYOffset = -normY * 0.35;
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

      pointer.isDragging = true;
      pointer.dragStartX = clientX - rect.left;
      pointer.dragStartY = clientY - rect.top;
      pointer.lastDragX = pointer.dragStartX;
      pointer.lastDragY = pointer.dragStartY;

      // Trigger ripple shockwave
      triggerShockwave(pointer.dragStartX, pointer.dragStartY);
    };

    const handlePointerUp = () => {
      pointer.isDragging = false;
    };

    const handlePointerLeave = () => {
      pointer.isHovering = false;
      pointer.isDragging = false;
    };

    canvas.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mousemove', handleGlobalMouseMove);
    canvas.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mouseup', handlePointerUp);
    canvas.addEventListener('mouseleave', handlePointerLeave);

    canvas.addEventListener('touchmove', handlePointerMove, { passive: true });
    canvas.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchend', handlePointerUp);

    // -------------------------------------------------------------
    // MAIN 60FPS RENDER LOOP (3D GYROSCOPIC ORBITAL RINGS)
    // -------------------------------------------------------------
    let time = 0;
    const fov = 700;

    const render = () => {
      time += 0.016;

      // Auto-rotation when not dragging
      if (isRotatingRef.current && !pointer.isDragging) {
        camera.targetRotY += 0.0035 * speedRef.current;
      }

      // Smooth camera interpolation with mouse parallax lag
      camera.rotX += (camera.targetRotX - camera.rotX) * 0.08;
      camera.rotY += (camera.targetRotY - camera.rotY) * 0.08;
      camera.mouseXOffset += (camera.targetMouseXOffset - camera.mouseXOffset) * 0.06;
      camera.mouseYOffset += (camera.targetMouseYOffset - camera.mouseYOffset) * 0.06;

      const currentZoom = zoomRef.current;

      ctx.clearRect(0, 0, width, height);

      // Center with mouse parallax shift
      const centerX = width / 2 + camera.mouseXOffset * 35;
      const centerY = height * 0.45 - camera.mouseYOffset * 25; // Optical center with dynamic lift

      // Effective combined camera rotation (Orbit angle + Mouse interactive tilt)
      const effectiveRotX = camera.rotX + camera.mouseYOffset;
      const effectiveRotY = camera.rotY + camera.mouseXOffset;

      const cosCamX = Math.cos(effectiveRotX), sinCamX = Math.sin(effectiveRotX);
      const cosCamY = Math.cos(effectiveRotY), sinCamY = Math.sin(effectiveRotY);

      // 1. Draw Expanding Synaptic Gravitational Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += sw.speed;
        sw.alpha *= 0.94;

        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${sw.alpha * 0.5})`;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 6]);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${sw.alpha * 0.3})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();

        if (sw.alpha < 0.02 || sw.radius > sw.maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      // 2. Render Background Celestial Dust Particles
      bgParticles.forEach((p) => {
        const x1 = p.x * cosCamY + p.z * sinCamY;
        const z1 = -p.x * sinCamY + p.z * cosCamY;
        const y1 = p.y;

        const y2 = y1 * cosCamX - z1 * sinCamX;
        const z2 = y1 * sinCamX + z1 * cosCamX;
        const x2 = x1;

        const scale = (fov / (fov + z2)) * currentZoom;
        const px = centerX + x2 * scale;
        const py = centerY + y2 * scale;

        if (scale > 0) {
          const depthAlpha = Math.max(0.08, Math.min(0.6, (z2 + 300) / 600));
          const twinkle = 0.7 + 0.3 * Math.sin(time * p.twinkleFreq);
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.5, p.size * scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * depthAlpha * twinkle})`;
          ctx.fill();
        }
      });

      // 3. Render 3D Parametric Gyroscopic Concentric Rings
      const steps = 72; // Smooth 3D curves

      orbitalRings.forEach((ring) => {
        const ringSpin = time * ring.speedMultiplier * 0.3 * speedRef.current;
        const cosSpin = Math.cos(ringSpin), sinSpin = Math.sin(ringSpin);

        const cosZ = Math.cos(ring.tiltZ), sinZ = Math.sin(ring.tiltZ);
        const cosX = Math.cos(ring.tiltX), sinX = Math.sin(ring.tiltX);
        const cosY = Math.cos(ring.tiltY), sinY = Math.sin(ring.tiltY);

        ctx.save();
        ctx.beginPath();

        let firstPoint = true;
        let avgZ = 0;

        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const rx = Math.cos(theta) * ring.radiusX;
          const ry = 0;
          const rz = Math.sin(theta) * ring.radiusY;

          // Spin on ring plane
          const sX = rx * cosSpin - rz * sinSpin;
          const sY = ry;
          const sZ = rx * sinSpin + rz * cosSpin;

          // Tilt Z
          const x1 = sX * cosZ - sY * sinZ;
          const y1 = sX * sinZ + sY * cosZ;
          const z1 = sZ;

          // Tilt X
          const y2 = y1 * cosX - z1 * sinX;
          const z2 = y1 * sinX + z1 * cosX;
          const x2 = x1;

          // Tilt Y
          const ox = x2 * cosY + z2 * sinY;
          const oz = -x2 * sinY + z2 * cosY;
          const oy = y2;

          // Camera View Rotation
          const cx1 = ox * cosCamY + oz * sinCamY;
          const cz1 = -ox * sinCamY + oz * cosCamY;
          const cy1 = oy;

          const cy2 = cy1 * cosCamX - cz1 * sinCamX;
          const cz2 = cy1 * sinCamX + cz1 * cosCamX;
          const cx2 = cx1;

          avgZ += cz2;

          const scale = (fov / (fov + cz2)) * currentZoom;
          const px = centerX + cx2 * scale;
          const py = centerY + cy2 * scale;

          if (scale > 0) {
            if (firstPoint) {
              ctx.moveTo(px, py);
              firstPoint = false;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        avgZ /= steps;
        const depthAlpha = Math.max(0.15, Math.min(0.85, (avgZ + 300) / 600));

        ctx.strokeStyle = ring.color.replace(/[\d.]+\)$/, `${depthAlpha * 0.85})`);
        ctx.lineWidth = ring.lineWidth;
        if (ring.dashPattern) {
          ctx.setLineDash(ring.dashPattern);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.restore();
      });

      // 4. Render Central Quantum Nexus Radiant Core
      const coreZ = 0;
      const coreScale = (fov / (fov + coreZ)) * currentZoom;
      const corePx = centerX;
      const corePy = centerY;

      // Radiant Core Glow
      const grad = ctx.createRadialGradient(corePx, corePy, 2, corePx, corePy, 44 * scaleFactor * coreScale);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.12)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(corePx, corePy, 44 * scaleFactor * coreScale, 0, Math.PI * 2);
      ctx.fill();

      // Core micro-stellar pulse
      const pulseRadius = (3.2 + Math.sin(time * 3) * 0.8) * coreScale;
      ctx.beginPath();
      ctx.arc(corePx, corePy, pulseRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // 5. Project & Render Star Nodes along the Gyroscopic Rings
      let closestStarIdx = -1;
      let minDistance = 22;

      const projectedStars: Array<{
        star: StarNode3D;
        px: number;
        py: number;
        scale: number;
        depthAlpha: number;
        idx: number;
      }> = [];

      starNodes.forEach((star, idx) => {
        const ring = orbitalRings.find((r) => r.id === star.ringId);
        const spin = ring ? time * ring.speedMultiplier * 0.3 * speedRef.current : 0;
        const curTheta = star.theta + spin;

        const rx = Math.cos(curTheta) * star.baseRadiusX;
        const ry = 0;
        const rz = Math.sin(curTheta) * star.baseRadiusY;

        const cosZ = Math.cos(star.tiltZ), sinZ = Math.sin(star.tiltZ);
        const cosX = Math.cos(star.tiltX), sinX = Math.sin(star.tiltX);
        const cosY = Math.cos(star.tiltY), sinY = Math.sin(star.tiltY);

        const x1 = rx * cosZ - ry * sinZ;
        const y1 = rx * sinZ + ry * cosZ;
        const z1 = rz;

        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX;
        const x2 = x1;

        const ox = x2 * cosY + z2 * sinY;
        const oz = -x2 * sinY + z2 * cosY;
        const oy = y2;

        // Camera transform
        const cx1 = ox * cosCamY + oz * sinCamY;
        const cz1 = -ox * sinCamY + oz * cosCamY;
        const cy1 = oy;

        const cy2 = cy1 * cosCamX - cz1 * sinCamX;
        const cz2 = cy1 * sinCamX + cz1 * cosCamX;
        const cx2 = cx1;

        const scale = (fov / (fov + cz2)) * currentZoom;
        const px = centerX + cx2 * scale;
        const py = centerY + cy2 * scale;

        if (scale > 0) {
          const depthAlpha = Math.max(0.2, Math.min(1.0, (cz2 + 300) / 600));
          projectedStars.push({ star, px, py, scale, depthAlpha, idx });

          // Proximity hover check
          if (pointer.isHovering) {
            const dx = pointer.x - px;
            const dy = pointer.y - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < minDistance) {
              minDistance = dist;
              closestStarIdx = idx;
            }
          }
        }
      });

      // Sort by depth
      projectedStars.sort((a, b) => a.scale - b.scale);

      // Render stars
      projectedStars.forEach(({ star, px, py, scale, depthAlpha, idx }) => {
        const isHovered = closestStarIdx === idx;
        const pulse = Math.sin(time * star.pulseSpeed + star.pulsePhase);
        const nodeSize = (star.size + (isHovered ? 2.5 : pulse * 0.35)) * scale;

        // Anchor Star Luminous Aura
        if (star.isAnchor || isHovered) {
          ctx.beginPath();
          ctx.arc(px, py, nodeSize * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = isHovered
            ? 'rgba(255, 255, 255, 0.35)'
            : `rgba(255, 255, 255, ${0.12 * depthAlpha})`;
          ctx.fill();
        }

        // Star Core Body
        ctx.beginPath();
        ctx.arc(px, py, Math.max(1.2, nodeSize), 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#ffffff' : `rgba(255, 255, 255, ${depthAlpha * star.brightness})`;
        ctx.fill();

        // High-contrast Anchor Star Label
        if (isHovered && star.label) {
          ctx.save();
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';

          // Backdrop Pill
          const textWidth = ctx.measureText(star.label).width;
          ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1;
          ctx.roundRect(px - textWidth / 2 - 6, py - nodeSize - 20, textWidth + 12, 16, 4);
          ctx.fill();
          ctx.stroke();

          // Text
          ctx.fillStyle = '#ffffff';
          ctx.fillText(star.label, px, py - nodeSize - 8);
          ctx.restore();
        }
      });

      // Update telemetry state when hover changes
      if (closestStarIdx !== pointer.hoveredStarIdx) {
        pointer.hoveredStarIdx = closestStarIdx;
        if (closestStarIdx >= 0) {
          const s = starNodes[closestStarIdx];
          setHoveredStarInfo({
            id: s.id,
            name: s.name,
            ring: s.ringName.toUpperCase(),
            frequency: s.frequency,
            azimuth: `${Math.round((s.theta * 180) / Math.PI)}° AZ`,
          });
        } else {
          setHoveredStarInfo(null);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      canvas.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mouseup', handlePointerUp);
      canvas.removeEventListener('mouseleave', handlePointerLeave);
      canvas.removeEventListener('touchmove', handlePointerMove);
      canvas.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchend', handlePointerUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleResetCamera = () => {
    if (resetCameraRef.current) {
      resetCameraRef.current();
    }
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(1.4, prev + 0.1));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(0.7, prev - 0.1));
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Interactive 3D Gyroscopic Rings Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-grab active:cursor-grabbing pointer-events-auto"
        aria-label="3D Gyroscopic Orbital Rings & Celestial Star Nodes"
      />

      {/* TOP LEFT: Orbital Rings Telemetry Header */}
      <div className="absolute top-24 sm:top-28 left-4 sm:left-8 z-10 hidden md:flex flex-col gap-1.5 p-3.5 rounded-2xl bg-neutral-950/80 border border-white/15 backdrop-blur-xl text-left pointer-events-auto shadow-2xl">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="font-mono text-[10px] sm:text-[11px] text-white font-bold tracking-widest uppercase">
            ORBITAL RINGS // GYROSCOPIC 3D
          </span>
        </div>

        <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-mono text-neutral-400">
          <span>CONCENTRIC GIMBALS</span>
          <span>•</span>
          <span className="text-emerald-400">432–963 Hz</span>
          <span>•</span>
          <span>AUTOPILOT: {isRotating ? 'ACTIVE' : 'LOCKED'}</span>
        </div>
      </div>

      {/* TOP RIGHT: Floating Precision Control Dock */}
      <div className="absolute top-24 sm:top-28 right-4 sm:right-8 z-10 pointer-events-auto">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowControls((prev) => !prev)}
            className="p-2 rounded-full bg-neutral-950/80 border border-white/15 backdrop-blur-xl text-neutral-300 hover:text-white hover:border-white/35 transition-all shadow-xl cursor-pointer"
            title="Toggle Orbital Controls"
            aria-label="Toggle Orbital Controls"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        </div>

        {showControls && (
          <div className="mt-2 p-3 rounded-2xl bg-neutral-950/90 border border-white/20 backdrop-blur-2xl space-y-2.5 shadow-2xl min-w-[190px] text-left animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="text-[10px] font-mono text-neutral-300 font-bold uppercase tracking-wider">
                ORBIT CONTROLS
              </span>
              <Sparkles className="w-3 h-3 text-white" />
            </div>

            {/* Orbit & Reset */}
            <div className="flex items-center justify-between gap-1.5">
              <button
                onClick={() => setIsRotating((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  isRotating
                    ? 'bg-white text-black font-bold shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                    : 'bg-white/10 text-neutral-300 hover:text-white'
                }`}
                title={isRotating ? 'Pause rotation to inspect structure' : 'Resume orbit rotation'}
              >
                {isRotating ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>ORBITING</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>PAUSED</span>
                  </>
                )}
              </button>

              <button
                onClick={handleResetCamera}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                title="Reset Camera View"
                aria-label="Reset Camera View"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>

            {/* Speed Presets */}
            <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-lg border border-white/10">
              {[
                { label: 'CALM', val: 0.3 },
                { label: '1X', val: 0.6 },
                { label: 'WARP', val: 1.2 },
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => setSpeedMultiplier(s.val)}
                  className={`flex-1 py-0.5 rounded text-[9px] font-mono transition-colors cursor-pointer text-center ${
                    speedMultiplier === s.val
                      ? 'bg-white/25 text-white font-bold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10 text-[9px] font-mono text-neutral-400">
              <span>ZOOM: {Math.round(zoomLevel * 100)}%</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleZoomOut}
                  className="p-1 rounded bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  title="Zoom Out"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="w-3 h-3" />
                </button>
                <button
                  onClick={handleZoomIn}
                  className="p-1 rounded bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  title="Zoom In"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM LEFT: Live Star Node & Telemetry Readout */}
      <div className="absolute bottom-6 left-4 sm:left-8 z-10 flex items-center gap-3 px-4 py-2 rounded-full bg-neutral-950/85 border border-white/20 backdrop-blur-xl text-[10px] sm:text-[11px] font-mono text-neutral-200 shadow-[0_8px_32px_rgba(0,0,0,0.85)] pointer-events-auto">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        {hoveredStarInfo ? (
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">{hoveredStarInfo.name}</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-300">{hoveredStarInfo.ring}</span>
            <span className="text-neutral-500 hidden sm:inline">•</span>
            <span className="text-emerald-400 hidden sm:inline">{hoveredStarInfo.frequency} Hz</span>
            <span className="text-neutral-500 hidden sm:inline">•</span>
            <span className="text-neutral-400 hidden sm:inline">{hoveredStarInfo.azimuth}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-neutral-400">
            <Radio className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="truncate">DRAG TO ORBIT IN 3D • CLICK TO EMIT SYNAPTIC WAVE</span>
          </div>
        )}
      </div>

      {/* BOTTOM RIGHT: Status Indicator */}
      <div className="absolute bottom-6 right-4 sm:right-8 z-10 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950/80 border border-white/15 backdrop-blur-md text-[10px] font-mono text-neutral-300 shadow-[0_4px_20px_rgba(0,0,0,0.6)] pointer-events-none">
        <Compass className="w-3.5 h-3.5 text-neutral-400" />
        <span>CONCENTRIC ORBITS</span>
      </div>
    </div>
  );
};
