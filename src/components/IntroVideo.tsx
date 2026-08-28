import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { Logo } from './Logo';

interface IntroVideoProps {
  onComplete: () => void;
  forcePlay?: boolean;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete, forcePlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Lock body scroll while intro is playing
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Try to play video when mounted
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // If autoplay fails, ensure muted and retry
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => {
            setVideoError(true);
          });
        }
      });
    }
  }, []);

  const handleSkip = () => {
    setIsPlaying(false);
    sessionStorage.setItem('25k_intro_viewed', 'true');
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    sessionStorage.setItem('25k_intro_viewed', 'true');
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  // High-fidelity fallback canvas animation if video file is not yet on disk or loading
  useEffect(() => {
    if (!videoError) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const startTime = performance.now();
    const totalDuration = 7000; // 7 seconds matching the authentic 25K intro video length

    // Particle streaks for Phase 1 & 2
    const streakCount = 140;
    const streaks = Array.from({ length: streakCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 200 + Math.random() * 600,
      speed: 3 + Math.random() * 7,
      len: 20 + Math.random() * 80,
      alpha: 0.3 + Math.random() * 0.7,
      size: 0.8 + Math.random() * 1.5,
    }));

    // Orbiting cosmic galaxy ring particles for Phase 3
    const ringParticleCount = 280;
    const ringParticles = Array.from({ length: ringParticleCount }, (_, i) => ({
      angle: (i / ringParticleCount) * Math.PI * 2,
      radiusX: 210 + (Math.random() - 0.5) * 45,
      radiusY: 55 + (Math.random() - 0.5) * 20,
      tilt: -0.22,
      speed: 0.008 + Math.random() * 0.012,
      alpha: 0.3 + Math.random() * 0.7,
      size: 0.7 + Math.random() * 1.8,
    }));

    const render = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);
      setProgress(t * 100);

      if (elapsed >= totalDuration) {
        handleVideoEnded();
        return;
      }

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Phase 1: Convergent light streaks (0 to 3.5s)
      if (t < 0.6) {
        const phase1T = t / 0.6;
        ctx.save();
        streaks.forEach((s) => {
          s.dist -= s.speed * (1 + phase1T * 2.5);
          if (s.dist < 10) s.dist = 400 + Math.random() * 400;

          const startX = cx + Math.cos(s.angle) * s.dist;
          const startY = cy + Math.sin(s.angle) * s.dist * 0.6;
          const endX = cx + Math.cos(s.angle) * (s.dist + s.len);
          const endY = cy + Math.sin(s.angle) * (s.dist + s.len) * 0.6;

          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(endX, endY);
          ctx.strokeStyle = `rgba(255, 255, 255, ${s.alpha * (1 - phase1T * 0.5)})`;
          ctx.lineWidth = s.size;
          ctx.stroke();
        });
        ctx.restore();
      }

      // Phase 2 & 3: Cosmic orbital particle ring around 25K emblem (2.5s to 7s)
      if (t > 0.25) {
        const ringAlpha = Math.min((t - 0.25) / 0.25, 1);
        ctx.save();
        ringParticles.forEach((p) => {
          p.angle += p.speed;
          const cosA = Math.cos(p.angle);
          const sinA = Math.sin(p.angle);

          const rx = cosA * p.radiusX;
          const ry = sinA * p.radiusY;

          // Apply slight isometric tilt
          const finalX = cx + rx * Math.cos(p.tilt) - ry * Math.sin(p.tilt);
          const finalY = cy + rx * Math.sin(p.tilt) + ry * Math.cos(p.tilt);

          const depthAlpha = (sinA + 1.2) / 2.2;
          ctx.beginPath();
          ctx.arc(finalX, finalY, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * ringAlpha * depthAlpha})`;
          ctx.fill();
        });
        ctx.restore();
      }

      // Phase 3: Central Brand Formation (3.0s to 7s)
      if (t > 0.35) {
        const logoAlpha = Math.min((t - 0.35) / 0.25, 1);
        ctx.save();
        ctx.globalAlpha = logoAlpha;
        // Central glowing aura
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 180);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 180, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, [videoError]);

  return (
    <AnimatePresence>
      {isPlaying && (
        <motion.div
          key="25k-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden select-none cursor-default"
        >
          {/* Main Fullscreen Video Element */}
          {!videoError ? (
            <video
              ref={videoRef}
              playsInline
              autoPlay
              muted={isMuted}
              preload="auto"
              onEnded={handleVideoEnded}
              onTimeUpdate={handleTimeUpdate}
              onError={() => setVideoError(true)}
              className="w-full h-full object-contain md:object-cover bg-black"
            >
              {/* Prioritize standard intro paths in public/ */}
              <source src="/intro.mp4" type="video/mp4" />
              <source src="/brand-intro.mp4" type="video/mp4" />
              <source src="/video.mp4" type="video/mp4" />
            </video>
          ) : (
            /* Procedural 1:1 Canvas Engine if file is loading or during fallback */
            <div className="relative w-full h-full flex items-center justify-center bg-black">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
              <div className="relative z-10 flex flex-col items-center justify-center animate-fade-in pointer-events-none">
                <Logo size="hero" showText={true} showTagline={true} layout="vertical" />
              </div>
            </div>
          )}

          {/* Bottom Control Bar */}
          <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 flex items-center justify-between z-20 pointer-events-auto">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/90 text-neutral-400 hover:text-white border border-white/10 backdrop-blur-md transition-all text-xs font-mono tracking-wider cursor-pointer group"
              aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white" />
                  <span className="hidden sm:inline">MUTED // CLICK TO UNMUTE</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-white" />
                  <span className="hidden sm:inline">AUDIO ON</span>
                </>
              )}
            </button>

            {/* Progress & Skip Button */}
            <div className="flex items-center gap-4">
              {/* Micro Progress Bar */}
              <div className="hidden sm:block w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Skip Button */}
              <button
                id="skip-intro-btn"
                onClick={handleSkip}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md transition-all text-xs font-mono font-semibold tracking-widest uppercase cursor-pointer group shadow-lg"
              >
                <span>SKIP INTRO</span>
                <FastForward className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
