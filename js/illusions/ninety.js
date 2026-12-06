'use strict';

ILLUSIONS.push({
  id: 'ninety',
  section: 'mind',
  gated: true,
  title: 'Ninety Percent',
  credit: 'Alpert & Raiffa, 1969/1982; Fischhoff & Beyth, 1975; Hell et al., 1988',
  howto: 'Five questions with numerical answers. For each, give your best guess and two bounds that contain the right answer with 90% probability: so that on average you miss one question in ten. Do not look anything up: the task is an honest estimate of what you know.',
  expect: '“90%” ranges usually contain the answer in about half the questions, not nine in ten, even for people who know about the effect. The second stage tested memory: once they know the right answer, people often recall their guess as closer to it than it was, and remember hitting the range more often than they did. Below the result is what was recorded and what you recalled, question by question.',
  why: [
    'Overprecision is the most robust of the confidence biases. In dozens of studies of students, managers and experts, 90% ranges contain the answer about half the time (Alpert & Raiffa, 1982; Soll & Klayman, 2004; Moore & Healy, 2008). A range is built around the first guess that comes to mind, and the bounds are not pushed far enough from it. Uncertainty feels like “somewhere around here”, not like a list of everything that could be true.',
    'The error is not in not knowing: not knowing the year Galileo died is normal. The error is a range too narrow for how little you know. A width at which nine in ten hit feels like “I know nothing”, and that is exactly why it is not chosen.',
    'Hindsight bias. A guess is not kept in memory as a record. When it has to be recalled, it is rebuilt from what you know now, and now you know the answer, so the rebuilding pulls towards it (Fischhoff & Beyth, 1975; Hell et al., 1988; the RAFT model: Hoffrage, Hertwig & Gigerenzer, 2000). If a guess was remembered exactly there is no shift, so exact recalls are counted separately. The same mechanism makes you remember hitting: the right answer now seems obvious, so it “surely” was inside.',
    'Without a record neither bias can be noticed: recalling past forecasts, a person checks them against a memory that has already been corrected.',
  ],
  ru: {
    title: 'Девяносто процентов',
    credit: 'Алперт и Райффа, 1969/1982; Фишхофф и Бейт, 1975; Хелл и др., 1988',
    howto: 'Пять вопросов с числовым ответом. На каждый дайте лучшую догадку и две границы, между которыми правильный ответ лежит с вероятностью 90%: так, чтобы в среднем ошибиться в одном вопросе из десяти. Ничего не ищите — задача в честной оценке собственного знания.',
    expect: 'Диапазоны «на 90%» обычно содержат ответ примерно в половине вопросов, а не в девяти из десяти — и у тех, кто знает об этом эффекте. Второй этап проверял память: узнав правильный ответ, люди часто вспоминают свою догадку ближе к нему, чем она была, и помнят себя попавшими в диапазон чаще, чем попали на самом деле. Под итогом — что было записано и что вы вспомнили, по каждому вопросу.',
    why: [
      'Избыточная точность (overprecision) — самое устойчивое из искажений уверенности. В десятках исследований на студентах, менеджерах и экспертах 90-процентные диапазоны содержат ответ примерно в половине случаев (Alpert & Raiffa, 1982; Soll & Klayman, 2004; Moore & Healy, 2008). Диапазон строится от первой пришедшей в голову догадки, и границы отодвигаются от неё недостаточно далеко. Неуверенность ощущается как «где-то около», а не как перечень всего, что могло бы быть правдой.',
      'Ошибка не в незнании: не знать год смерти Галилея нормально. Ошибка в том, что диапазон слишком узок для того, насколько мало вы знаете. Ширина, при которой девять из десяти попадают, ощущается как «я ничего не знаю» — и именно поэтому её не выбирают.',
      'Знание задним числом (hindsight bias). Догадка не хранится в памяти как запись. Когда её нужно вспомнить, она восстанавливается из того, что вы знаете сейчас, а сейчас вы знаете ответ — и восстановление тянется к нему (Fischhoff & Beyth, 1975; Hell и др., 1988; модель RAFT: Hoffrage, Hertwig & Gigerenzer, 2000). Если догадка запомнилась точно, сдвига нет, поэтому точные воспоминания посчитаны отдельно. Тот же механизм заставляет помнить себя попавшим: правильный ответ кажется теперь очевидным, а значит, он «наверняка» был внутри.',
      'Без записи ни одно из этих искажений нельзя заметить: вспоминая прошлые прогнозы, человек сверяется с памятью, которая уже исправлена.',
    ],
  },

  mount(stage, controls, { reveal }) {
    const N = 5;
    const SEEN = 'ninety-seen';

    const root = document.createElement('div');
    root.className = 'mind';
    stage.appendChild(root);

    // Four-digit numbers stay ungrouped, so years read as 1642, not 1,642.
    const fmt = v => v.toLocaleString(window.LANG, { maximumFractionDigits: 2, useGrouping: Math.abs(v) >= 10000 });
    const unit = it => (it.unit ? ' ' + it.unit : '');
    const num = s => parseNum(s, window.LANG === 'en');
    const RANGE_NOTE = tr('The answer lies between the bounds with 90% probability.', 'Ответ лежит между границами с вероятностью 90%.');

    let phase, items, i, ans, predicted;

    function readSeen() {
      try { return JSON.parse(localStorage.getItem(SEEN) || '[]'); } catch (e) { return []; }
    }
    function markSeen() {
      try {
        const s = new Set(readSeen());
        items.forEach(it => s.add(it.id));
        localStorage.setItem(SEEN, JSON.stringify([...s]));
      } catch (e) { /* storage unavailable */ }
    }

    function start() {
      let seen = readSeen();
      if (seen.length > NINE_ITEMS.length - N) seen = [];     // pool exhausted: start over
      items = pickItems(N, seen).map(loc);
      ans = items.map(() => ({}));
      phase = 'ask'; i = 0;
      render();
    }

    // Number fields: Enter moves to the next field, and on the last one presses `go`.
    function wireFields(fields, go, check) {
      const update = () => { go.disabled = !check(); };
      fields.forEach((f, k) => {
        f.addEventListener('input', update);
        f.addEventListener('keydown', e => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          if (k < fields.length - 1) fields[k + 1].focus();
          else if (!go.disabled) go.click();
        });
      });
      update();
      fields[0].focus();
    }

    const field = (cls, label) =>
      `<label class="ninety-field"><span>${label}</span>` +
      `<input class="${cls}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`;

    function renderAsk() {
      const it = items[i];
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-step stamp">${tr(`Question ${i + 1} of ${N}`, `Вопрос ${i + 1} из ${N}`)}</p>
           <p class="mind-big ninety-q">${it.q}</p>
           <p class="mind-sub">${it.unit || '&nbsp;'}</p>
           <div class="ninety-fields">
             ${field('lo', tr('Lower bound', 'Нижняя граница'))}
             ${field('mid', tr('Best guess', 'Лучшая догадка'))}
             ${field('hi', tr('Upper bound', 'Верхняя граница'))}
           </div>
           <p class="mind-note ninety-msg">${RANGE_NOTE}</p>
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Next', 'Дальше')}</button>
         </div>`;
      const [lo, mid, hi] = ['lo', 'mid', 'hi'].map(c => root.querySelector('input.' + c));
      const go = root.querySelector('.mind-go');
      const msg = root.querySelector('.ninety-msg');
      const check = () => {
        const v = [lo, mid, hi].map(f => num(f.value));
        [lo, mid, hi].forEach((f, k) => f.classList.toggle('bad', f.value.trim() !== '' && v[k] === null));
        if (v.includes(null)) return false;
        const order = v[0] <= v[1] && v[1] <= v[2];
        msg.textContent = order
          ? RANGE_NOTE
          : tr('Error. Needed: lower bound ≤ guess ≤ upper bound.', 'Ошибка. Нужно: нижняя граница ≤ догадка ≤ верхняя граница.');
        msg.classList.toggle('bad', !order);
        return order;
      };
      go.addEventListener('click', () => {
        Object.assign(ans[i], { lo: num(lo.value), mid: num(mid.value), hi: num(hi.value) });
        if (++i === N) phase = 'predict';
        render();
      });
      wireFields([lo, mid, hi], go, check);
    }

    function renderPredict() {
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-big">${tr(`How many of your ${N} ranges contain the right answer?`, `Сколько из ${N} ваших диапазонов содержат правильный ответ?`)}</p>
           <p class="mind-sub">${tr(`Your estimate, from 0 to ${N}.`, `Ваша оценка, от 0 до ${N}.`)}</p>
           <div class="ninety-fields one">${field('n', tr('Hits', 'Попаданий'))}</div>
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Show the answers', 'Показать ответы')}</button>
         </div>`;
      const f = root.querySelector('input.n');
      const go = root.querySelector('.mind-go');
      const val = () => {
        const v = num(f.value);
        return v !== null && Number.isInteger(v) && v >= 0 && v <= N ? v : null;
      };
      go.addEventListener('click', () => {
        predicted = val();
        phase = 'recall'; i = 0;
        markSeen();
        render();
      });
      wireFields([f], go, () => val() !== null);
    }

    function renderRecall() {
      const it = items[i];
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-step stamp">${tr(`Answer ${i + 1} of ${N}`, `Ответ ${i + 1} из ${N}`)}</p>
           <p class="mind-sub ninety-recall-q">${it.q}</p>
           <p class="mind-big"><b>${fmt(it.a)}</b>${unit(it)}</p>
           <p class="mind-note">${tr('Recall, without looking anything up, what you wrote.', 'Вспомните без подсказок, что вы написали.')}</p>
           <div class="ninety-fields one">${field('r', tr('Your best guess was', 'Ваша лучшая догадка была'))}</div>
           <p class="ninety-ask">${tr('Was the right answer inside your range?', 'Правильный ответ попал в ваш диапазон?')}</p>
           <div class="ninety-yn">
             <button type="button" class="wr-btn wr-btn-quiet" data-v="1">${tr('Inside', 'Попал')}</button>
             <button type="button" class="wr-btn wr-btn-quiet" data-v="0">${tr('Outside', 'Не попал')}</button>
           </div>
         </div>`;
      const f = root.querySelector('input.r');
      const yn = [...root.querySelectorAll('.ninety-yn button')];
      const update = () => {
        const ok = num(f.value) !== null;
        f.classList.toggle('bad', f.value.trim() !== '' && !ok);
        yn.forEach(b => { b.disabled = !ok; });
      };
      f.addEventListener('input', update);
      f.addEventListener('keydown', e => { if (e.key === 'Enter' && !yn[0].disabled) yn[0].focus(); });
      yn.forEach(b => b.addEventListener('click', () => {
        Object.assign(ans[i], { recall: num(f.value), saidHit: b.dataset.v === '1' });
        if (++i === N) { phase = 'result'; reveal(); }
        render();
      }));
      update();
      f.focus();
    }

    function row(it, a) {
      const hit = a.lo <= it.a && it.a <= a.hi;
      const d = drift(a.mid, a.recall, it.a);
      let lo = Math.min(a.lo, it.a, a.recall), hi = Math.max(a.hi, it.a, a.recall);
      const pad = Math.max((hi - lo) * 0.06, Math.abs(hi) * 0.01, 0.5);
      lo -= pad; hi += pad;
      const x = v => `${(100 * (v - lo) / (hi - lo)).toFixed(2)}%`;
      const memo = tr({
        exact: 'recalled exactly',
        hit: `recalled ${fmt(a.recall)}`,
        toward: `recalled ${fmt(a.recall)}, ${Math.round(100 * d.shift)}% closer to the answer`,
        away: `recalled ${fmt(a.recall)}, further from the answer`,
      }, {
        exact: 'вспомнили точно',
        hit: `вспомнили ${fmt(a.recall)}`,
        toward: `вспомнили ${fmt(a.recall)} — на ${Math.round(100 * d.shift)}% ближе к ответу`,
        away: `вспомнили ${fmt(a.recall)} — дальше от ответа`,
      })[d.kind];
      const said = a.saidHit === hit ? ''
        : tr(` · you thought it was ${a.saidHit ? 'inside' : 'outside'}`, ` · считали, что ${a.saidHit ? 'попали' : 'не попали'}`);
      return `<div class="ninety-row ${hit ? 'hit' : 'miss'}">
          <p class="ninety-row-q">${it.q}</p>
          <div class="ninety-track">
            <span class="ninety-range" style="left:${x(a.lo)};width:calc(${x(a.hi)} - ${x(a.lo)})"></span>
            <span class="ninety-mark mid" style="left:${x(a.mid)}"></span>
            <span class="ninety-mark rec" style="left:${x(a.recall)}"></span>
            <span class="ninety-mark ans" style="left:${x(it.a)}"></span>
          </div>
          <p class="ninety-row-meta">${tr(
            `<b>${hit ? 'Hit' : 'Miss'}</b> · answer ${fmt(it.a)}${unit(it)} · range ${fmt(a.lo)}–${fmt(a.hi)} · guess ${fmt(a.mid)}, ${memo}${said}`,
            `<b>${hit ? 'Попал' : 'Мимо'}</b> · ответ ${fmt(it.a)}${unit(it)} · диапазон ${fmt(a.lo)}–${fmt(a.hi)} · догадка ${fmt(a.mid)}, ${memo}${said}`)}</p>
        </div>`;
    }

    function renderResult() {
      const hits = items.filter((it, k) => ans[k].lo <= it.a && it.a <= ans[k].hi).length;
      const said = ans.filter(a => a.saidHit).length;
      const ds = items.map((it, k) => drift(ans[k].mid, ans[k].recall, it.a));
      const count = kind => ds.filter(d => d.kind === kind).length;
      const moved = ds.filter(d => d.kind === 'toward' || d.kind === 'away');
      const med = median(moved.map(d => d.shift));

      const p = binomCdf(N, 0.9, hits);
      const pct = decimal(100 * p, p < 0.01 ? 2 : 1);
      const calib = p >= 0.2
        ? tr('For 90% ranges this is the expected result.', 'Для 90-процентных диапазонов это ожидаемый результат.')
        : tr(`If the ranges really were 90% ranges, ${hits} or fewer hits would come up ${p < 0.001 ? 'less than once in a thousand' : `with probability ${pct}%`}.`,
             `Будь диапазоны действительно 90-процентными, ${hits} или меньше попаданий выпадало бы ${p < 0.001 ? 'реже чем в одном случае из тысячи' : `с вероятностью ${pct}%`}.`);

      const memLines = [
        tr(`You recalled hitting ${said} of ${N}; in fact you hit ${hits}.`, `Вы вспомнили, что попали в ${said} из ${N}; на деле — в ${hits}.`),
        tr(`Guesses recalled exactly: ${count('exact')} of ${N}.`, `Точно вспомнили догадку: ${count('exact')} из ${N}.`) +
          (moved.length ? tr(` Of those recalled inexactly, ${count('toward')} moved towards the answer, ${count('away')} away from it.`,
                             ` Из вспомненных неточно ${count('toward')} сдвинулись к ответу, ${count('away')} — от ответа.`) : ''),
        med !== null ? tr(`Median shift: ${Math.round(100 * med)}% of the way from the guess to the answer.`,
                          `Медианный сдвиг: ${Math.round(100 * med)}% пути от догадки к ответу.`) : '',
      ].filter(Boolean);

      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${tr(`Inside the range: <b>${hits}</b> of ${N}`, `В диапазон попало <b>${hits}</b> из ${N}`)}</p>
           <p class="mind-sub">${tr(`You expected ${predicted}.`, `Вы ожидали ${predicted}.`)} ${calib}</p>
           <h4>${tr('Memory of your own answers', 'Память о собственных ответах')}</h4>
           ${memLines.map(t => `<p class="ninety-line">${t}</p>`).join('')}
           <h4>${tr('By question', 'По вопросам')}</h4>
           <div class="ninety-legend">
             <span><i class="ninety-range"></i>${tr('your range', 'ваш диапазон')}</span>
             <span><i class="ninety-mark mid"></i>${tr('guess', 'догадка')}</span>
             <span><i class="ninety-mark rec"></i>${tr('recalled guess', 'вспомненная догадка')}</span>
             <span><i class="ninety-mark ans"></i>${tr('answer', 'ответ')}</span>
           </div>
           ${items.map((it, k) => row(it, ans[k])).join('')}
           <button type="button" class="wr-btn wr-btn-quiet mind-go">${tr('New questions', 'Новые вопросы')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', start);
    }

    function render() {
      root.scrollTop = 0;
      ({ ask: renderAsk, predict: renderPredict, recall: renderRecall, result: renderResult })[phase]();
    }

    addButton(controls, { label: tr('New questions', 'Новые вопросы'), onClick: start });
    start();

    return () => root.remove();
  },
});
