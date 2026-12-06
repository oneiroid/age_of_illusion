'use strict';

ILLUSIONS.push({
  id: 'afterimage-filling-in',
  title: 'Afterimage Filling-in',
  credit: 'van Lier, Vergeer & Anstis, 2009',
  howto: 'Press Start and keep your eyes on the dot between the two stars. The stars give way to black outlines for a moment, then come back. Watch the outlines over several cycles.',
  expect: 'The two stars are identical. Yet the left outline fills with pale cyan and the right one with pale red, including the grey middle, where there never was any colour. Both colours come from the same afterimage. Turn on Swap outlines and the colours change sides. With Outlines off you see a faint blurred star with no definite colour.',
  why: [
    'Staring at the red spikes tires the cones that respond most to red, and those places then look tinged with cyan, the complementary colour. The cyan spikes leave a reddish afterimage. Each afterimage holds both tints, in alternating spikes, and the grey middle adapts to neither.',
    'The outline decides which tint you see. Afterimage colour inside an outline spreads to fill it, the way real colour fills a region bounded by edges, so the grey middle takes on the tint of the spikes enclosed with it. The spikes left outside push the inside towards their own original colour by contrast. The left outline encloses the red spikes and turns cyan; the right one encloses the cyan spikes and turns red (van Lier, Vergeer & Anstis, 2009).',
    'The adaptation happens in the retina, but the spreading does not: the contour arrives after the colour, and colour appears where none was shown. The same edge-bounded filling-in is thought to produce the watercolour illusion and neon colour spreading. This entry won the 2008 Best Illusion of the Year contest.',
  ],
  ru: {
    title: 'Заливка послеобраза',
    credit: 'van Lier, Vergeer & Anstis, 2009',
    howto: 'Нажмите «Начать» и смотрите на точку между двумя звёздами. Звёзды ненадолго сменяются чёрными контурами, затем возвращаются. Следите за контурами несколько циклов.',
    expect: 'Две звезды одинаковые. И всё же левый контур заливается бледно-голубым, а правый — бледно-красным, вместе с серой серединой, где никакого цвета никогда не было. Оба цвета дал один и тот же послеобраз. Включите «Поменять контуры», и цвета поменяются местами. С «Без контуров» видна слабая размытая звезда без определённого цвета.',
    why: [
      'Взгляд на красные лучи утомляет колбочки, сильнее всего отвечающие на красный, и эти места потом кажутся голубоватыми — это дополнительный цвет. Голубые лучи оставляют красноватый послеобраз. В каждом послеобразе оба оттенка, в чередующихся лучах, а серая середина не адаптируется ни к одному.',
      'Какой оттенок вы увидите, решает контур. Цвет послеобраза внутри контура растекается и заполняет его, как настоящий цвет заполняет область, ограниченную краями, поэтому серая середина принимает оттенок лучей, попавших в контур вместе с ней. Лучи, оставшиеся снаружи, по контрасту сдвигают внутренность к своему исходному цвету. Левый контур охватывает красные лучи и становится голубым; правый охватывает голубые и становится красным (van Lier, Vergeer & Anstis, 2009).',
      'Адаптация происходит в сетчатке, а растекание — нет: контур появляется после цвета, и цвет возникает там, где его не показывали. Тем же заполнением в границах краёв объясняют иллюзию акварели и неоновое растекание цвета. Эта работа победила в конкурсе Best Illusion of the Year 2008 года.',
    ],
  },

  mount(stage, controls) {
    const BG = 'rgb(140,140,140)';
    const RED = 'rgb(235,40,50)', CYAN = 'rgb(0,200,210)';
    const INNER = 0.42;              // concave vertices of each 4-point star, fraction of the tip radius
    let starTime = 4, outlineTime = 1.5;
    let swap = false, blank = false;
    let elapsed = 0;

    addSlider(controls, {
      label: tr('Star time', 'Время звёзд'), min: 1, max: 8, step: 0.5, value: starTime,
      format: v => tr(`${decimal(v, 1)} s`, `${decimal(v, 1)} с`), onInput: v => { starTime = v; },
    });
    addSlider(controls, {
      label: tr('Outline time', 'Время контуров'), min: 0.5, max: 3, step: 0.25, value: outlineTime,
      format: v => tr(`${decimal(v, 2)} s`, `${decimal(v, 2)} с`), onInput: v => { outlineTime = v; },
    });
    addToggle(controls, { label: tr('Swap outlines', 'Поменять контуры'), value: swap, onChange: v => { swap = v; } });
    addToggle(controls, { label: tr('Outlines off', 'Без контуров'), value: blank, onChange: v => { blank = v; } });

    const gate = addStart(stage, controls, {
      steps: () => [
        tr('Look at the dot between the two stars.', 'Смотрите на точку между двумя звёздами.'),
        tr('The stars give way to black outlines for a moment, then come back.',
           'Звёзды ненадолго сменяются чёрными контурами и возвращаются.'),
        tr('Keep looking at the dot. Watch the colour inside each outline: it grows stronger over the first few cycles.',
           'Не отводите глаз от точки. Следите за цветом внутри каждого контура: за первые циклы он становится сильнее.'),
        tr('This repeats until you press Stop.', 'Это повторяется, пока вы не нажмёте «Стоп».'),
      ],
      onStart: () => { elapsed = 0; },
    });
    const view = createCanvas(stage);

    // 4-point star with tips at angle `rot` + k·90°.
    function star(ctx, x, y, R, rot) {
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = rot + (k * Math.PI) / 4;
        const r = k % 2 ? R * INNER : R;
        ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    }

    // Red spikes on the axes, cyan on the diagonals, grey where the two stars overlap.
    function coloured(ctx, x, y, R) {
      ctx.fillStyle = RED;
      star(ctx, x, y, R, 0); ctx.fill();
      ctx.fillStyle = CYAN;
      star(ctx, x, y, R, Math.PI / 4); ctx.fill();
      ctx.save();
      star(ctx, x, y, R, 0); ctx.clip();
      ctx.fillStyle = BG;
      star(ctx, x, y, R, Math.PI / 4); ctx.fill();
      ctx.restore();
    }

    const stop = animate((t, dt) => {
      if (!gate.running || gate.paused) return;
      const { ctx, w, h } = view;
      elapsed += dt;
      const tc = elapsed % (starTime + outlineTime);
      const stars = tc < starTime;
      const R = Math.min(w * 0.23, h * 0.44);
      const cy = h / 2, gap = Math.min(w * 0.25, R * 1.12);
      const xl = w / 2 - gap, xr = w / 2 + gap;

      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);

      if (stars) {
        coloured(ctx, xl, cy, R);
        coloured(ctx, xr, cy, R);
      } else if (!blank) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = Math.max(2, R * 0.018);
        ctx.lineJoin = 'miter';
        star(ctx, xl, cy, R, swap ? Math.PI / 4 : 0); ctx.stroke();
        star(ctx, xr, cy, R, swap ? 0 : Math.PI / 4); ctx.stroke();
      }

      // Fixation dot
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(w / 2, cy, Math.max(3, R * 0.03), 0, Math.PI * 2);
      ctx.fill();
    });

    return () => { stop(); gate.remove(); view.destroy(); };
  },
});
