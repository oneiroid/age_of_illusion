'use strict';

ILLUSIONS.push({
  id: 'expansion-aftereffect',
  title: 'Expansion Aftereffect',
  credit: 'Vashistha & Clark, 2026 · brightness ramps: Anstis, 1967',
  howto: 'Press Start and keep your eyes on the dot while the whole stage dims slowly and snaps back to light, over and over. When a still pattern appears, keep looking at the dot.',
  expect: 'The still pattern seems to drift outward from the dot, slowly and evenly, as if it were swelling, though nothing in it moves. With Brightening ramp on, the stage brightens slowly instead, and the pattern seems to shrink. Test growth makes the pattern really grow or shrink: find the setting at which it looks still. In the study, a real contraction of about 0.3° of visual angle per second cancelled the expansion. The effect is mild: it is a slow creep, not a rush.',
  why: [
    'The stage ramps from light to dark over one period and then jumps back to light. Averaged over a period its brightness does not change. What is lopsided is the direction of slow change: every slow change is a dimming, every brightening is a sudden step.',
    'Anstis (1967) found that after a light that brightens slowly and resets abruptly, a steady light seems to grow dimmer, and the reverse. The visual system adapts to the direction of slow change, as it adapts to the direction of motion in the waterfall effect.',
    'Vashistha and Clark (2026) found that the same adaptation also changes perceived size. After slow dimming, uniform fields and static patterns appear to expand; after slow brightening, to contract. Eight observers set a real contraction that cancelled the expansion: on average about 0.3° per second. During adaptation they saw no expansion or contraction, so the effect is not a motion aftereffect of something seen in the adapter.',
    'How a change in brightness turns into a change in size is not yet known. The authors take it as a sign that adaptation to luminance change has separate consequences for brightness and for spatial coding.',
  ],
  ru: {
    title: 'Последействие расширения',
    credit: 'Vashistha & Clark, 2026 · нарастание яркости: Anstis, 1967',
    howto: 'Нажмите «Начать» и смотрите на точку, пока всё поле медленно тускнеет и скачком возвращается к светлому, снова и снова. Когда появится неподвижный узор, продолжайте смотреть на точку.',
    expect: 'Неподвижный узор будто медленно и равномерно расползается от точки наружу, как будто разбухает, хотя в нём ничего не движется. С включённым «Нарастанием яркости» поле, наоборот, медленно светлеет, и узор будто сжимается. «Рост теста» заставляет узор на самом деле расти или сжиматься: найдите значение, при котором он кажется неподвижным. В исследовании расширение гасилось настоящим сжатием примерно на 0,3° угла зрения в секунду. Эффект слабый: это медленное расползание, а не рывок.',
    why: [
      'Поле за один период переходит от светлого к тёмному и скачком возвращается к светлому. В среднем за период его яркость не меняется. Несимметрично только направление медленного изменения: каждое медленное изменение — потемнение, каждое посветление — резкий скачок.',
      'Anstis (1967) обнаружил, что после света, который медленно разгорается и резко сбрасывается, ровный свет кажется гаснущим, и наоборот. Зрительная система адаптируется к направлению медленного изменения, как к направлению движения в эффекте водопада.',
      'Vashistha и Clark (2026) обнаружили, что та же адаптация меняет и видимый размер. После медленного потемнения однородные поля и неподвижные узоры кажутся расширяющимися, после медленного посветления — сжимающимися. Восемь наблюдателей подбирали настоящее сжатие, которое гасило расширение: в среднем около 0,3° в секунду. Во время адаптации они не видели ни расширения, ни сжатия, так что это не последействие движения, замеченного в самом адаптере.',
      'Как изменение яркости превращается в изменение размера, пока неизвестно. Авторы считают это признаком того, что адаптация к изменению яркости по-разному сказывается на яркости и на кодировании пространства.',
    ],
  },

  mount(stage, controls) {
    const TEST = 6;                     // seconds
    const HI = 245, LO = 10;            // ramp ends, 0–255; the test texture averages their mean
    const MID = Math.round((HI + LO) / 2);
    let adapt = 15;                     // seconds
    let period = 1;                     // seconds per ramp
    let brighten = false;
    let growth = 0;                     // test size change, % per second
    let elapsed = 0;

    addSlider(controls, {
      label: tr('Adaptation', 'Адаптация'), min: 5, max: 40, value: adapt,
      format: v => tr(`${v} s`, `${v} с`), onInput: v => { adapt = v; },
    });
    addSlider(controls, {
      label: tr('Ramp period', 'Период нарастания'), min: 0.4, max: 3, step: 0.1, value: period,
      format: v => tr(`${decimal(v, 1)} s`, `${decimal(v, 1)} с`), onInput: v => { period = v; },
    });
    addSlider(controls, {
      label: tr('Test growth', 'Рост теста'), min: -3, max: 3, step: 0.1, value: growth,
      format: v => (v > 0 ? '+' : '') + decimal(v, 1) + tr(' %/s', ' %/с'), onInput: v => { growth = v; },
    });
    addToggle(controls, { label: tr('Brightening ramp', 'Нарастание яркости'), value: brighten, onChange: v => { brighten = v; } });

    const gate = addStart(stage, controls, {
      steps: () => [
        tr(`Look at the red dot. For ${adapt} seconds the whole stage ${brighten ? 'brightens slowly and snaps back to dark' : 'dims slowly and snaps back to light'}, again and again.`,
           `Смотрите на красную точку. ${adapt} секунд всё поле ${brighten ? 'медленно светлеет и скачком темнеет' : 'медленно тускнеет и скачком светлеет'}, снова и снова.`),
        tr(`A still pattern replaces it for ${TEST} seconds. Keep looking at the dot and watch the pattern.`,
           `Его сменяет неподвижный узор на ${TEST} секунд. Продолжайте смотреть на точку и следите за узором.`),
        tr('This repeats until you press Stop.', 'Это повторяется, пока вы не нажмёте «Стоп».'),
      ],
      onStart: () => { elapsed = 0; },
    });

    const barIdle = cssVar('--border'), barLamp = cssVar('--lamp');
    let texture, side;
    const view = createCanvas(stage, v => {
      side = Math.hypot(v.w, v.h) * 1.1;     // covers the stage at any test scale down to 0.9
      texture = renderTexture(Math.ceil(side * v.dpr));
    });

    const stop = animate((t, dt) => {
      if (!gate.running || gate.paused) return;
      const { ctx, w, h } = view;
      const cx = w / 2, cy = h / 2;
      elapsed += dt;
      const tc = elapsed % (adapt + TEST);
      const adapting = tc < adapt;

      if (adapting) {
        const p = (tc % period) / period;
        const l = Math.round(brighten ? LO + (HI - LO) * p : HI - (HI - LO) * p);
        ctx.fillStyle = `rgb(${l},${l},${l})`;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Scaled about the fixation dot: negative growth contracts, to cancel the illusory expansion.
        const s = side * Math.max(0.5, 1 + (growth / 100) * (tc - adapt));
        ctx.fillStyle = `rgb(${MID},${MID},${MID})`;
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(texture, cx - s / 2, cy - s / 2, s, s);
      }

      // Fixation dot
      ctx.fillStyle = '#ff2a2a';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, Math.min(w, h) * 0.008), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const frac = adapting ? tc / adapt : (tc - adapt) / TEST;
      ctx.fillStyle = adapting ? barIdle : barLamp;
      ctx.fillRect(0, h - 3, w * frac, 3);
    });

    return () => { stop(); gate.remove(); view.destroy(); };

    // Static blotchy texture, mean grey MID, blobs at several sizes so outward drift shows everywhere.
    function renderTexture(px) {
      const c = document.createElement('canvas');
      c.width = c.height = px;
      const g = c.getContext('2d');
      const rand = rng(11);
      g.fillStyle = `rgb(${MID},${MID},${MID})`;
      g.fillRect(0, 0, px, px);
      for (const [count, rMin, rMax] of [[400, 0.012, 0.03], [3000, 0.003, 0.01]]) {
        for (let k = 0; k < count; k++) {
          const r = px * (rMin + (rMax - rMin) * rand());
          const l = Math.round(MID + (rand() - 0.5) * 160);
          g.fillStyle = `rgb(${l},${l},${l})`;
          g.beginPath();
          g.arc(px * rand(), px * rand(), r, 0, Math.PI * 2);
          g.fill();
        }
      }
      return c;
    }
  },
});
