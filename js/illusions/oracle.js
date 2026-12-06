'use strict';

ILLUSIONS.push({
  id: 'oracle',
  section: 'mind',
  gated: true,
  title: 'Oracle',
  credit: 'Shannon, 1953; Hagelbarger, 1956; “Aaronson’s oracle”; data: Guseva et al., 2023',
  howto: 'Press F or J two hundred times, or use the buttons on screen. The goal is a sequence that cannot be predicted, like coin tosses.',
  expect: 'Before each press the program placed a bet on your next choice. It usually guesses people right 60–70% of the time. A coin it guesses about half the time, as the random-number sequence of the same length shows. In round 2 the bet is shown after each press, and the program remembers round 1.',
  why: [
    'The program starts with a model of how people in general imitate randomness: it was trained on 388 participants of an experiment who made 1000 choices each (Guseva et al., 2023). From there it adapts to you. Alongside that model run several dozen counters: what you pressed after the same stretch of recent presses, after the same pattern of repeats and switches, after one key got ahead, after the bet was right. Each miss lowers the weight of whichever counter missed, and the decisions pass to the ones that describe you in particular.',
    'A coin switches keys in exactly half the tosses, runs of 6–8 identical outcomes are common in two hundred tosses, and the count of F and J wanders with no memory. People cannot do this: some switch keys too often, others too rarely, and nearly everyone avoids long runs and evens out the count over the last dozen or so presses. Every short stretch has to “look random”, and that is the pattern (Wagenaar, 1972; Nickerson, 2002).',
    'The longer it goes, the more predictable it gets: in the same data the machine guessed newcomers right on 61% of their first hundred choices on average, and on 68% of the second. Attention tires and people slide into habitual moves. That is why round 1 has two hundred presses.',
    'Knowing about the trap helps little. “Now I’ll be sly and repeat” is a rule too, and the counters find it within a few dozen presses. When the bets are visible, people start reacting to them: “it guessed right, so I’ll switch”. That is also a rule, and the program catches it fastest of all.',
  ],
  ru: {
    title: 'Оракул',
    credit: 'Шеннон, 1953; Хагельбаргер, 1956; «оракул Ааронсона»; данные: Guseva и др., 2023',
    howto: 'Нажмите F или J (в русской раскладке — А и О) двести раз, или кнопки на экране. Цель — последовательность, которую невозможно предсказать, как броски монеты.',
    expect: 'Перед каждым нажатием программа делала ставку на ваш следующий выбор. Людей она обычно угадывает в 60–70% случаев. Монету — примерно в половине случаев, что видно по последовательности из генератора случайных чисел той же длины. Во втором раунде ставка показывается после каждого нажатия, а программа помнит первый раунд.',
    why: [
      'Программа начинает с модели того, как люди в целом изображают случайность: она обучена на 388 участниках эксперимента, сделавших по 1000 выборов (Guseva и др., 2023). Дальше она подстраивается под вас. Рядом с этой моделью работают несколько десятков счётчиков: что вы нажимали после такого же отрезка последних нажатий, после такого же рисунка повторов и смен, после перевеса одной клавиши, после того как ставка угадала. Каждая ошибка уменьшает вес того, кто ошибся, и решения переходят к тем, кто описывает именно вас.',
      'У монеты смена клавиши случается ровно в половине бросков, серии из 6–8 одинаковых на двести бросков обычны, а счёт F и J гуляет без всякой памяти. Человек так не может: одни меняют клавишу слишком часто, другие слишком редко, почти все избегают длинных серий и выравнивают счёт за последние полтора десятка нажатий. Каждый короткий отрезок должен «выглядеть случайным» — это и есть закономерность (Wagenaar, 1972; Nickerson, 2002).',
      'Чем дольше, тем предсказуемее: в тех же данных у новичков машина угадывала в среднем 61% первой сотни выборов и 68% второй. Внимание устаёт, и человек скатывается к привычным ходам. Поэтому в первом раунде двести нажатий.',
      'Знание о ловушке помогает мало. «Сейчас схитрю и повторю» — тоже правило, и счётчики находят его за несколько десятков нажатий. Когда ставки видны, люди начинают реагировать на них: «угадала — значит, сменю». Это тоже правило, и его программа ловит быстрее всего.',
    ],
  },

  mount(stage, controls, { reveal }) {
    const N = 200;    // round 1, blind
    const N2 = 100;   // round 2, bets shown after each press
    const KEYS = ['F', 'J'];
    const RU = ['А', 'О'];     // same physical keys in the Russian layout
    const CODES = { KeyF: 0, KeyJ: 1 };
    const DOT_NOTE = tr('A dot means the machine guessed that press.', 'Точка — машина угадала это нажатие.');

    const root = document.createElement('div');
    root.className = 'mind';
    stage.appendChild(root);

    // Ranges a fair coin produces over N presses (5th–95th percentile). Bets on a coin
    // hit exactly at chance whatever the model, so that range is binomial.
    const typical = (() => {
      const runs = [], sw = [], ones = [];
      for (let r = 0; r < 600; r++) {
        const st = seqStats(Array.from({ length: N }, () => (Math.random() < 0.5 ? 1 : 0)));
        runs.push(st.longest); sw.push(st.switchRate); ones.push(st.ones);
      }
      const q = a => { a.sort((x, y) => x - y); return [a[Math.floor(a.length * 0.05)], a[Math.floor(a.length * 0.95)]]; };
      let hi = Math.ceil(N / 2);
      while (binomTail(N, hi) > 0.05) hi++;
      return { runs: q(runs), sw: q(sw), ones: q(ones), hit: [N - hi, hi] };
    })();

    let phase, seq, hits, oracle, guess, lastBet, times, srcs;

    // Finished rounds are kept in localStorage (key 'oracle-log', last 40) for tuning the model.
    function logRound(from) {
      try {
        const log = JSON.parse(localStorage.getItem('oracle-log') || '[]');
        log.push({
          at: new Date().toISOString(), round: from ? 2 : 1,
          seq: seq.slice(from).join(''), hits: hits.slice(from).map(Number).join(''),
          src: srcs.slice(from).join(''), ms: times.slice(from).map((t, i) => Math.round(t - (times[from + i - 1] ?? t))),
        });
        localStorage.setItem('oracle-log', JSON.stringify(log.slice(-40)));
      } catch (e) { /* storage unavailable */ }
    }

    function start() {
      phase = 'blind';
      seq = []; hits = []; times = []; srcs = [];
      oracle = makeOracle();
      guess = oracle.predict();
      renderPlay();
    }

    function press(x, src) {
      if (phase !== 'blind' && phase !== 'live') return;
      times.push(performance.now());
      srcs.push(src);
      lastBet = guess;
      hits.push(guess === x);
      seq.push(x);
      oracle.update(x);
      guess = oracle.predict();
      if (phase === 'blind' && seq.length === N) { phase = 'result'; logRound(0); reveal(); renderResult(); return; }
      if (phase === 'live' && seq.length === N + N2) { phase = 'done'; logRound(N); renderFinal(); return; }
      renderPlay();
      flash(x);
    }

    const strip = (s, h) =>
      `<div class="oracle-strip">${s.map((x, i) =>
        `<i class="k${x}${h && h[i] ? ' hit' : ''}"></i>`).join('')}</div>`;

    const pad = () =>
      `<div class="oracle-keys">${KEYS.map((k, x) =>
        `<button type="button" class="k${x}" data-x="${x}">${k}${window.LANG === 'ru' ? `<small>${RU[x]}</small>` : ''}</button>`).join('')}</div>`;

    function renderPlay() {
      if (phase === 'blind') {
        root.innerHTML =
          `<div class="mind-col">
             <p class="mind-step stamp">${tr('Round 1 of 2', 'Раунд 1 из 2')}</p>
             <p class="mind-big"><b>${seq.length}</b> / ${N}</p>
             ${pad()}
             ${strip(seq)}
           </div>`;
      } else {
        const n = hits.length - N, h = hits.slice(N).filter(Boolean).length;
        root.innerHTML =
          `<div class="mind-col">
             <p class="mind-step stamp">${tr('Round 2 of 2', 'Раунд 2 из 2')} · ${n} / ${N2}</p>
             <p class="mind-big">${tr(`The machine guessed <b>${h}</b> of ${n}`, `Машина угадала <b>${h}</b> из ${n}`)}</p>
             <p class="mind-sub">${n
               ? tr(`The bet was on ${KEYS[lastBet]}: ${hits[hits.length - 1] ? 'right' : 'wrong'}`,
                    `Ставка была на ${KEYS[lastBet]}: ${hits[hits.length - 1] ? 'угадала' : 'не угадала'}`)
               : tr('The bet is shown after each press', 'Ставка показывается после нажатия')}</p>
             ${pad()}
             ${strip(seq.slice(N), hits.slice(N))}
             <p class="mind-note">${DOT_NOTE}</p>
           </div>`;
      }
      root.querySelectorAll('.oracle-keys button').forEach(b =>
        b.addEventListener('click', e => press(Number(b.dataset.x), e.detail ? 'm' : 'k')));
    }

    function flash(x) {
      const b = root.querySelector(`.oracle-keys button[data-x="${x}"]`);
      if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 90); }
    }

    function renderResult() {
      const coin = Array.from(crypto.getRandomValues(new Uint8Array(N)), v => v & 1);
      const coinHits = oracleHits(coin);
      const h = hits.filter(Boolean).length;
      const ch = coinHits.filter(Boolean).length;
      const me = seqStats(seq), co = seqStats(coin);
      const p = binomTail(N, h);
      const odds = 1 / p;
      const oddsText = odds >= 100
        ? Number(odds.toPrecision(2)).toLocaleString(window.LANG)
        : String(Math.round(odds));
      const verdict = p < 0.05
        ? tr(`The chance of guessing a coin ${h} times out of ${N} is 1 in ${oddsText}.`,
             `Угадать монету ${h} раз из ${N} можно с вероятностью 1 из ${oddsText}.`)
        : tr('This is within chance: the machine guesses a coin about as well.',
             'Это в пределах случайности: монету машина угадывает примерно так же.');
      const pct = v => `${Math.round(v * 100)}%`;
      const range = ([a, b], f = String) => `${f(a)}–${f(b)}`;

      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${tr(`Guessed <b>${h}</b> of ${N}`, `Угадано <b>${h}</b> из ${N}`)}</p>
           <p class="mind-sub">${verdict}</p>
           <table class="mind-table">
             <thead><tr><th></th><th>${tr('You', 'Вы')}</th><th>${tr('Coin', 'Монета')}</th><th>${tr('Typical for a coin', 'Обычно у монеты')}</th></tr></thead>
             <tbody>
               <tr><td>${tr('Machine guessed', 'Машина угадала')}</td><td>${h}</td><td>${ch}</td><td>${range(typical.hit)}</td></tr>
               <tr><td>${tr('Key switches', 'Смена клавиши')}</td><td>${pct(me.switchRate)}</td><td>${pct(co.switchRate)}</td><td>${range(typical.sw, pct)}</td></tr>
               <tr><td>${tr('Longest run', 'Самая длинная серия')}</td><td>${me.longest}</td><td>${co.longest}</td><td>${range(typical.runs)}</td></tr>
               <tr><td>${tr('F presses', 'Нажатий F')}</td><td>${N - me.ones}</td><td>${N - co.ones}</td><td>${range([N - typical.ones[1], N - typical.ones[0]])}</td></tr>
             </tbody>
           </table>
           <h4>${tr('Your presses', 'Ваши нажатия')}</h4>
           ${strip(seq, hits)}
           <h4>${tr(`Coin: ${N} values from a random-number generator`, `Монета: ${N} значений из генератора случайных чисел`)}</h4>
           ${strip(coin, coinHits)}
           <p class="mind-note">${DOT_NOTE}</p>
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Round 2: bet shown after each press', 'Раунд 2: ставка видна после нажатия')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', () => { phase = 'live'; renderPlay(); });
    }

    function renderFinal() {
      const h1 = hits.slice(0, N).filter(Boolean).length;
      const h2 = hits.slice(N).filter(Boolean).length;
      const r1 = Math.round(100 * h1 / N);
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-step stamp">${tr('Round 2 — result', 'Раунд 2 — итог')}</p>
           <p class="mind-big">${tr(`Guessed <b>${h2}</b> of ${N2}`, `Угадано <b>${h2}</b> из ${N2}`)}</p>
           <p class="mind-sub">${tr(`In round 1: ${h1} of ${N} (${r1}%). In round 2 you knew about the program and saw each of its bets.`,
             `В первом раунде — ${h1} из ${N} (${r1}%). Во втором вы знали о программе и видели каждую её ставку.`)}</p>
           <h4>${tr('Round 2', 'Раунд 2')}</h4>
           ${strip(seq.slice(N), hits.slice(N))}
           <h4>${tr('Round 1', 'Раунд 1')}</h4>
           ${strip(seq.slice(0, N), hits.slice(0, N))}
           <p class="mind-note">${DOT_NOTE}</p>
           <button type="button" class="wr-btn wr-btn-quiet mind-go">${tr('Start over', 'Начать заново')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', start);
    }

    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || !(e.code in CODES)) return;
      if (phase !== 'blind' && phase !== 'live') return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) press(CODES[e.code], 'k');
    }
    window.addEventListener('keydown', onKey, true);

    addButton(controls, { label: tr('Start over', 'Начать заново'), onClick: start });
    start();

    return () => {
      window.removeEventListener('keydown', onKey, true);
      root.remove();
    };
  },
});
