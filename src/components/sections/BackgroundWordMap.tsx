import { useRef, useEffect } from 'react';
import { concepts, type Concept } from '../../data/concepts';

interface Props {
  onWordClick: (concept: Concept) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  concept: Concept;
  alpha: number;
  targetAlpha: number;
  glow: number;
}

export function BackgroundWordMap({ onWordClick }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      // Re-randomize positions within the canvas bounds on resize
      particlesRef.current = concepts.map(concept => ({
        x: 10 + Math.random() * (canvas.width - 20),
        y: 10 + Math.random() * (canvas.height - 20),
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        concept,
        alpha: Math.random() * 0.3 + 0.35,
        targetAlpha: 0.65,
        glow: 0,
      }));
    };

    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      const { x: mx, y: my } = mouseRef.current;

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        // Move
        p1.x += p1.vx;
        p1.y += p1.vy;
        // Bounce
        if (p1.x < 10 || p1.x > canvas.width - 10) p1.vx *= -1;
        if (p1.y < 10 || p1.y > canvas.height - 10) p1.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(196,69,52,${0.28 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw words
      particles.forEach(p => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hovered = dist < 60;

        p.targetAlpha = hovered ? 1.0 : 0.55;
        p.alpha += (p.targetAlpha - p.alpha) * 0.12;
        p.glow += ((hovered ? 10 : 0) - p.glow) * 0.1;

        ctx.save();
        ctx.font = `500 13px 'Inter', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (p.glow > 0.5) {
          ctx.shadowBlur = p.glow * 2;
          ctx.shadowColor = '#C44534';
        }
        const accent = p.concept.id.charCodeAt(0) % 2 === 0;
        ctx.fillStyle = accent
          ? `rgba(196,69,52,${p.alpha})`
          : `rgba(61,53,48,${p.alpha})`;
        ctx.fillText(p.concept.word, p.x, p.y);
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  // Mouse/click handlers go directly on the canvas element
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -9999, y: -9999 };
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const hit = particlesRef.current.find(p => {
      const dx = p.x - x;
      const dy = p.y - y;
      return Math.sqrt(dx * dx + dy * dy) < 55;
    });
    if (hit) onWordClick(hit.concept);
  };

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        cursor: 'crosshair',
        display: 'block',
        zIndex: 1,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    />
  );
}
