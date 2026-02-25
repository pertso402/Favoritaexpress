/* ═══════════════════════════════════════════
   FAVORITA EXPRESS — script.js
═══════════════════════════════════════════ */

// ── PARTICLES ──
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      hue: Math.random() > 0.5 ? 42 : 24, // yellow or orange
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 90 }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 55%, ${p.alpha})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

// ── NAV SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── REVEAL ON SCROLL ──
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // animate impact bars if inside a diag block
        const bar = entry.target.querySelector('.impact-bar');
        if (bar) {
          setTimeout(() => {
            bar.style.width = bar.dataset.width + '%';
          }, 300);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Also observe diag blocks for impact bars
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.impact-bar');
        if (bar) {
          setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 400);
        }
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll('.diag-block').forEach((el) => barObserver.observe(el));

// ── ANIMATED COUNTERS ──
function animateCounter(el, target, duration = 1800, prefix = '', suffix = '', decimals = 0) {
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4); // ease-out-quart
    const value = target * ease;
    el.textContent = prefix + (decimals > 0 ? value.toFixed(decimals) : Math.floor(value)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = prefix + (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
  }
  requestAnimationFrame(step);
}

// Observe math cards
const mathObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const decimals = Number.isInteger(target) ? 0 : 1;
        animateCounter(el, target, 1800, prefix, suffix, decimals);
        mathObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.math-value').forEach((el) => mathObserver.observe(el));

// ── SCROLL TO SECTION ──
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  }
}

// ── OPEN MEETING ──
function openMeeting() {
  window.open('https://wa.me/5544998281271?text=Oi%2C%20queria%20conversar%20mais%20sobre%20a%20apresenta%C3%A7%C3%A3o%20que%20voc%C3%AA%20fez!', '_blank');
}

// ── CHART.JS — CURRENT BREAKDOWN ──
function buildCurrentChart() {
  const canvas = document.getElementById('currentChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const data = [36000, 38500, 40200, 41000, 42000, 42588];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Faturamento Estimado (R$)',
        data: data,
        borderColor: 'rgba(255,184,0,0.9)',
        backgroundColor: (ctx2) => {
          const grad = ctx2.chart.ctx.createLinearGradient(0, 0, 0, 120);
          grad.addColorStop(0, 'rgba(255,184,0,0.2)');
          grad.addColorStop(1, 'rgba(255,184,0,0)');
          return grad;
        },
        borderWidth: 2.5,
        pointBackgroundColor: '#FFB800',
        pointBorderColor: '#0A0A0C',
        pointBorderWidth: 2,
        pointRadius: 5,
        tension: 0.4,
        fill: true,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1800, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1C1C26',
          borderColor: 'rgba(255,184,0,0.3)',
          borderWidth: 1,
          titleColor: '#FFB800',
          bodyColor: '#9090A8',
          padding: 12,
          callbacks: {
            label: (ctx2) => ` R$ ${ctx2.parsed.y.toLocaleString('pt-BR')}`,
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#9090A8', font: { size: 11 } },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: {
            color: '#9090A8',
            font: { size: 11 },
            callback: (v) => 'R$ ' + (v / 1000).toFixed(0) + 'k',
          },
          beginAtZero: false,
          min: 30000,
        }
      }
    }
  });
}

// ── CHART.JS — PROJECTION COMPARISON ──
function buildProjectionChart() {
  const canvas = document.getElementById('projChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Cenário Atual', 'Ticket +25%', 'Demanda +35%', 'Recorrência +60%', 'Cenário Otimizado'],
      datasets: [{
        label: 'Faturamento Mensal (R$)',
        data: [42588, 53235, 61200, 68140, 84672],
        backgroundColor: [
          'rgba(144,144,168,0.2)',
          'rgba(255,184,0,0.3)',
          'rgba(255,107,26,0.4)',
          'rgba(224,32,32,0.3)',
          'rgba(255,184,0,0.85)',
        ],
        borderColor: [
          'rgba(144,144,168,0.5)',
          'rgba(255,184,0,0.7)',
          'rgba(255,107,26,0.8)',
          'rgba(224,32,32,0.7)',
          '#FFB800',
        ],
        borderWidth: 1.5,
        borderRadius: 10,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 2000, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1C1C26',
          borderColor: 'rgba(255,184,0,0.3)',
          borderWidth: 1,
          titleColor: '#FFB800',
          bodyColor: '#9090A8',
          padding: 12,
          callbacks: {
            label: (ctx2) => ` R$ ${ctx2.parsed.y.toLocaleString('pt-BR')}`,
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#9090A8', font: { size: 11 } },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: {
            color: '#9090A8',
            font: { size: 11 },
            callback: (v) => 'R$ ' + (v / 1000).toFixed(0) + 'k',
          },
          beginAtZero: true,
        }
      }
    }
  });
}

// Observe chart wrappers
const chartObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.querySelector('canvas')?.id;
        if (id === 'currentChart') buildCurrentChart();
        if (id === 'projChart') buildProjectionChart();
        chartObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll('.math-chart-wrap, .proj-chart-wrap').forEach((el) => chartObserver.observe(el));

// ── INFRA CARDS STAGGERED REVEAL ──
const infraObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        infraObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('.infra-card').forEach((el) => infraObserver.observe(el));

// ── SMOOTH FIRST LOAD ──
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
});
