'use strict';

ILLUSIONS.push({
  id: 'fog-lamps',
  title: 'Fog Lamps',
  credit: 'New design for this app, 2026 · built on lightness scission (Anderson & Winawer, 2005)',
  howto: 'Look at the ring of eight discs while the fog around them turns from dark to light.',
  expect: 'Discs in the dark fog look like white lamps behind dark clouds; discs in the light fog look black behind pale clouds. As the boundary sweeps round, each disc seems to switch between white and black. No pixel inside any disc ever changes. Turn on Remove fog: eight mid-grey mottled discs, motionless. Set Sweep speed to 0 to compare the two halves at rest.',
  why: [
    'Each disc holds a fixed cloudy texture in the middle of the grey range, 20 % to 80 %. Outside the discs the same cloud pattern continues, squeezed into the dark range (0–35 %) on one side of a boundary and into the light range (65–100 %) on the other. Only the boundary moves.',
    'In the dark half every point of a disc is lighter than the fog next to it, and the cloud pattern runs unbroken across the edge. The visual system explains this as two layers: a uniformly light disc and dark clouds drifting in front of it. It then assigns the disc the colour of its clearest parts, the lightest ones, so the disc is seen as white. In the light half the edge contrast is reversed everywhere, the layers become a dark disc behind pale clouds, and the darkest parts set its colour (Anderson & Winawer 2005).',
    'The same pixels are split into a surface and something in front of it in two opposite ways, so the shift is far larger than in ordinary simultaneous contrast. Remove the fog and the cloud pattern no longer continues beyond the edge; nothing is left to be seen as a layer in front, and the texture goes back to being paint on the disc.',
  ],
  ru: {
    title: 'Фонари в тумане',
    credit: 'Новая разработка для этого приложения, 2026 · на основе расслоения светлоты (Anderson & Winawer, 2005)',
    howto: 'Смотрите на кольцо из восьми дисков, пока туман вокруг них меняется с тёмного на светлый.',
    expect: 'Диски в тёмном тумане похожи на белые фонари за тёмными облаками; диски в светлом тумане кажутся чёрными за бледными облаками. Когда граница проходит по кругу, каждый диск будто переключается между белым и чёрным. Ни один пиксель внутри дисков не меняется. Включите «Убрать туман»: восемь серых пятнистых дисков, неподвижных. Поставьте «Скорость обхода» на 0, чтобы сравнить две половины в покое.',
    why: [
      'В каждом диске — неизменная облачная текстура из середины серого диапазона, от 20 % до 80 %. Снаружи тот же облачный узор продолжается, но сжат в тёмный диапазон (0–35 %) по одну сторону границы и в светлый (65–100 %) по другую. Движется только граница.',
      'В тёмной половине каждая точка диска светлее тумана рядом с ней, а облачный узор проходит через край без разрыва. Зрительная система объясняет это двумя слоями: равномерно светлый диск и тёмные облака перед ним. Диску она приписывает цвет его самых чистых участков, то есть самых светлых, и диск виден белым. В светлой половине контраст на краю везде обратный, слои становятся тёмным диском за бледными облаками, и цвет задают самые тёмные участки (Anderson & Winawer 2005).',
      'Одни и те же пиксели делятся на поверхность и то, что перед ней, двумя противоположными способами, поэтому сдвиг гораздо больше, чем при обычном одновременном контрасте. Уберите туман, и облачный узор перестаёт продолжаться за краем; видеть слой перед диском больше не в чем, и текстура снова становится краской на диске.',
    ],
  },

  mount(stage, controls) {
    const N = 8;
    const RING = 0.31, DISC = 0.085;   // in units of the short stage side
    const CELL = 0.065;                // size of the largest clouds, same units
    const GRID = 3;                    // CSS px per noise sample
    const EDGE = 0.05;                 // half-width of the dark-to-light transition
    // Greys (0–1): disc = T0 + T1·n, fog = S1·n + SP·p, n = cloud value, p = 0 dark … 1 light.
    const T0 = 0.2, T1 = 0.6, S1 = 0.35, SP = 0.65;
    let speed = 0.06;                  // boundary rotations per second
    let noFog = false;
    let angle = 0.4;

    let gw, gh, noise, fog, fctx, fimg, discs;

    addSlider(controls, {
      label: tr('Sweep speed', 'Скорость обхода'), min: 0, max: 0.3, step: 0.01, value: speed,
      format: v => decimal(v, 2) + tr(' rev/s', ' об/с'),
      onInput: v => { speed = v; },
    });
    addToggle(controls, {
      label: tr('Remove fog', 'Убрать туман'), value: false,
      onChange: v => { noFog = v; },
    });

    const view = createCanvas(stage, rebuild);

    const stop = animate((t, dt) => {
      angle += speed * Math.PI * 2 * dt;
      const { ctx, w, h } = view;
      if (noFog) {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, w, h);
      } else {
        renderFog();
        ctx.drawImage(fog, 0, 0, w, h);
      }
      ctx.drawImage(discs, 0, 0, w, h);
    });

    return () => { stop(); view.destroy(); };

    // Fog: the cloud pattern in the dark range on one side of a line through the centre,
    // in the light range on the other.
    function renderFog() {
      const u = Math.min(view.w, view.h);
      const ax = Math.cos(angle) * GRID / (EDGE * u), ay = Math.sin(angle) * GRID / (EDGE * u);
      const ox = (gw - 1) / 2, oy = (gh - 1) / 2;
      const d = fimg.data;
      for (let y = 0, i = 0, j = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++, i++, j += 4) {
          let s = ((x - ox) * ax + (y - oy) * ay) * 0.5 + 0.5;
          s = s < 0 ? 0 : s > 1 ? 1 : s;
          const p = s * s * (3 - 2 * s);
          d[j] = d[j + 1] = d[j + 2] = 255 * (S1 * noise[i] + SP * p);
        }
      }
      fctx.putImageData(fimg, 0, 0);
    }

    function rebuild(v) {
      const u = Math.min(v.w, v.h);
      gw = Math.ceil(v.w / GRID);
      gh = Math.ceil(v.h / GRID);
      noise = clouds(gw, gh, CELL * u / GRID);

      fog = document.createElement('canvas');
      fog.width = gw; fog.height = gh;
      fctx = fog.getContext('2d');
      fimg = fctx.createImageData(gw, gh);
      for (let j = 3; j < fimg.data.length; j += 4) fimg.data[j] = 255;

      // Disc texture on the same grid as the fog, so the clouds line up across the edge.
      const tex = document.createElement('canvas');
      tex.width = gw; tex.height = gh;
      const tctx = tex.getContext('2d');
      const timg = tctx.createImageData(gw, gh);
      for (let i = 0, j = 0; i < noise.length; i++, j += 4) {
        timg.data[j] = timg.data[j + 1] = timg.data[j + 2] = 255 * (T0 + T1 * noise[i]);
        timg.data[j + 3] = 255;
      }
      tctx.putImageData(timg, 0, 0);

      // Drawn once per size; the animation loop only copies it.
      discs = document.createElement('canvas');
      discs.width = v.canvas.width; discs.height = v.canvas.height;
      const dctx = discs.getContext('2d');
      dctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
      dctx.beginPath();
      for (let k = 0; k < N; k++) {
        const a = (k + 0.5) / N * Math.PI * 2;
        const x = v.w / 2 + Math.cos(a) * RING * u, y = v.h / 2 + Math.sin(a) * RING * u;
        dctx.moveTo(x + DISC * u, y);
        dctx.arc(x, y, DISC * u, 0, Math.PI * 2);
      }
      dctx.clip();
      dctx.drawImage(tex, 0, 0, v.w, v.h);
    }

    // Fractal value noise, equalised so the values are spread evenly over 0–1.
    function clouds(w, h, cell) {
      const rand = rng(57);
      const out = new Float32Array(w * h);
      let amp = 1;
      for (let o = 0; o < 4; o++, cell /= 2, amp /= 2) {
        const lw = Math.ceil(w / cell) + 2, lh = Math.ceil(h / cell) + 2;
        const lat = new Float32Array(lw * lh);
        for (let i = 0; i < lat.length; i++) lat[i] = rand();
        for (let y = 0, i = 0; y < h; y++) {
          const fy = y / cell, y0 = Math.floor(fy);
          let ty = fy - y0; ty = ty * ty * (3 - 2 * ty);
          for (let x = 0; x < w; x++, i++) {
            const fx = x / cell, x0 = Math.floor(fx);
            let tx = fx - x0; tx = tx * tx * (3 - 2 * tx);
            const r = y0 * lw + x0;
            const top = lat[r] + (lat[r + 1] - lat[r]) * tx;
            const bot = lat[r + lw] + (lat[r + lw + 1] - lat[r + lw]) * tx;
            out[i] += amp * (top + (bot - top) * ty);
          }
        }
      }
      const order = Uint32Array.from(out, (_, i) => i).sort((a, b) => out[a] - out[b]);
      const eq = new Float32Array(out.length);
      for (let r = 0; r < order.length; r++) eq[order[r]] = r / (order.length - 1);
      return eq;
    }
  },
});
