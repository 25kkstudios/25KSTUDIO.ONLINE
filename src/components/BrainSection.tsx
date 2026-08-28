import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAIN_NODES } from '../data/content';
import { BrainNode } from '../types';
import { OSProductName } from './OSRedirectFeedbackModal';
import {
  ArrowUpRight,
  Sparkles,
  RefreshCw,
  Move,
  Activity,
  Zap,
  Layers,
  Compass,
  Cpu,
  Radio,
  Sliders,
  ShieldCheck,
} from 'lucide-react';

interface BrainSectionProps {
  onOpenOSModal?: (productName: OSProductName) => void;
  onOpenWaitlistModal?: (productName: string) => void;
  onOpenLifeOSModal?: () => void;
}

interface NeuralVertex {
  ox: number;
  oy: number;
  oz: number;
  hemisphere: -1 | 1 | 0; // -1: Left, 1: Right, 0: Central/Stem/Core
  region: 'frontal' | 'parietal' | 'occipital' | 'temporal' | 'cerebellum' | 'stem' | 'orb_core';
  phase: number;
  pulseSpeed: number;
  radius: number;
  brightness: number;
}

interface SynapticPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  brightness: number;
  isCoreWave?: boolean;
}

type CorticalLobeFilter = 'all' | 'frontal' | 'temporal' | 'parietal' | 'core';

