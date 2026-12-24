/**
 * Subtle Interactive Atmospheric Canvas & Parallax
 * Respects prefers-reduced-motion automatically.
 */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const canvas = document.getElementById('ambient-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    const COUNT = window.innerWidth < 768 ? 22 : 42;
    const pointer = { x: null, y: null };

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.6 + 0.7,
        cyan: Math.random() > 0.4
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) {
      particles.push(createParticle());
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan ? 'rgba(56, 189, 248, 0.42)' : 'rgba(139, 92, 246, 0.42)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / 130) * 0.12})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (pointer.x !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 150) * 0.18})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(frame);
    }

    window.requestAnimationFrame(frame);
  }

  // Subtle mouse parallax on desktop hero portrait
  const parallaxTargets = document.querySelectorAll('[data-parallax]');
  if (parallaxTargets.length > 0 && window.innerWidth >= 1024) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const rx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ry = (e.clientY / window.innerHeight - 0.5) * 2;
        parallaxTargets.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || '0.05') * 120;
          el.style.transform = `translate3d(${(-rx * factor).toFixed(1)}px, ${(-ry * factor).toFixed(1)}px, 0)`;
        });
      },
      { passive: true }
    );
  }
})();

