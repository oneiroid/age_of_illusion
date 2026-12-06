'use strict';

ILLUSIONS.push({
  id: 'jitter-aftereffect',
  title: 'Jitter Aftereffect',
  credit: 'Murakami & Cavanagh, 1998 · Murakami, 2010',
  howto: 'Press Start and keep your eyes on the dot while noise flickers inside the circle. Then the whole stage fills with still noise: keep looking at the dot.',
  expect: 'For several seconds the still noise outside the circle seems to jitter, jumping in random directions all together like a shaken photograph. The noise in the middle, where the flicker was, stays put. The jitter is your own eye movements. With Live version on, the flicker runs in a ring round a still disc, and the disc jitters for as long as you watch, with no waiting.',
  why: [
    'Your eyes are never still. While you fixate they drift and make small jumps several times a second, sliding the image across the retina, and yet the world looks still.',
    'Murakami and Cavanagh proposed that the brain cancels this slip by subtraction. When the eye moves, the whole image moves the same way at once. The motion common to the whole field is taken as eye movement, and only what differs from it counts as motion in the world. The region with the least motion signal serves as the reference for “still”.',
    'Seconds of flicker tire the motion detectors in the middle. In the still test that region now reports the least motion whenever the eye moves, so it becomes the reference. The rest of the field reports more and appears to move with each eye movement, in whatever direction the eye happened to go. When adaptation wears off the jitter stops. fMRI shows the adaptation weakening motion signals in area MT (Sasaki et al., 2002).',
    'In the live version (Murakami, 2010) the ring keeps flickering, so its detectors never recover and the disc keeps jittering. The ring’s flicker drowns its own slip signal; the disc, the only region reporting the slip, is seen as the thing that moves.',
  ],
  ru: {
    title: 'Последействие дрожания',
    credit: 'Murakami & Cavanagh, 1998 · Murakami, 2010',
    howto: 'Нажмите «Начать» и смотрите на точку, пока внутри круга мерцает шум. Затем всё поле заполнит неподвижный шум: продолжайте смотреть на точку.',
    expect: 'Несколько секунд неподвижный шум за пределами круга будто дрожит, весь вместе скачет в случайные стороны, как встряхнутая фотография. Шум в середине, где было мерцание, стоит на месте. Это дрожание — движения ваших собственных глаз. С включённой «Живой версией» мерцание идёт в кольце вокруг неподвижного диска, и диск дрожит всё время, пока вы смотрите, без ожидания.',
    why: [
      'Глаза никогда не стоят на месте. Пока вы смотрите в точку, они дрейфуют и делают мелкие скачки несколько раз в секунду, сдвигая изображение по сетчатке, и всё же мир кажется неподвижным.',
      'Murakami и Cavanagh предположили, что мозг гасит этот сдвиг вычитанием. Когда двигается глаз, всё изображение сразу сдвигается одинаково. Движение, общее для всего поля, считается движением глаза, и только отличия от него — движением в мире. Опорой для «неподвижного» служит область с самым слабым сигналом движения.',
      'Несколько секунд мерцания утомляют детекторы движения в середине. В неподвижном тесте эта область при каждом движении глаза сообщает о наименьшем движении и становится опорой. Остальное поле сообщает больше и кажется движущимся при каждом движении глаза, в ту сторону, куда пошёл глаз. Когда адаптация проходит, дрожание прекращается. По данным фМРТ, адаптация ослабляет сигналы движения в области MT (Sasaki и др., 2002).',
      'В живой версии (Murakami, 2010) кольцо мерцает непрерывно, его детекторы не восстанавливаются, и диск дрожит не переставая. Мерцание кольца заглушает в нём сигнал сдвига; диск — единственная область, которая о сдвиге сообщает, и он виден как то, что движется.',
    ],
  },

  mount(stage, controls) {
    const TEST = 6;                // seconds
    const BG = 128;
    const DYN_FRAMES = 24;         // pool of dynamic noise frames, shown in random order
    let adapt = 10;                // seconds
    let cell = 3;                  // CSS px per noise dot
    let live = false;
    let elapsed = 0;

    let V = null, gw = 0, gh = 0, still, dyn = [], grey, small, sctx;

    addSlider(controls, {
      label: tr('Adaptation', 'Адаптация'), min: 5, max: 30, value: adapt,
      format: v => tr(`${v} s`, `${v} с`), onInput: v => { adapt = v; },
    });
    addSlider(controls, {
      label: tr('Grain', 'Зерно'), min: 2, max: 8, value: cell,
      format: v => tr(`${v} px`, `${v} пикс.`), onInput: v => { cell = v; build(); },
    });
    let gate = null;
    // The two versions need different instructions, so a switch goes back to the start screen.
    addToggle(controls, { label: tr('Live version', 'Живая версия'), value: live, onChange: v => { live = v; if (gate) gate.stop(); } });

    gate = addStart(stage, controls, {
      steps: () => live ? [
        tr('Look at the red dot. Noise flickers in a ring round a still disc.', 'Смотрите на красную точку. Шум мерцает в кольце вокруг неподвижного диска.'),
        tr('Keep looking at the dot and watch the disc.', 'Продолжайте смотреть на точку и следите за диском.'),
        tr('This runs until you press Stop.', 'Это идёт, пока вы не нажмёте «Стоп».'),
      ] : [
        tr(`Look at the red dot. Noise flickers inside the circle for ${adapt} seconds.`, `Смотрите на красную точку. ${adapt} секунд внутри круга мерцает шум.`),
        tr(`Still noise fills the stage for ${TEST} seconds. Keep looking at the dot and watch the noise outside the circle.`,
           `${TEST} секунд всё поле заполняет неподвижный шум. Продолжайте смотреть на точку и следите за шумом вне круга.`),
        tr('This repeats until you press Stop.', 'Это повторяется, пока вы не нажмёте «Стоп».'),
      ],
      onStart: () => { elapsed = 0; },
    });

    const rand = Math.random;
    const barIdle = cssVar('--border'), barLamp = cssVar('--lamp');
    const view = createCanvas(stage, build);

    function noise(r) {
      const img = new ImageData(gw, gh);
      const d = new Uint32Array(img.data.buffer);
      for (let i = 0; i < d.length; i++) d[i] = r() < 0.5 ? 0xff000000 : 0xffffffff;
      return img;
    }

    // Called by the canvas on resize (with the view) and by the Grain slider (without).
    function build(v) {
      if (v) V = v;
      if (!V) return;
      gw = Math.ceil(V.w / cell);
      gh = Math.ceil(V.h / cell);
      still = noise(rng(5));
      dyn = Array.from({ length: DYN_FRAMES }, () => noise(rand));
      grey = new ImageData(gw, gh);
      new Uint32Array(grey.data.buffer).fill(0xff000000 | (BG << 16) | (BG << 8) | BG);
      small = document.createElement('canvas');
      small.width = gw; small.height = gh;
      sctx = small.getContext('2d');
    }

    // Draw a low-resolution noise frame, scaled up with hard pixel edges, inside a clip.
    function paint(ctx, img, clip) {
      sctx.putImageData(img, 0, 0);
      ctx.save();
      if (clip) { ctx.beginPath(); clip(ctx); ctx.clip('evenodd'); }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, gw * cell, gh * cell);
      ctx.restore();
    }

    const stop = animate((t, dt) => {
      if (!gate.running || gate.paused) return;
      const { ctx, w, h } = view;
      const cx = w / 2, cy = h / 2;
      const R = Math.min(w, h) * 0.2;
      const frame = dyn[Math.floor(rand() * dyn.length)];
      const inner = c => c.arc(cx, cy, R, 0, Math.PI * 2);
      elapsed += dt;

      let frac, adapting = false;
      if (live) {
        paint(ctx, grey);
        paint(ctx, frame, c => { c.arc(cx, cy, R * 1.9, 0, Math.PI * 2); c.moveTo(cx + R, cy); inner(c); });
        paint(ctx, still, inner);
      } else {
        const tc = elapsed % (adapt + TEST);
        adapting = tc < adapt;
        if (adapting) {
          paint(ctx, grey);
          paint(ctx, frame, inner);
          frac = tc / adapt;
        } else {
          paint(ctx, still);
          frac = (tc - adapt) / TEST;
        }
      }

      // Fixation dot
      ctx.fillStyle = '#ff2a2a';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, R * 0.05), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Progress bar along the bottom edge; an arc would add a contour to the noise.
      if (frac !== undefined) {
        ctx.fillStyle = adapting ? barIdle : barLamp;
        ctx.fillRect(0, h - 3, w * frac, 3);
      }
    });

    return () => { stop(); gate.remove(); view.destroy(); };
  },
});
