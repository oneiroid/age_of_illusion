'use strict';

ILLUSIONS.push({
  id: 'healing-grid',
  title: 'Healing Grid',
  credit: 'Kanai, 2005 · uniformity illusion: Otten, Pinto, Paffen, Seth & Kanai, 2017',
  howto: 'Press Start, look at the dot in the middle and keep your eyes on it for 20–40 seconds. Do not glance at the edges.',
  expect: 'At first the crosses towards the edges are plainly scattered and tilted. After some seconds the disorder fades and the whole grid looks as neat as the middle. One glance away brings the mess back at once. With Discs on, the same happens to size: the uneven discs towards the edges take on the size of the even ones in the middle.',
  why: [
    'Away from the centre of gaze, vision is coarse. Receptors and ganglion cells are sparse, and neighbouring shapes crowd into each other, so orientation, position and size there are known only roughly.',
    'Where the evidence is weak, the brain fills it in from the most reliable evidence it has: the sharp detail at the centre of gaze. Given time, the uncertain periphery is replaced by a copy of the centre. Otten and colleagues (2017) measured this for size, orientation, density and brightness and called it the uniformity illusion.',
    'Holding the eyes still adds Troxler fading: unchanging signals in the periphery weaken over seconds, which lets the reconstruction take over. Each eye movement refreshes them, and the irregularity comes back.',
  ],
  ru: {
    title: 'Заживающая решётка',
    credit: 'Kanai, 2005 · иллюзия однородности: Otten, Pinto, Paffen, Seth & Kanai, 2017',
    howto: 'Нажмите «Начать», смотрите на точку в середине и не отводите от неё глаз 20–40 секунд. Не поглядывайте на края.',
    expect: 'Сначала крестики ближе к краям явно разбросаны и наклонены. Через несколько секунд беспорядок пропадает, и вся решётка выглядит такой же ровной, как середина. Один взгляд в сторону — и беспорядок сразу возвращается. С включёнными «Кружками» то же происходит с размером: неровные кружки у краёв принимают размер ровных в середине.',
    why: [
      'Вне центра взгляда зрение грубое. Рецепторов и ганглиозных клеток там мало, соседние фигуры налезают друг на друга, и наклон, положение и размер известны лишь приблизительно.',
      'Где сведения слабые, мозг дополняет их самыми надёжными, какие у него есть: чёткими деталями в центре взгляда. Со временем неуверенная периферия заменяется копией центра. Otten с коллегами (2017) измерили это для размера, наклона, плотности и яркости и назвали иллюзией однородности.',
      'Неподвижный взгляд добавляет угасание Трокслера: неизменные сигналы на периферии за секунды слабеют, и восстановленная картина берёт верх. Каждое движение глаз освежает их, и беспорядок возвращается.',
    ],
  },

  mount(stage, controls) {
    let disorder = 0.6;    // 0–1
    let centre = 0.22;     // radius of the regular region, in units of the short stage side
    let discs = false;
    let seed = 1;
    const HOLD = 30;       // seconds the progress bar takes to fill
    let since = performance.now();
    let V = null;

    const gate = addStart(stage, controls, {
      steps: () => [
        tr('Look at the red dot in the middle. Do not glance at the edges.', 'Смотрите на красную точку в середине. Не поглядывайте на края.'),
        tr(`Keep your eyes on it for 20–40 seconds. The bar at the bottom fills in ${HOLD} seconds.`,
           `Не отводите от неё глаз 20–40 секунд. Полоска внизу заполняется за ${HOLD} секунд.`),
        tr('Without moving your eyes, watch the grid near the edges.', 'Не двигая глазами, следите за решёткой у краёв.'),
        tr('The grid stays until you press Stop.', 'Решётка остаётся, пока вы не нажмёте «Стоп».'),
      ],
      pause: false,
      onStart: () => { since = performance.now(); draw(); },
    });
    const view = createCanvas(stage, draw);
    const lamp = cssVar('--lamp');
    const changed = () => { since = performance.now(); draw(); };

    addSlider(controls, {
      label: tr('Disorder', 'Беспорядок'), min: 0, max: 100, value: disorder * 100, format: v => v + ' %',
      onInput: v => { disorder = v / 100; changed(); },
    });
    addSlider(controls, {
      label: tr('Regular centre', 'Ровная середина'), min: 0.08, max: 0.4, step: 0.01, value: centre,
      format: v => Math.round(v * 100) + ' %', onInput: v => { centre = v; changed(); },
    });
    addToggle(controls, { label: tr('Discs', 'Кружки'), value: discs, onChange: v => { discs = v; changed(); } });
    addButton(controls, { label: tr('New pattern', 'Новый узор'), onClick: () => { seed++; changed(); } });

    // Progress bar along the bottom edge, drawn over the grid.
    const timer = setInterval(() => {
      if (!V || !gate.running) return;
      const frac = Math.min(1, (performance.now() - since) / 1000 / HOLD);
      V.ctx.fillStyle = lamp;
      V.ctx.fillRect(0, V.h - 3, V.w * frac, 3);
    }, 250);

    // Called by the canvas on resize (with the view) and by the controls (without).
    function draw(v) {
      if (v) V = v;
      if (!V) return;
      const { ctx, w, h } = V;
      const S = Math.min(w, h);
      const step = Math.max(18, S / 22);
      const cx = w / 2, cy = h / 2;
      const rand = rng(seed * 7919);

      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = '#111';
      ctx.lineWidth = Math.max(2, step * 0.13);
      ctx.lineCap = 'round';

      const nx = Math.ceil(w / step / 2) + 1, ny = Math.ceil(h / step / 2) + 1;
      for (let j = -ny; j <= ny; j++) {
        for (let i = -nx; i <= nx; i++) {
          const x0 = cx + i * step, y0 = cy + j * step;
          // Disorder ramps up over one grid step past the regular centre.
          const e = Math.hypot(x0 - cx, y0 - cy) / S;
          const k = disorder * Math.min(1, Math.max(0, (e - centre) / 0.06));
          const a = rand(), b = rand(), c = rand();
          const x = x0 + (a - 0.5) * step * 0.6 * k;
          const y = y0 + (b - 0.5) * step * 0.6 * k;
          if (discs) {
            const r = step * 0.24 * (1 + (c - 0.5) * 1.4 * k);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const arm = step * 0.4;
            const rot = (c - 0.5) * (Math.PI / 2) * k;
            const cos = Math.cos(rot) * arm, sin = Math.sin(rot) * arm;
            ctx.beginPath();
            ctx.moveTo(x - cos, y - sin); ctx.lineTo(x + cos, y + sin);
            ctx.moveTo(x + sin, y - cos); ctx.lineTo(x - sin, y + cos);
            ctx.stroke();
          }
        }
      }

      // Fixation dot
      ctx.fillStyle = '#ff2a2a';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, step * 0.18), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    return () => { clearInterval(timer); gate.remove(); view.destroy(); };
  },
});