export const BrainSection: React.FC<BrainSectionProps> = ({
  onOpenOSModal,
  onOpenWaitlistModal,
  onOpenLifeOSModal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const eegCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hoveredNode, setHoveredNode] = useState<BrainNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<BrainNode>(BRAIN_NODES[0]); // Default LifeOS
  const [isRotating, setIsRotating] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CorticalLobeFilter>('all');
  const [synapticHz, setSynapticHz] = useState<number>(41.8);
  const [hemisphereBalance, setHemisphereBalance] = useState<{ left: number; right: number }>({
    left: 52,
    right: 48,
  });
  const [anatomicalHeading, setAnatomicalHeading] = useState<string>('ANTERIOR [FRONTAL]');

  // Rotation & Drag state refs for 60fps render loop
  const rotRef = useRef({
    rotX: 0.12,
    rotY: -0.3,
    targetRotX: 0.12,
    targetRotY: -0.3,
    velX: 0,
    velY: 0.0035,
    lastMouseX: 0,
    lastMouseY: 0,
    isMouseDown: false,
    hoveredNodeId: null as string | null,
    activeFilter: 'all' as CorticalLobeFilter,
    projectedNodes: [] as Array<{
      node: BrainNode;
      px: number;
      py: number;
      pz: number;
      scale: number;
      alpha: number;
    }>,
  });

  // Keep ref filter synchronized
  useEffect(() => {
    rotRef.current.activeFilter = activeFilter;
  }, [activeFilter]);

  const handleNodeAction = useCallback(
    (node: BrainNode) => {
      if (node.actionType === 'lifeos' || node.id === 'node-lifeos') {
        if (onOpenOSModal) {
          onOpenOSModal('LifeOS');
        } else if (onOpenLifeOSModal) {
          onOpenLifeOSModal();
        } else {
          window.open('https://lifeos.25kstudio.online', '_blank');
        }
      } else if (node.id === 'node-heartos' || node.actionType === 'heartos') {
        if (onOpenOSModal) {
          onOpenOSModal('HeartOS');
        } else if (onOpenWaitlistModal) {
          onOpenWaitlistModal('HeartOS');
        } else {
          window.open('https://heartos.25kstudio.online', '_blank');
        }
      } else {
        if (onOpenOSModal) {
          onOpenOSModal('BusinessOS');
        } else if (onOpenWaitlistModal) {
          onOpenWaitlistModal('BusinessOS');
        } else {
          window.open('https://buisos.25kstudio.online', '_blank');
        }
      }
    },
    [onOpenOSModal, onOpenWaitlistModal, onOpenLifeOSModal]
  );

  const handleResetView = () => {
    rotRef.current.targetRotX = 0.12;
    rotRef.current.targetRotY = -0.3;
    setActiveFilter('all');
    setIsRotating(true);
  };

  const handleFilterSelect = (filter: CorticalLobeFilter) => {
    setActiveFilter(filter);
    // Smoothly pivot view angle towards relevant lobe
    if (filter === 'frontal') {
      rotRef.current.targetRotX = 0.08;
      rotRef.current.targetRotY = 0; // Front view
      setSelectedNode(BRAIN_NODES[0]); // LifeOS
    } else if (filter === 'temporal') {
      rotRef.current.targetRotX = 0.15;
      rotRef.current.targetRotY = 1.45; // Left temporal view
      setSelectedNode(BRAIN_NODES[1]); // HeartOS
    } else if (filter === 'parietal') {
      rotRef.current.targetRotX = 0.25;
      rotRef.current.targetRotY = -1.35; // Right parietal view
      setSelectedNode(BRAIN_NODES[2]); // BusinessOS
    } else if (filter === 'core') {
      rotRef.current.targetRotX = 0.45;
      rotRef.current.targetRotY = 0.6; // Top-down thalamic core view
    }
  };

  // Real-time mini EEG brainwave waveform monitor
  useEffect(() => {
    const eegCanvas = eegCanvasRef.current;
    if (!eegCanvas) return;
    const ctx = eegCanvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const renderEEG = () => {
      offset += 0.08;
      const w = eegCanvas.width;
      const h = eegCanvas.height;

      ctx.clearRect(0, 0, w, h);

      // Grid guidelines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h);
      ctx.stroke();

      // Dual EEG channels (Channel 1: Emerald Gamma, Channel 2: White Alpha)
      // Channel 1: Gamma wave (40Hz high frequency)
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const t = (x + offset * 18) * 0.08;
        const spike = Math.sin(t * 3.2) * 5 + Math.cos(t * 7.1) * 3 + Math.sin(t * 14.3) * 1.5;
        const y = h / 2 - 4 + spike;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Channel 2: Alpha wave (10Hz rhythm)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const t = (x + offset * 10) * 0.04;
        const rhythm = Math.sin(t * 2.1) * 4 + Math.cos(t * 4.8) * 2;
        const y = h / 2 + 5 + rhythm;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(renderEEG);
    };

    renderEEG();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Main 3D Brain Matrix Engine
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
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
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

    // -------------------------------------------------------------
    // PROCEDURAL 3D NEURAL ANATOMY FOR "THE ORBRAIN"
    // Features distinct dual cerebral hemispheres, sulci/gyri folds,
    // cerebellum, brainstem, and an inner glowing thalamic Orb core
    // -------------------------------------------------------------
    const isMobile = width < 768;
    const vertexCount = isMobile ? 380 : 680;
    const vertices: NeuralVertex[] = [];

    // Procedural generation of organic 3D brain vertices
    for (let i = 0; i < vertexCount; i++) {
      let ox = 0;
      let oy = 0;
      let oz = 0;
      let hemisphere: NeuralVertex['hemisphere'] = 0;
      let region: NeuralVertex['region'] = 'frontal';
      let radius = 1.0 + Math.random() * 1.4;
      let brightness = 0.45 + Math.random() * 0.55;

      if (i < vertexCount * 0.7) {
        // CEREBRAL CORTEX (Left and Right Hemispheres with distinct sulci/gyri)
        const isRight = i % 2 === 0;
        hemisphere = isRight ? 1 : -1;

        // Polar angles across hemisphere
        const u = Math.random();
        const v = Math.random();
        const theta = u * Math.PI * 0.96; // 0 (top) to Pi (base)
        const phi = (v * 0.94 + 0.03) * Math.PI * (isRight ? 1 : -1);

        // Longitudinal fissure gap separating hemispheres
        const fissureGap = 16 + Math.sin(theta * 2) * 4;

        const zPos = Math.sin(phi);
        const yPos = Math.cos(theta);

        // Gyri & Sulci sinusoidal convolution harmonics
        const gyriWave1 = Math.sin(theta * 7.5) * Math.cos(phi * 5.5) * 11;
        const gyriWave2 = Math.sin(phi * 9.0 + theta * 3.0) * 7;
        const gyriWave3 = Math.cos(theta * 12.0) * 4.5;
        const gyriOffset = gyriWave1 + gyriWave2 + gyriWave3;

        // Brain dimensions: length (Z: 145), width (X: 110), height (Y: 95)
        let rx = 96 + gyriOffset;
        let ry = 82 + Math.cos(theta * 2.5) * 10 + gyriOffset * 0.7;
        let rz = 132 + Math.sin(phi * 2.0) * 18 + gyriOffset;

        // Temporal lobe bulge (lower lateral front/middle)
        if (yPos > -0.2 && yPos < 0.5 && zPos > -0.2 && zPos < 0.6) {
          rx += 14 * Math.sin((yPos + 0.2) * Math.PI);
          region = 'temporal';
        } else if (zPos > 0.3) {
          region = 'frontal';
        } else if (zPos < -0.3) {
          region = 'occipital';
        } else {
          region = 'parietal';
        }

        ox = hemisphere * (fissureGap + Math.abs(Math.sin(theta) * Math.sin(phi)) * rx * 0.78);
        oy = -14 + yPos * ry * 0.92;
        oz = zPos * rz * 0.82;
      } else if (i < vertexCount * 0.84) {
        // CEREBELLUM (Two compact, horizontally-stratified lobes under occipital)
        const isRight = i % 2 === 0;
        hemisphere = isRight ? 1 : -1;
        region = 'cerebellum';

        const u = Math.random();
        const angle = Math.random() * Math.PI * 2;
        const foliaStripes = Math.sin(angle * 14) * 3; // Laminar folia striations

        const cRadius = (22 + u * 24 + foliaStripes) * 0.75;
        ox = hemisphere * (16 + Math.cos(angle) * cRadius * 0.85);
        oy = 52 + (Math.random() - 0.5) * 26 + (Math.sin(angle) * 10);
        oz = -52 - Math.random() * 38;
        brightness = 0.5 + Math.random() * 0.45;
        radius = 0.8 + Math.random() * 1.0;
      } else if (i < vertexCount * 0.92) {
        // BRAINSTEM (Pons & Medulla extending downward centrally)
        hemisphere = 0;
        region = 'stem';
        const t = (i - vertexCount * 0.84) / (vertexCount * 0.08);

        // Tapering column
        const columnRadius = 14 * (1 - t * 0.4) + (Math.random() - 0.5) * 4;
        const stemAngle = Math.random() * Math.PI * 2;

        ox = Math.cos(stemAngle) * columnRadius * 0.7;
        oy = 32 + t * 80;
        oz = -16 + Math.sin(stemAngle) * columnRadius * 0.7;
        brightness = 0.6 + Math.random() * 0.35;
        radius = 1.0 + Math.random() * 1.1;
      } else {
        // THE ORB CORE (Central luminescent Thalamus / Core nucleus of The Orbrain)
        hemisphere = 0;
        region = 'orb_core';

        const u = Math.random();
        const v = Math.random();
        const theta = u * Math.PI;
        const phi = v * Math.PI * 2;
        const orbRadius = 24 + Math.random() * 16;

        ox = Math.sin(theta) * Math.cos(phi) * orbRadius * 0.9;
        oy = 4 + Math.cos(theta) * orbRadius * 0.7;
        oz = 2 + Math.sin(theta) * Math.sin(phi) * orbRadius * 0.9;
        brightness = 0.85 + Math.random() * 0.3;
        radius = 1.4 + Math.random() * 1.6;
      }

      vertices.push({
        ox,
        oy,
        oz,
        hemisphere,
        region,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.035,
        radius,
        brightness,
      });
    }

    // Synaptic pulses & Action potential sparks
    const pulseCount = isMobile ? 24 : 52;
    const pulses: SynapticPulse[] = [];
    for (let p = 0; p < pulseCount; p++) {
      const fromIdx = Math.floor(Math.random() * vertexCount);
      const toIdx = (fromIdx + Math.floor(Math.random() * 12) + 1) % vertexCount;
      pulses.push({
        fromIdx,
        toIdx,
        progress: Math.random(),
        speed: 0.01 + Math.random() * 0.016,
        brightness: 0.7 + Math.random() * 0.3,
        isCoreWave: p % 4 === 0,
      });
    }

    // Interactive Drag / Orbit listeners
    const canvasEl = canvas;

    const onMouseDown = (e: MouseEvent) => {
      rotRef.current.isMouseDown = true;
      rotRef.current.lastMouseX = e.clientX;
      rotRef.current.lastMouseY = e.clientY;
      setIsDragging(true);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (rotRef.current.isMouseDown) {
        const deltaX = e.clientX - rotRef.current.lastMouseX;
        const deltaY = e.clientY - rotRef.current.lastMouseY;

        rotRef.current.targetRotY += deltaX * 0.0065;
        rotRef.current.targetRotX += deltaY * 0.0065;

        // Lock vertical pitch to keep brain right-side up
        rotRef.current.targetRotX = Math.max(-0.75, Math.min(0.75, rotRef.current.targetRotX));

        rotRef.current.lastMouseX = e.clientX;
        rotRef.current.lastMouseY = e.clientY;
      } else {
        // Node hover raycast test
        let foundHover: BrainNode | null = null;
        for (const pNode of rotRef.current.projectedNodes) {
          const dist = Math.hypot(pNode.px - mouseX, pNode.py - mouseY);
          if (dist < 36) {
            foundHover = pNode.node;
            break;
          }
        }

        if (foundHover?.id !== rotRef.current.hoveredNodeId) {
          rotRef.current.hoveredNodeId = foundHover ? foundHover.id : null;
          setHoveredNode(foundHover);
        }
      }
    };

    const onMouseUp = () => {
      rotRef.current.isMouseDown = false;
      setIsDragging(false);
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      for (const pNode of rotRef.current.projectedNodes) {
        const dist = Math.hypot(pNode.px - mouseX, pNode.py - mouseY);
        if (dist < 38) {
          setSelectedNode(pNode.node);
          break;
        }
      }
    };

    // Touch Support
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        rotRef.current.isMouseDown = true;
        rotRef.current.lastMouseX = e.touches[0].clientX;
        rotRef.current.lastMouseY = e.touches[0].clientY;
        setIsDragging(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && rotRef.current.isMouseDown) {
        const deltaX = e.touches[0].clientX - rotRef.current.lastMouseX;
        const deltaY = e.touches[0].clientY - rotRef.current.lastMouseY;

        rotRef.current.targetRotY += deltaX * 0.0075;
        rotRef.current.targetRotX += deltaY * 0.0075;
        rotRef.current.targetRotX = Math.max(-0.75, Math.min(0.75, rotRef.current.targetRotX));

        rotRef.current.lastMouseX = e.touches[0].clientX;
        rotRef.current.lastMouseY = e.touches[0].clientY;
      }
    };

    const onTouchEnd = () => {
      rotRef.current.isMouseDown = false;
      setIsDragging(false);
    };

    canvasEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvasEl.addEventListener('click', onClick);

    canvasEl.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // -------------------------------------------------------------
    // 60FPS MATRIX RENDER LOOP
    // -------------------------------------------------------------
    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Inertia & Continuous Auto-Orbit
      if (isRotating && !rotRef.current.isMouseDown) {
        rotRef.current.targetRotY += 0.0024;
      }

      rotRef.current.rotX += (rotRef.current.targetRotX - rotRef.current.rotX) * 0.08;
      rotRef.current.rotY += (rotRef.current.targetRotY - rotRef.current.rotY) * 0.08;

      // Update anatomical compass heading
      if (frameCount % 10 === 0) {
        const normRotY = ((rotRef.current.rotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        let heading = 'ANTERIOR [FRONTAL]';
        if (normRotY > 0.8 && normRotY < 2.3) heading = 'SINISTER [LEFT TEMPORAL]';
        else if (normRotY >= 2.3 && normRotY < 3.9) heading = 'POSTERIOR [OCCIPITAL]';
        else if (normRotY >= 3.9 && normRotY < 5.5) heading = 'DEXTER [RIGHT PARIETAL]';
        setAnatomicalHeading(heading);

        // Fluctuate Hz slightly for realistic biological telemetry
        const newHz = +(40 + Math.sin(frameCount * 0.05) * 2.8).toFixed(1);
        setSynapticHz(newHz);

        // Update hemisphere balance
        const balanceBias = Math.sin(rotRef.current.rotY) * 6;
        setHemisphereBalance({
          left: Math.round(50 + balanceBias),
          right: Math.round(50 - balanceBias),
        });
      }

      const cosY = Math.cos(rotRef.current.rotY);
      const sinY = Math.sin(rotRef.current.rotY);
      const cosX = Math.cos(rotRef.current.rotX);
      const sinX = Math.sin(rotRef.current.rotX);

      const fov = 440;
      const centerX = width / 2;
      const centerY = height / 2 - 8;

      // 1. TRANSFORM 3D BRAIN VERTICES
      const projectedMesh: Array<{
        px: number;
        py: number;
        pz: number;
        scale: number;
        alpha: number;
        v: NeuralVertex;
        isFilteredHighlight: boolean;
      }> = [];

      const currentFilter = rotRef.current.activeFilter;
      // Organic biological respiratory breathing cycle for the entire neural mesh (~0.25 Hz rhythm)
      const globalRespiratoryBreath = Math.sin(frameCount * 0.028) * 2.8;

      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i];
        v.phase += v.pulseSpeed;
        const localBreath = Math.sin(v.phase) * (v.region === 'orb_core' ? 3.8 : 2.2);
        const totalBreath = localBreath + (v.region === 'orb_core' ? globalRespiratoryBreath * 1.5 : globalRespiratoryBreath);

        const posX = v.ox + (v.ox / 110) * totalBreath;
        const posY = v.oy + (v.oy / 110) * totalBreath;
        const posZ = v.oz + (v.oz / 110) * totalBreath;

        // 3D Matrix Rotation (Y axis orbit, X axis pitch)
        const x1 = posX * cosY + posZ * sinY;
        const z1 = -posX * sinY + posZ * cosY;

        const y2 = posY * cosX - z1 * sinX;
        const z2 = posY * sinX + z1 * cosX;

        const finalZ = z2 + 400;

        if (finalZ > 10) {
          const perspective = fov / finalZ;
          const px = centerX + x1 * perspective;
          const py = centerY + y2 * perspective;
          let depthAlpha = Math.max(0.12, Math.min(0.95, 1 - (finalZ - 210) / 460));

          // Filter highlighting
          let isHighlight = true;
          if (currentFilter === 'frontal') {
            isHighlight = v.region === 'frontal';
          } else if (currentFilter === 'temporal') {
            isHighlight = v.region === 'temporal';
          } else if (currentFilter === 'parietal') {
            isHighlight = v.region === 'parietal';
          } else if (currentFilter === 'core') {
            isHighlight = v.region === 'orb_core';
          }

          if (!isHighlight && currentFilter !== 'all') {
            depthAlpha *= 0.25;
          }

          projectedMesh.push({
            px,
            py,
            pz: finalZ,
            scale: perspective,
            alpha: depthAlpha,
            v,
            isFilteredHighlight: isHighlight,
          });
        }
      }

      // Sort back to front for depth ordering
      projectedMesh.sort((a, b) => b.pz - a.pz);

      // 2. DRAW CENTRAL ORB CORE GLOW (Thalamus luminescent nucleus)
      const coreVertices = projectedMesh.filter((p) => p.v.region === 'orb_core');
      if (coreVertices.length > 0) {
        let avgX = 0;
        let avgY = 0;
        let avgAlpha = 0;
        coreVertices.forEach((p) => {
          avgX += p.px;
          avgY += p.py;
          avgAlpha += p.alpha;
        });
        avgX /= coreVertices.length;
        avgY /= coreVertices.length;
        avgAlpha /= coreVertices.length;

        ctx.save();
        const coreGradient = ctx.createRadialGradient(avgX, avgY, 2, avgX, avgY, 70 * dpr * 0.5);
        coreGradient.addColorStop(0, `rgba(52, 211, 153, ${0.5 * avgAlpha})`);
        coreGradient.addColorStop(0.4, `rgba(16, 185, 129, ${0.2 * avgAlpha})`);
        coreGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(avgX, avgY, 70 * dpr * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. DRAW SYNAPTIC AXON PATHWAYS & CORTICAL FISSURE BRIDGES
      const maxDist = isMobile ? 42 : 58;
      ctx.save();
      for (let i = 0; i < projectedMesh.length; i += 2) {
        const p1 = projectedMesh[i];
        // Connect nearby points in same region or corpus callosum bridge
        for (let j = i + 1; j < Math.min(i + 12, projectedMesh.length); j++) {
          const p2 = projectedMesh[j];

          // Keep hemisphere separation distinct (only bridge if close or core)
          const sameHemisphere = p1.v.hemisphere === p2.v.hemisphere;
          const isInterhemisphericBridge =
            p1.v.region === 'orb_core' || p2.v.region === 'orb_core' || Math.abs(p1.v.ox - p2.v.ox) < 32;

          if (!sameHemisphere && !isInterhemisphericBridge) continue;

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const proximity = 1 - dist / maxDist;
            const isCoreConn = p1.v.region === 'orb_core' || p2.v.region === 'orb_core';
            const isFrontalHighlight =
              currentFilter === 'frontal' && (p1.v.region === 'frontal' || p2.v.region === 'frontal');
            const isTemporalHighlight =
              currentFilter === 'temporal' && (p1.v.region === 'temporal' || p2.v.region === 'temporal');

            const alpha = proximity * Math.min(p1.alpha, p2.alpha) * (isCoreConn ? 0.45 : 0.3);

            ctx.beginPath();
            if (isCoreConn || isFrontalHighlight || isTemporalHighlight) {
              ctx.strokeStyle = `rgba(52, 211, 153, ${alpha * 1.3})`;
            } else {
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            }
            ctx.lineWidth = proximity > 0.65 ? 0.9 : 0.45;
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // 4. DRAW TRAVELING ACTION POTENTIAL SYNAPTIC SPARKS
      ctx.save();
      pulses.forEach((pulse) => {
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulse.progress = 0;
          pulse.fromIdx = Math.floor(Math.random() * projectedMesh.length);
          pulse.toIdx = (pulse.fromIdx + Math.floor(Math.random() * 10) + 1) % projectedMesh.length;
        }

        const p1 = projectedMesh[pulse.fromIdx];
        const p2 = projectedMesh[pulse.toIdx];
        if (p1 && p2) {
          const curX = p1.px + (p2.px - p1.px) * pulse.progress;
          const curY = p1.py + (p2.py - p1.py) * pulse.progress;
          const dist = Math.hypot(p1.px - p2.px, p1.py - p2.py);

          if (dist < 85) {
            const isEmeraldSpark = pulse.isCoreWave || p1.v.region === 'orb_core';
            ctx.beginPath();
            ctx.arc(curX, curY, isEmeraldSpark ? 1.8 : 1.3, 0, Math.PI * 2);
            ctx.fillStyle = isEmeraldSpark
              ? `rgba(52, 211, 153, ${pulse.brightness * Math.min(p1.alpha, p2.alpha)})`
              : `rgba(255, 255, 255, ${pulse.brightness * Math.min(p1.alpha, p2.alpha)})`;
            ctx.shadowColor = isEmeraldSpark ? '#34d399' : '#ffffff';
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      });
      ctx.restore();

      // 5. DRAW NEURAL VERTICES (Brain cells / Gyri points)
      ctx.save();
      projectedMesh.forEach((p) => {
        const isCore = p.v.region === 'orb_core';
        const isSelectedLobe =
          (selectedNode.id === 'node-lifeos' && p.v.region === 'frontal') ||
          (selectedNode.id === 'node-heartos' && p.v.region === 'temporal') ||
          (selectedNode.id === 'node-businessos' && p.v.region === 'parietal');

        ctx.beginPath();
        ctx.arc(p.px, p.py, p.v.radius * p.scale * (isCore ? 1.4 : 1.1), 0, Math.PI * 2);

        if (isCore || (isSelectedLobe && p.isFilteredHighlight)) {
          ctx.fillStyle = `rgba(52, 211, 153, ${p.alpha * p.v.brightness * 0.95})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * p.v.brightness * 0.75})`;
        }
        ctx.fill();
      });
      ctx.restore();

      // 6. PROJECT & DRAW ALL NODES (LIFEOS, HEARTOS, BUSINESSOS)
      const currentProjectedNodes: Array<{
        node: BrainNode;
        px: number;
        py: number;
        pz: number;
        scale: number;
        alpha: number;
      }> = [];

      BRAIN_NODES.forEach((bNode) => {
        // Anatomical positioning for products on The Orbrain:
        // LifeOS = Frontal Pole / Executive Cortex (0, -0.2, 1.0)
        // HeartOS = Left Temporal & Limbic (-0.85, 0.1, 0.1)
        // BusinessOS = Right Parietal / Processing (0.85, -0.15, -0.2)
        const brainScale = 145;
        const posX = bNode.x * brainScale;
        const posY = bNode.y * brainScale;
        const posZ = bNode.z * brainScale;

        // 3D Rotation
        const x1 = posX * cosY + posZ * sinY;
        const z1 = -posX * sinY + posZ * cosY;

        const y2 = posY * cosX - z1 * sinX;
        const z2 = posY * sinX + z1 * cosX;

        const finalZ = z2 + 400;

        if (finalZ > 10) {
          const perspective = fov / finalZ;
          const px = centerX + x1 * perspective;
          const py = centerY + y2 * perspective;
          const depthAlpha = Math.max(0.45, Math.min(1.0, 1 - (finalZ - 210) / 460));

          currentProjectedNodes.push({
            node: bNode,
            px,
            py,
            pz: finalZ,
            scale: perspective,
            alpha: depthAlpha,
          });
        }
      });

      rotRef.current.projectedNodes = currentProjectedNodes;

      // Draw Beacons & Synaptic Tether Lines to Cortical Lobes
      ctx.save();
      currentProjectedNodes.forEach(({ node, px, py, scale, alpha }) => {
        const isSelected = selectedNode.id === node.id;
        const isHovered = hoveredNode?.id === node.id;
        const isAvailable = node.status === 'AVAILABLE';

        // Connect tether line to center of brain
        ctx.beginPath();
        ctx.strokeStyle = isAvailable
          ? `rgba(52, 211, 153, ${isSelected || isHovered ? 0.6 : 0.25 * alpha})`
          : `rgba(255, 255, 255, ${isSelected || isHovered ? 0.5 : 0.2 * alpha})`;
        ctx.lineWidth = isSelected ? 1.2 : 0.7;
        ctx.setLineDash([3, 3]);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.setLineDash([]);

        // Outer Pulsing Aura
        ctx.beginPath();
        ctx.arc(px, py, (isSelected ? 26 : 18) * scale, 0, Math.PI * 2);
        ctx.strokeStyle = isAvailable
          ? `rgba(52, 211, 153, ${isSelected || isHovered ? 0.95 : 0.5 * alpha})`
          : `rgba(255, 255, 255, ${isSelected || isHovered ? 0.85 : 0.4 * alpha})`;
        ctx.lineWidth = isSelected ? 1.5 : 1;
        ctx.stroke();

        // Pulsing Core Beacon Dot
        ctx.beginPath();
        ctx.arc(px, py, (isSelected ? 6.5 : 4.5) * scale, 0, Math.PI * 2);
        ctx.fillStyle = isAvailable ? '#34d399' : '#ffffff';
        ctx.shadowColor = isAvailable ? '#34d399' : '#ffffff';
        ctx.shadowBlur = isSelected || isHovered ? 18 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label Tag Box
        ctx.font = '600 10px monospace';
        const tagStatus = isAvailable ? 'AVAILABLE NOW' : 'COMING SOON';
        const text = `${node.label} [${tagStatus}]`;
        const textMetrics = ctx.measureText(text);
        const boxWidth = textMetrics.width + 16;
        const boxHeight = 22;
        const boxX = px + 12;
        const boxY = py - 11;

        ctx.fillStyle = isSelected
          ? '#ffffff'
          : isAvailable
          ? 'rgba(6, 40, 25, 0.94)'
          : 'rgba(12, 12, 12, 0.92)';
        ctx.strokeStyle = isSelected
          ? '#ffffff'
          : isAvailable
          ? 'rgba(52, 211, 153, 0.7)'
          : 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isSelected ? '#000000' : isAvailable ? '#6ee7b7' : '#ffffff';
        ctx.fillText(text, boxX + 8, boxY + 15);
      });
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvasEl.removeEventListener('click', onClick);

      canvasEl.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      cancelAnimationFrame(animationFrameId);
    };
  }, [isRotating, selectedNode, hoveredNode, activeFilter]);

  // Cortical Sector Tag determination
  const getCorticalSectorInfo = (node: BrainNode) => {
    if (node.id === 'node-lifeos') {
      return {
        sector: 'SECTOR 01 // FRONTAL EXECUTIVE CORTEX',
        lobe: 'Frontal Pole & Prefrontal Hub',
        metricName: 'Cognitive Signal',
        metricVal: '99.4%',
      };
    }
    if (node.id === 'node-heartos') {
      return {
        sector: 'THE CORE // HEART OF ALL OS PRODUCTS',
        lobe: 'All-In-One Master Engine (LifeOS + BusinessOS + Trackers + Planners + Finance)',
        metricName: 'System Integration',
        metricVal: '100% UNIFIED',
      };
    }
    return {
      sector: 'SECTOR 03 // PARIETAL OPERATIONS CORTEX',
      lobe: 'System Automation & Scalability',
      metricName: 'Throughput Multiplier',
      metricVal: '10x',
    };
  };

  const sectorInfo = getCorticalSectorInfo(selectedNode);

  return (
    <section
      id="orbrain"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-6xl mx-auto z-10 overflow-hidden"
    >
      {/* Invisible anchor for backward compatibility */}
      <div id="brain" className="absolute -top-20" />

      {/* ------------------------------------------------------------- */}
      {/* AMBIENT LIVING NEURAL AURA BREATHING PULSES (Framer Motion)    */}
      {/* ------------------------------------------------------------- */}
      {/* Deep Emerald Core Breathing Atmosphere */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.92, 1.15, 0.92],
          opacity: [0.15, 0.38, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[550px] sm:h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18),transparent_65%)] blur-3xl -z-10"
      />

      {/* Synchronized Cool White Biological Shimmer Halo */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1.12, 0.94, 1.12],
          opacity: [0.08, 0.22, 0.08],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.8,
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[650px] h-[400px] sm:h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_60%)] blur-2xl -z-10"
      />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-12 relative">
        <motion.div
          animate={{
            boxShadow: [
              '0 0 0 0px rgba(52, 211, 153, 0)',
              '0 0 16px 2px rgba(52, 211, 153, 0.18)',
              '0 0 0 0px rgba(52, 211, 153, 0)',
            ],
            borderColor: [
              'rgba(255, 255, 255, 0.1)',
              'rgba(52, 211, 153, 0.35)',
              'rgba(255, 255, 255, 0.1)',
            ],
          }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-5 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <motion.span
              animate={{
                scale: [1, 2.2, 1],
                opacity: [0.7, 0, 0.7],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
            />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          THE ORBRAIN // NEURAL ARCHITECTURE
        </motion.div>

        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          The Orbrain.
        </h2>

        <p className="mt-4 text-neutral-400 text-sm sm:text-base max-w-lg font-light leading-relaxed">
          Interactive neural architecture mapping 25KSTUDIOS products, cognitive frameworks, and operating engines. Orbit to explore active systems and upcoming releases.
        </p>
      </div>

      {/* Main Interactive Brain Command Stage with Living Border Aura */}
      <div className="relative group">
        {/* Outer Living Harmonic Border Pulse */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.25, 0.65, 0.25],
            scale: [0.998, 1.006, 0.998],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute -inset-0.5 rounded-[26px] bg-gradient-to-b from-emerald-500/20 via-white/5 to-emerald-500/10 blur-[1px] -z-10"
        />

        <div
          ref={containerRef}
          className="relative rounded-3xl bg-[#070707] border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
        >
          {/* Top HUD Instrumentation Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 border-b border-white/[0.08] bg-[#0c0c0c]/80 backdrop-blur-xl text-xs font-mono">
            {/* Left: System Status & Diagnostic Hz */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <motion.span
                    animate={{
                      scale: [1, 2.5, 1],
                      opacity: [0.8, 0, 0.8],
                    }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                  />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="font-bold text-white tracking-wider">THE ORBRAIN</span>
              </div>

              <div className="hidden sm:flex items-center gap-2 border-l border-white/10 pl-3 text-[11px] text-neutral-400">
                <Radio className="w-3 h-3 text-emerald-400" />
                <span>FREQ: <strong className="text-white font-mono">{synapticHz} Hz</strong> GAMMA</span>
              </div>

              <div className="hidden lg:flex items-center gap-1.5 border-l border-white/10 pl-3 text-[11px] text-neutral-400">
                <Compass className="w-3 h-3 text-white/70" />
                <span>ORIENTATION: <strong className="text-neutral-200">{anatomicalHeading}</strong></span>
              </div>
            </div>

            {/* Right: Controls & Orbit Lock */}
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-1.5 text-[10px] text-neutral-400 pr-1">
                <Move className="w-3 h-3 text-white/50" />
                <span>DRAG TO ORBIT</span>
              </div>

              <button
                onClick={handleResetView}
                title="Reset brain orientation"
                className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-neutral-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer text-[11px]"
              >
                <span>RESET</span>
              </button>

              <button
                onClick={() => setIsRotating(!isRotating)}
                className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-[11px]"
              >
                <RefreshCw className={`w-3 h-3 ${isRotating ? 'animate-spin' : ''}`} />
                <span>ORBIT: {isRotating ? 'AUTO' : 'MANUAL'}</span>
              </button>
            </div>
          </div>

          {/* Cortical Lobe Selector Tabs (Brain Anatomy Filtering) */}
          <div className="relative z-20 px-4 sm:px-6 py-2 border-b border-white/[0.06] bg-[#090909]/60 backdrop-blur-md flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
            <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-mono">
              <span className="text-neutral-400 uppercase text-[10px] mr-1 hidden sm:inline">LOBES:</span>
              {[
                { id: 'all', label: 'FULL ORBRAIN' },
                { id: 'frontal', label: 'FRONTAL // LIFEOS' },
                { id: 'temporal', label: 'TEMPORAL // HEARTOS' },
                { id: 'parietal', label: 'PARIETAL // BUSINESSOS' },
                { id: 'core', label: 'THALAMIC CORE' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleFilterSelect(tab.id as CorticalLobeFilter)}
                  className={`px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                    activeFilter === tab.id
                      ? 'bg-white text-black font-bold border-white shadow-sm'
                      : 'bg-white/[0.03] text-neutral-400 hover:text-white border-white/10 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Real-time Hemisphere Balance Diagnostic Gauge */}
            <div className="hidden md:flex items-center gap-3 shrink-0 text-[10px] font-mono text-neutral-400 pl-4 border-l border-white/10">
              <span>L: {hemisphereBalance.left}%</span>
              <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-400 h-full transition-all duration-300"
                  style={{ width: `${hemisphereBalance.left}%` }}
                />
                <div
                  className="bg-white/60 h-full transition-all duration-300"
                  style={{ width: `${hemisphereBalance.right}%` }}
                />
              </div>
              <span>R: {hemisphereBalance.right}%</span>
            </div>
          </div>

          {/* 3D Canvas Stage with Concentric Living Breathing Rings */}
          <div className="relative flex-grow min-h-[440px] sm:min-h-[500px]">
            {/* Concentric Bio-Harmonic Breathing Pulse Rings (Behind 3D Canvas) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden -z-0">
              {/* Ring 1 - Deep Core Emerald Breath */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [0.82, 1.18, 0.82],
                  opacity: [0.18, 0.42, 0.18],
                }}
                transition={{
                  duration: 5.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border border-emerald-500/25 bg-[radial-gradient(circle,rgba(52,211,153,0.08)_0%,transparent_70%)]"
              />

              {/* Ring 2 - Outer Secondary Harmonic Wave */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [1.14, 0.88, 1.14],
                  opacity: [0.08, 0.24, 0.08],
                }}
                transition={{
                  duration: 7.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                className="absolute w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full border border-white/[0.08] bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_65%)]"
              />

              {/* Ring 3 - Faint Sub-bass Atmospheric Wave */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [0.95, 1.08, 0.95],
                  opacity: [0.04, 0.14, 0.04],
                }}
                transition={{
                  duration: 9.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1.2,
                }}
                className="absolute w-[560px] h-[560px] sm:w-[740px] sm:h-[740px] rounded-full border border-emerald-400/[0.08]"
              />
            </div>

            <canvas
              ref={canvasRef}
              className={`w-full h-full block select-none relative z-10 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              aria-label="The Orbrain: Interactive 3D Neural Architecture"
            />

            {/* Real-time Synaptic EEG Waveform Scope (Corner Visualizer) */}
            <motion.div
              animate={{
                borderColor: [
                  'rgba(255, 255, 255, 0.1)',
                  'rgba(52, 211, 153, 0.3)',
                  'rgba(255, 255, 255, 0.1)',
                ],
                boxShadow: [
                  '0 0 0 0px rgba(52, 211, 153, 0)',
                  '0 0 12px 1px rgba(52, 211, 153, 0.15)',
                  '0 0 0 0px rgba(52, 211, 153, 0)',
                ],
              }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-4 left-4 z-20 pointer-events-none hidden sm:flex flex-col gap-1 p-2.5 rounded-xl bg-black/70 border backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-4 text-[9px] font-mono text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <motion.span
                    animate={{
                      scale: [1, 1.4, 1],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                  <span className="text-white font-semibold">SYNAPSE OSCILLATION</span>
                </div>
                <span className="text-emerald-400 font-mono">LIVE // 40Hz</span>
              </div>
              <canvas
                ref={eegCanvasRef}
                width={140}
                height={32}
                className="w-[140px] h-[32px] block rounded opacity-90"
              />
            </motion.div>

            {/* Floating Product Preview Card */}
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md z-30 pointer-events-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="relative rounded-2xl bg-[#0c0c0c]/95 border border-white/20 p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4 overflow-hidden"
                >
                  {/* Subtle breathing accent glow inside card header */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      opacity: [0.1, 0.35, 0.1],
                      scale: [0.95, 1.05, 0.95],
                    }}
                    transition={{
                      duration: 4.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl -z-0"
                  />

                  {/* Cortical Sector Header */}
                  <div className="flex items-center justify-between text-[10px] font-mono border-b border-white/10 pb-2.5 relative z-10">
                    <span className="text-neutral-400 uppercase tracking-wider">{sectorInfo.sector}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono tracking-wider uppercase border ${
                        selectedNode.status === 'AVAILABLE'
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                          : 'bg-white/[0.05] text-neutral-300 border-white/15'
                      }`}
                    >
                      {selectedNode.status === 'AVAILABLE' && (
                        <motion.span
                          animate={{
                            scale: [1, 1.6, 1],
                            opacity: [0.6, 1, 0.6],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        />
                      )}
                      {selectedNode.status === 'AVAILABLE' ? 'AVAILABLE NOW' : 'COMING SOON'}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                        {selectedNode.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                      {selectedNode.description}
                    </p>
                  </div>

                  {/* Neural Telemetry Diagnostic Strip */}
                  <div className="relative z-10 grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] font-mono">
                    <div>
                      <span className="text-neutral-500 block text-[9px] uppercase">LOBE ARCHITECTURE</span>
                      <span className="text-white font-medium truncate block">{sectorInfo.lobe}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[9px] uppercase">{sectorInfo.metricName}</span>
                      <motion.span
                        animate={{
                          opacity: [0.8, 1, 0.8],
                        }}
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="text-emerald-400 font-bold block"
                      >
                        {sectorInfo.metricVal}
                      </motion.span>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-1 flex items-center gap-3 relative z-10">
                    <button
                      onClick={() => handleNodeAction(selectedNode)}
                      id="brain-node-cta-btn"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
                    >
                      <span>
                        {selectedNode.id === 'node-lifeos'
                          ? 'OPEN LIFEOS // lifeos.25kstudio.online'
                          : selectedNode.id === 'node-heartos'
                          ? 'OPEN HEARTOS // heartos.25kstudio.online'
                          : 'OPEN BUSINESSOS // buisos.25kstudio.online'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick Node Switcher (Top Right on Canvas) */}
            <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-20">
              {BRAIN_NODES.map((node) => (
                <button
                  key={node.id}
                  onClick={() => {
                    setSelectedNode(node);
                    if (node.id === 'node-lifeos') setActiveFilter('frontal');
                    else if (node.id === 'node-heartos') setActiveFilter('temporal');
                    else if (node.id === 'node-businessos') setActiveFilter('parietal');
                  }}
                  className={`py-1.5 px-3 rounded-lg text-[11px] font-mono tracking-wider text-right transition-all cursor-pointer ${
                    selectedNode.id === node.id
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'bg-black/60 text-neutral-400 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {node.label} // {node.status === 'AVAILABLE' ? 'AVAILABLE NOW' : 'COMING SOON'}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Neural Matrix Telemetry Footer */}
          <div className="px-4 sm:px-6 py-2.5 border-t border-white/[0.06] bg-[#070707] flex flex-wrap items-center justify-between text-[10px] font-mono text-neutral-500 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-neutral-400">
                <Cpu className="w-3 h-3 text-emerald-400" />
                <span>COGNITIVE MATRIX: <span className="text-white">ONLINE</span></span>
              </span>
              <span className="hidden sm:inline-block">•</span>
              <span className="hidden sm:inline-block">60 FPS VECTOR SYNAPSES</span>
            </div>

            <div className="flex items-center gap-3">
              <span>AXON BRIDGES: ACTIVE</span>
              <span>•</span>
              <span className="text-neutral-300">25KSTUDIOS // SYSTEMS THAT LIBERATE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
