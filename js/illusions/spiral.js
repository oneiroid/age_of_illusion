'use strict';

ILLUSIONS.push({
  id: 'spiral-aftereffect',
  title: 'Spiral Aftereffect',
  credit: 'Motion aftereffect — Addams 1834 (waterfall), Plateau 1850 (spiral)',
  howto: 'Press Start and keep your eyes on the red dot while the spiral turns. When it stops, keep looking at the dot. Then look at your hand or someone’s face.',
  expect: 'The stopped pattern appears to flow in the opposite direction — shrinking where the spiral seemed to expand — while clearly staying in place. The same drift shows on whatever you look at next, for several seconds. Longer adaptation gives a longer aftereffect. Stone texture test replaces the frozen spiral with a texture that never moved.',
  why: [
    'Motion is encoded by populations of direction-selective neurons (in V1 and area MT). Stationary scenes produce a balanced response across neurons tuned to opposite directions, which is read as “no motion”.',
    'Thirty seconds of expansion fatigues the neurons tuned to expansion. When the motion stops, their opposite-tuned counterparts briefly dominate, and the imbalance is read as contraction.',
    'The aftereffect contains motion without any change in position: things appear to move, yet nothing goes anywhere. This shows that motion is signalled by dedicated detectors rather than computed from tracked positions.',
  ],
  ru: {
    title: 'Спиральное последействие',
    credit: 'Последействие движения — Addams 1834 (водопад), Plateau 1850 (спираль)',
    howto: 'Нажмите «Начать» и смотрите на красную точку, пока спираль вращается. Когда она остановится, продолжайте смотреть на точку. Затем посмотрите на свою руку или чьё-нибудь лицо.',
    expect: 'Остановившийся узор кажется текущим в обратную сторону — сжимается там, где спираль будто расширялась, — хотя явно остаётся на месте. Тот же дрейф виден на всём, на что вы посмотрите дальше, несколько секунд. Чем дольше адаптация, тем дольше последействие. «Тест на камне» заменяет застывшую спираль текстурой, которая никогда не двигалась.',
    why: [
      'Движение кодируется популяциями нейронов, избирательных к направлению (в V1 и области MT). Неподвижная сцена вызывает сбалансированный ответ нейронов, настроенных на противоположные направления, и это считывается как «движения нет».',
      'Тридцать секунд расширения утомляют нейроны, настроенные на расширение. Когда движение останавливается, ненадолго преобладают их противоположно настроенные партнёры, и этот дисбаланс считывается как сжатие.',
      'В последействии есть движение без изменения положения: всё кажется движущимся, но никуда не сдвигается. Это показывает, что движение сигнализируют специальные детекторы, а не вычисление по отслеживаемым положениям.',
    ],
  },

  mount(stage, controls) {
    const TEST = 10;                      // seconds
    const OMEGA = Math.PI * 0.8;          // spiral rotation, rad/s (0.4 rev/s)
    let adapt = 10;                       // seconds; a clear aftereffect needs about this much
    let stone = false;

    let size, spiral, texture;
    let elapsed = 0, angle = 0;

    addSlider(controls, {
      label: tr('Adaptation', 'Адаптация'), min: 5, max: 30, value: adapt,
      format: v => tr(`${v} s`, `${v} с`), onInput: v => { adapt = v; },
    });
    addToggle(controls, { label: tr('Stone texture test', 'Тест на камне'), value: stone, onChange: v => { stone = v; } });

    const gate = addStart(stage, controls, {
      steps: () => [
        tr(`Look at the red dot. The spiral turns for ${adapt} seconds.`, `Смотрите на красную точку. Спираль вращается ${adapt} секунд.`),
        tr('It stops. Keep looking at the dot and watch the pattern.', 'Она останавливается. Продолжайте смотреть на точку и следите за узором.'),
        tr('Then look at your hand.', 'Затем посмотрите на свою руку.'),
        tr('This repeats until you press Stop.', 'Это повторяется, пока вы не нажмёте «Стоп».'),
      ],
      onStart: () => { elapsed = 0; },
    });

    const view = createCanvas(stage, v => {
      size = Math.floor(Math.min(v.w, v.h) * 0.86);
      const px = Math.round(size * v.dpr);
      spiral = renderSpiral(px);
      texture = renderTexture(px);
    });
    const lamp = cssVar('--lamp');

    const stop = animate((t, dt) => {
      if (!gate.running || gate.paused) return;
      const { ctx, w, h } = view;
      const cx = w / 2, cy = h / 2;
      elapsed += dt;
      const tc = elapsed % (adapt + TEST);
      const adapting = tc < adapt;
      if (adapting) angle += OMEGA * dt;

      ctx.fillStyle = '#141414';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(cx, cy);
      if (adapting || !stone) {
        ctx.rotate(angle);
        ctx.drawImage(spiral, -size / 2, -size / 2, size, size);
      } else {
        ctx.drawImage(texture, -size / 2, -size / 2, size, size);
      }
      ctx.restore();

      // Fixation dot
      ctx.fillStyle = '#ff2a2a';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(5, size * 0.012), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Progress arc around the pattern
      const frac = adapting ? tc / adapt : (tc - adapt) / TEST;
      ctx.strokeStyle = adapting ? 'rgba(255,255,255,0.35)' : lamp;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2 + 8, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2);
      ctx.stroke();
    });

    return () => { stop(); gate.remove(); view.destroy(); };

    // Four-armed Archimedean spiral, anti-aliased per pixel, circular.
    function renderSpiral(px) {
      const c = document.createElement('canvas');
      c.width = c.height = px;
      const g = c.getContext('2d');
      const img = g.createImageData(px, px);
      const d = img.data;
      const R = px / 2;
      const ARMS = 4, TURNS = 5;
      const kR = (2 * Math.PI * TURNS) / R;
      for (let y = 0; y < px; y++) {
        const dy = y + 0.5 - R;
        for (let x = 0; x < px; x++) {
          const dx = x + 0.5 - R;
          const r = Math.sqrt(dx * dx + dy * dy);
          const i = (y * px + x) * 4;
          if (r > R) { d[i + 3] = 0; continue; }
          const phase = ARMS * Math.atan2(dy, dx) + kR * r;
          // Phase change per pixel ≈ gradient magnitude; use it to soften the edge to ~1px.
          const grad = Math.hypot(ARMS / Math.max(r, 1e-3), kR);
          const s = Math.max(-1, Math.min(1, Math.sin(phase) / Math.min(grad, 1)));
          const v = 128 + 110 * s;
          d[i] = d[i + 1] = d[i + 2] = v;
          d[i + 3] = 255 * Math.min(1, R - r);
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }

    // Stationary "stone" texture: layered random blobs, clipped to a circle.
    function renderTexture(px) {
      const c = document.createElement('canvas');
      c.width = c.height = px;
      const g = c.getContext('2d');
      const rand = rng(7);
      g.beginPath();
      g.arc(px / 2, px / 2, px / 2, 0, Math.PI * 2);
      g.clip();
      g.fillStyle = '#7a7670';
      g.fillRect(0, 0, px, px);
      const layers = [[160, 0.03, 0.07], [1400, 0.01, 0.022], [7000, 0.003, 0.008]];
      for (const [count, rMin, rMax] of layers) {
        for (let k = 0; k < count; k++) {
          const r = px * (rMin + (rMax - rMin) * rand());
          const l = Math.round(35 + 190 * rand());
          g.fillStyle = `rgb(${l},${Math.round(l * 0.97)},${Math.round(l * 0.92)})`;
          g.beginPath();
          g.ellipse(px * rand(), px * rand(), r, r * (0.55 + 0.45 * rand()), rand() * Math.PI, 0, Math.PI * 2);
          g.fill();
        }
      }
      return c;
    }
  },
});
