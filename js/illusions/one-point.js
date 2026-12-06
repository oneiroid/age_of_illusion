'use strict';

ILLUSIONS.push({
  id: 'one-point',
  title: 'Four Dots, One Place',
  credit: 'New design for this app, 2026 · built on the frame effect (Özkan, Anstis, ’t Hart, Wexler & Cavanagh, 2021)',
  howto: 'Watch the coloured dots that flash inside the moving frame. Click where you see each one.',
  expect: 'Four dots seem to sit at the corners of a square: red, blue, green, yellow. All four flash at the same point, the centre of the stage. Turn off Frame: one dot changes colour in place, and your click marks show how far apart you placed them. Path: line is the published two-dot version.',
  why: [
    'The frame travels around a square path at constant speed. Each time it turns a corner, a dot flashes for 50 ms at the centre of the stage. The dot never moves; only its colour differs from corner to corner.',
    'The visual system records the position of a briefly flashed object relative to the frame around it, and treats the frame as nearly stationary although it is plainly moving. At each corner the fixed point lies in a different part of the frame, so each flash is placed in a different part of a frame that is seen as standing still. With a frame moving left and right, two flashes at one location look separated by almost the full travel of the frame (Özkan et al. 2021).',
    'In ordinary viewing this rule is useful: when the eyes or the head move, the whole scene shifts on the retina, and positions judged relative to the surroundings stay stable. The square path is an extension made for this app; the published measurements are for the left-right path.',
  ],
  ru: {
    title: 'Четыре точки в одном месте',
    credit: 'Новая разработка для этого приложения, 2026 · на основе эффекта рамки (Özkan, Anstis, ’t Hart, Wexler & Cavanagh, 2021)',
    howto: 'Смотрите на цветные точки, которые вспыхивают внутри движущейся рамки. Щёлкните там, где видите каждую.',
    expect: 'Четыре точки будто стоят по углам квадрата: красная, синяя, зелёная, жёлтая. Все четыре вспыхивают в одной точке, в центре сцены. Выключите «Рамка»: одна точка меняет цвет на месте, а ваши отметки показывают, как далеко друг от друга вы их поставили. «Путь: линия» — опубликованный вариант с двумя точками.',
    why: [
      'Рамка движется по квадратному пути с постоянной скоростью. Каждый раз, когда она проходит угол, в центре сцены на 50 мс вспыхивает точка. Точка не сдвигается; от угла к углу меняется только её цвет.',
      'Зрительная система запоминает положение короткой вспышки относительно рамки вокруг неё и считает рамку почти неподвижной, хотя та явно движется. На каждом углу неподвижная точка приходится на другую часть рамки, поэтому каждая вспышка помещается в другую часть рамки, которая воспринимается стоящей на месте. Когда рамка движется влево и вправо, две вспышки в одном месте кажутся разнесёнными почти на весь ход рамки (Özkan et al. 2021).',
      'В обычных условиях это правило полезно: при движении глаз или головы вся сцена смещается по сетчатке, а положения, оценённые относительно окружения, остаются стабильными. Квадратный путь — расширение, сделанное для этого приложения; опубликованные измерения относятся к пути влево-вправо.',
    ],
  },

  mount(stage, controls) {
    const FLASH = 0.05;       // seconds each dot is lit, centred on the turn
    const FRAME = 0.5;        // frame side, in units of the short stage side
    const MAX_MARKS = 12;
    const COLORS = ['#ff2a2a', '#2f6bff', '#19c84a', '#ffd400'];
    // Frame-centre offsets at each turn, in units of half the travel.
    const PATHS = [
      { name: tr('square', 'квадрат'), corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]] },
      { name: tr('line', 'линия'), corners: [[-1, 0], [1, 0]] },
    ];
    let path = 0;
    let leg = 0.25;           // seconds per side of the path
    let travel = 0.2;         // path side, in units of the short stage side
    let frameOn = true;
    let clock = 0;
    const marks = [];

    const pathButton = addButton(controls, {
      label: pathLabel(),
      onClick: () => {
        path = (path + 1) % PATHS.length;
        pathButton.textContent = pathLabel();
      },
    });
    addSlider(controls, {
      label: tr('Time per side', 'Время на сторону'), min: 150, max: 600, step: 50, value: leg * 1000,
      format: v => v + tr(' ms', ' мс'),
      onInput: v => { leg = v / 1000; },
    });
    addSlider(controls, {
      label: tr('Frame travel', 'Ход рамки'), min: 5, max: 30, value: travel * 100,
      format: v => v + ' %',
      onInput: v => { travel = v / 100; },
    });
    addToggle(controls, {
      label: tr('Frame', 'Рамка'), value: true,
      onChange: v => { frameOn = v; },
    });
    addButton(controls, {
      label: tr('Clear marks', 'Стереть отметки'),
      onClick: () => { marks.length = 0; },
    });

    const view = createCanvas(stage);

    // Marks are stored relative to the centre in units of the short side, so they survive a resize.
    function onClick(e) {
      const r = view.canvas.getBoundingClientRect();
      const u = Math.min(view.w, view.h);
      marks.push({ x: (e.clientX - r.left - view.w / 2) / u, y: (e.clientY - r.top - view.h / 2) / u });
      if (marks.length > MAX_MARKS) marks.shift();
    }
    view.canvas.addEventListener('click', onClick);

    const stop = animate((t, dt) => {
      clock += dt;
      const { ctx, w, h } = view;
      const u = Math.min(w, h);
      const cx = w / 2, cy = h / 2;
      const corners = PATHS[path].corners;
      const n = corners.length;

      const pos = clock / leg;
      const k = Math.floor(pos);
      const f = pos - k;
      const a = corners[k % n], b = corners[(k + 1) % n];
      const half = travel * u / 2;

      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);

      if (frameOn) {
        const fx = cx + (a[0] + (b[0] - a[0]) * f) * half;
        const fy = cy + (a[1] + (b[1] - a[1]) * f) * half;
        const side = FRAME * u;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = Math.max(3, u * 0.01);
        ctx.strokeRect(fx - side / 2, fy - side / 2, side, side);
      }

      // The dot is lit while the frame is within FLASH / 2 of a turn.
      let lit = -1;
      if (f * leg < FLASH / 2) lit = k % n;
      else if ((1 - f) * leg < FLASH / 2) lit = (k + 1) % n;
      if (lit >= 0) {
        ctx.fillStyle = COLORS[lit];
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(5, u * 0.014), 0, Math.PI * 2);
        ctx.fill();
      }

      // Click marks stay hidden while the frame is on: fixed marks would act as landmarks.
      if (!frameOn) {
        const m = Math.max(5, u * 0.012);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (const p of marks) {
          const x = cx + p.x * u, y = cy + p.y * u;
          ctx.moveTo(x - m, y - m); ctx.lineTo(x + m, y + m);
          ctx.moveTo(x + m, y - m); ctx.lineTo(x - m, y + m);
        }
        ctx.stroke();
      }
    });

    return () => {
      stop();
      view.canvas.removeEventListener('click', onClick);
      view.destroy();
    };

    function pathLabel() {
      return `${tr('Path', 'Путь')}: ${PATHS[path].name}`;
    }
  },
});
