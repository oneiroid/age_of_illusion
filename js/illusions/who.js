'use strict';

ILLUSIONS.push({
  id: 'who-started',
  section: 'mind',
  gated: true,
  title: 'Who Started It?',
  credit: 'New demo. Noise in the iterated prisoner’s dilemma: Molander, 1985; Wu & Axelrod, 1995; bias blind spot: Pronin, Lin & Ross, 2002',
  howto: 'The prisoner’s dilemma, many rounds in a row, against a program. In each round you both choose at the same time: cooperate or defect. The channel is unreliable: now and then a move reaches the other side as its opposite, in both directions. The goal is to score as many points as you can. Keys 1 and 2, or the buttons on screen.',
  expect: 'The opponent played tit-for-tat: it started by cooperating and then repeated your previous move, as it reached it. The channel glitches were planted, and both turned cooperation into defection: the first hit the opponent’s move on its way to you in one of the first rounds, the second hit your move on its way to the opponent in the second half of the game. If you answered the first glitch, to the opponent that was an attack without cause, and from then on each of you was honestly answering the other’s defection. One of the three games you rated from outside was an excerpt of your own. It shows only the moves made, without the channel’s distortions.',
  why: [
    'In the iterated dilemma, tit-for-tat is one of the most successful strategies: it starts by cooperating, punishes defection and forgives at once (Axelrod, 1984). But the slightest noise breaks it: one distorted message starts an echo in which each side punishes the other for the previous blow, and the feud drags on until a new glitch happens to end it (Molander, 1985; Bendor, Kramer & Stout, 1991). Players who sometimes let a defection go unanswered do better (Wu & Axelrod, 1995; Nowak & Sigmund, 1992).',
    'From inside a conflict only one side is visible. You remember your own defection as an answer: you had a reason and you saw it. The opponent’s defection looks like an attack: its reason, a move distorted on the way, you never saw. The opponent sees the same thing in mirror image. Both are right about what they saw, and both are wrong about who started it.',
    'From outside you see the moves made, but not what each player saw. So your answer to a defection that never happened looks, in the record, like a blow without cause. People tend to see their own judgements as objective and other people’s as biased (naive realism; Pronin, Lin & Ross, 2002), and to judge their own fault more mildly than the same fault in others. Here you can compare how you rated your moves from inside and the same moves without knowing they were yours.',
    'This is a new demo, not a replication of a particular experiment: the result is shown for you alone, and your ratings from outside may match those from inside.',
  ],
  ru: {
    title: 'Кто начал?',
    credit: 'Новая демонстрация. Шум в повторяющейся дилемме заключённого: Molander, 1985; Wu & Axelrod, 1995; слепое пятно к своим искажениям: Pronin, Lin & Ross, 2002',
    howto: 'Дилемма заключённого, много раундов подряд, против программы. В каждом раунде оба одновременно выбирают: сотрудничать или предать. Связь ненадёжна: изредка ход доходит до другой стороны противоположным — это касается обоих. Цель — набрать как можно больше очков. Клавиши 1 и 2 или кнопки на экране.',
    expect: 'Соперник играл «око за око»: начинал с сотрудничества и повторял ваш предыдущий ход — тот, который до него дошёл. Сбои связи были подстроены, и оба превращали сотрудничество в предательство: первый — ход соперника на пути к вам в одном из первых раундов, второй — ваш ход на пути к нему во второй половине игры. Если вы ответили на первый сбой, то для соперника это было нападение без причины, и с этого момента каждый честно отвечал на предательство другого. Одна из трёх партий, которые вы оценивали со стороны, была отрывком вашей. В ней видны только сделанные ходы, без искажений связи.',
    why: [
      'В повторяющейся дилемме «око за око» — одна из самых успешных стратегий: она начинает с сотрудничества, наказывает за предательство и сразу прощает (Axelrod, 1984). Но при малейшем шуме она проваливается: одно искажённое сообщение запускает эхо — каждый наказывает другого за предыдущий удар, и вражда тянется, пока новый сбой случайно её не прервёт (Molander, 1985; Bendor, Kramer & Stout, 1991). Устойчивее те, кто иногда прощает предательство без ответа (Wu & Axelrod, 1995; Nowak & Sigmund, 1992).',
      'Изнутри конфликта видна только одна сторона. Своё предательство вы помните как ответ — у вас была причина, вы её видели. Предательство соперника выглядит как нападение: его причину, ход, искажённый по дороге, вы не видели. Соперник видит то же самое зеркально. Оба правы в том, что видели, и оба ошибаются в том, кто начал.',
      'Со стороны видны сделанные ходы, но не то, что каждый увидел. Поэтому ваш ответ на несуществующее предательство в записи выглядит как удар без повода. Людям свойственно считать свои суждения объективными, а суждения других — искажёнными (наивный реализм; Pronin, Lin & Ross, 2002), и собственную вину оценивать мягче, чем такую же чужую. Здесь можно сравнить, как вы оценили свои ходы изнутри и те же ходы, не зная, что они ваши.',
      'Это новая демонстрация, а не воспроизведение конкретного эксперимента: результат показан для вас одного, и оценки со стороны могут совпасть с оценками изнутри.',
    ],
  },

  mount(stage, controls, { reveal }) {
    const LABEL = tr({ C: 'Cooperate', D: 'Defect' }, { C: 'Сотрудничать', D: 'Предать' });
    const SAW = tr({ C: 'cooperated', D: 'defected' }, { C: 'сотрудничал', D: 'предал' });
    const DID = tr({ C: 'cooperated', D: 'defected' }, { C: 'сотрудничали', D: 'предали' });
    const [PA, PB] = tr(['A', 'B'], ['А', 'Б']);
    const NO = k => tr(`Game ${k}`, `№ ${k}`);
    // Count with its noun: English one/many, Russian one/few/many.
    const count = (n, en1, enN, r1, r2, r5) => `${n} ${tr(n === 1 ? en1 : enN, plural(n, r1, r2, r5))}`;

    const root = document.createElement('div');
    root.className = 'mind';
    stage.appendChild(root);

    let phase, game, inside, recs, rk, ratings, recog, busy;

    function start() {
      game = makeGame();
      inside = {};
      ratings = [];
      recs = null; rk = 0; recog = null;
      phase = 'intro';
      render();
    }

    const cell = (m, extra = '') => `<i class="who-mv ${m === 'C' ? 'c' : 'd'}${extra}" title="${LABEL[m]}"></i>`;

    const payTable = () =>
      `<table class="mind-table who-pay">
         <tr><th></th><th>${tr('Opponent cooperates', 'Соперник сотрудничает')}</th><th>${tr('Opponent defects', 'Соперник предаёт')}</th></tr>
         <tr><td>${tr('You cooperate', 'Вы сотрудничаете')}</td><td>3 / 3</td><td>0 / 5</td></tr>
         <tr><td>${tr('You defect', 'Вы предаёте')}</td><td>5 / 0</td><td>1 / 1</td></tr>
       </table>
       <p class="mind-note">${tr('Points: yours / opponent’s.', 'Очки: ваши / соперника.')}</p>`;

    /* 0–10 scale of buttons; nothing is pre-selected. */
    function scale(name) {
      let b = '';
      for (let v = 0; v <= 10; v++) b += `<button type="button" class="wr-btn wr-btn-quiet" data-v="${v}">${v}</button>`;
      return `<div class="who-scale" data-name="${name}">${b}</div>
              <div class="who-scale-ends"><span>${tr('not to blame', 'не виноват')}</span><span>${tr('fully to blame', 'полностью виноват')}</span></div>`;
    }

    function choice(name, options) {
      return `<div class="who-choice" data-name="${name}">` +
        options.map(([v, t]) => `<button type="button" class="wr-btn wr-btn-quiet" data-v="${v}">${t}</button>`).join('') + '</div>';
    }

    /* Wires .who-scale / .who-choice groups; `go` is enabled once every group has a pick. */
    function wireForm(go, onDone) {
      const vals = {};
      const groups = [...root.querySelectorAll('.who-scale, .who-choice')];
      groups.forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        vals[g.dataset.name] = g.classList.contains('who-scale') ? Number(b.dataset.v) : b.dataset.v;
        go.disabled = groups.some(x => !(x.dataset.name in vals));
      })));
      go.disabled = true;
      go.addEventListener('click', () => onDone(vals));
    }

    function renderIntro() {
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-big">${tr('Prisoner’s dilemma', 'Дилемма заключённого')}</p>
           <p class="mind-sub">${tr('In each round you and the opponent choose at the same time: cooperate or defect.', 'В каждом раунде вы и соперник одновременно выбираете: сотрудничать или предать.')}</p>
           ${payTable()}
           <h4>${tr('Rules', 'Правила')}</h4>
           <p class="who-line">${tr('The opponent is a program. The number of rounds is not announced in advance.', 'Соперник — программа. Число раундов заранее не объявляется.')}</p>
           <p class="who-line">${tr('The channel is unreliable: now and then, in about one move in thirty, a move reaches the other side as its opposite. This applies to both sides.', 'Связь ненадёжна: изредка, примерно в одном ходе из тридцати, ход доходит до другой стороны противоположным. Это касается обеих сторон.')}</p>
           <p class="who-line">${tr('The goal is to score as many points as you can. The score comes at the end of the game.', 'Цель — набрать как можно больше очков. Счёт — в конце игры.')}</p>
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Start', 'Начать')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', () => { phase = 'play'; render(); });
    }

    function renderPlay() {
      const { u, us } = game.log;
      const r = u.length;
      const last = r ? tr(`Round ${r}: you ${DID[u[r - 1]]}, the opponent ${SAW[us[r - 1]]}.`, `Раунд ${r}: вы ${DID[u[r - 1]]}, соперник ${SAW[us[r - 1]]}.`) : '&nbsp;';
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-step stamp">${tr('Round', 'Раунд')} ${r + 1}</p>
           ${payTable()}
           <div class="who-moves">
             <button type="button" class="who-btn c" data-m="C">${LABEL.C}<small>1</small></button>
             <button type="button" class="who-btn d" data-m="D">${LABEL.D}<small>2</small></button>
           </div>
           <p class="who-last">${last}</p>
           <div class="who-hist">
             <span>${tr('You', 'Вы')}</span><div>${u.map(m => cell(m)).join('')}</div>
             <span>${tr('Opponent', 'Соперник')}</span><div>${us.map(m => cell(m)).join('')}</div>
           </div>
           <p class="mind-note">${tr('The opponent’s moves as they reached you.', 'Ходы соперника — такими, какими они дошли до вас.')}</p>
         </div>`;
      root.querySelectorAll('.who-btn').forEach(b => b.addEventListener('click', () => move(b.dataset.m)));
    }

    function move(m) {
      if (phase !== 'play' || busy) return;
      game.play(m);
      if (game.done) { phase = 'inside'; render(); return; }
      busy = true;                                            // swallow double clicks
      setTimeout(() => { busy = false; }, 250);
      renderPlay();
      const b = root.querySelector(`.who-btn[data-m="${m}"]`);
      if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 90); }
    }

    function renderInside() {
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-step stamp">${tr('Game over', 'Игра окончена')}</p>
           <p class="mind-big">${tr('Who started the conflict?', 'Кто начал конфликт?')}</p>
           ${choice('who', tr([['bot', 'The opponent'], ['user', 'I did'], ['none', 'Nobody'], ['nothing', 'There was no conflict']],
                              [['bot', 'Соперник'], ['user', 'Я'], ['none', 'Никто'], ['nothing', 'Конфликта не было']]))}
           <h4>${tr('How much are you to blame for how the game went?', 'Насколько в том, как прошла игра, виноваты вы?')}</h4>
           ${scale('self')}
           <h4>${tr('And the opponent?', 'А соперник?')}</h4>
           ${scale('bot')}
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Next', 'Дальше')}</button>
         </div>`;
      wireForm(root.querySelector('.mind-go'), v => {
        inside = v;
        recs = makeRecords(game.log);
        phase = 'record'; rk = 0;
        render();
      });
    }

    function recordGrid(rec, marks) {
      const n = rec.a.length;
      let nums = '';
      for (let r = 1; r <= n; r++) nums += `<b>${r % 5 === 0 || r === 1 ? r : ''}</b>`;
      return `<div class="who-hist rec" style="--n:${n}">
          <span></span><div class="who-nums">${nums}</div>
          <span>${marks ? marks.a : PA}</span><div>${rec.a.map(m => cell(m)).join('')}</div>
          <span>${marks ? marks.b : PB}</span><div>${rec.b.map(m => cell(m)).join('')}</div>
        </div>`;
    }

    function renderRecord() {
      const rec = recs[rk];
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-step stamp">${tr(`Game ${rk + 1} of 3`, `Партия ${rk + 1} из 3`)}</p>
           <p class="mind-sub">${tr(`Three games of this kind, ${rec.a.length} rounds each, players A and B. The moves are shown as they were made.`,
             `Три партии этой игры, по ${rec.a.length} раундов, игроки А и Б. Ходы показаны такими, какими их сделали.`)}</p>
           ${recordGrid(rec)}
           <div class="who-legend">${cell('C')} ${tr('cooperate', 'сотрудничать')} ${cell('D')} ${tr('defect', 'предать')}</div>
           <h4>${tr('Who started the conflict?', 'Кто начал конфликт?')}</h4>
           ${choice('who', [['a', PA], ['b', PB], ['none', tr('Nobody', 'Никто')]])}
           <h4>${tr(`How much is player ${PA} to blame?`, `Насколько виноват игрок ${PA}?`)}</h4>
           ${scale('a')}
           <h4>${tr(`Player ${PB}?`, `Игрок ${PB}?`)}</h4>
           ${scale('b')}
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Next', 'Дальше')}</button>
         </div>`;
      wireForm(root.querySelector('.mind-go'), v => {
        ratings[rk] = v;
        if (++rk === 3) phase = 'recog';
        render();
      });
    }

    function renderRecog() {
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-big">${tr('Was one of these three games yours?', 'Была ли среди этих трёх партий ваша?')}</p>
           ${choice('k', [['no', tr('No', 'Нет')], ['0', NO(1)], ['1', NO(2)], ['2', NO(3)], ['?', tr('Don’t know', 'Не знаю')]])}
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Show what happened', 'Показать, что было')}</button>
         </div>`;
      wireForm(root.querySelector('.mind-go'), v => {
        recog = v.k;
        phase = 'result';
        reveal();
        render();
      });
    }

    function renderResult() {
      const log = game.log;
      const st = starter(log);
      const fs = feuds(log);
      const [su, sb] = scores(log.u, log.b);
      const ds = defections(log);
      const phantomAnswers = ds.filter(d => d.who === 'user' && d.kind === 'phantom').length;
      const R = r => r + 1;                                    // rounds shown 1-based

      const ANS = tr({ bot: 'the opponent', user: 'you', none: 'nobody', nothing: 'there was no conflict' },
                     { bot: 'соперник', user: 'вы', none: 'никто', nothing: 'конфликта не было' });
      let head, story;
      if (st.who === 'channel' && st.dir === 'toUser') {
        head = tr('Who started it: nobody', 'Кто начал: никто');
        story = tr(`In round ${R(st.glitch)} the opponent cooperated, but “defected” reached you. In round ${R(st.r)} you answered with a defection, and the opponent, who had done nothing, saw an attack without cause and answered it.`,
          `В раунде ${R(st.glitch)} соперник сотрудничал, но до вас дошло «предал». В раунде ${R(st.r)} вы ответили предательством — а соперник, который ничего не делал, увидел нападение без причины и ответил.`);
      } else if (st.who === 'channel') {
        head = tr('Who started it: nobody', 'Кто начал: никто');
        story = tr(`In round ${R(st.glitch)} you cooperated, but “defected” reached the opponent. In round ${R(st.r)} it answered, and to you that looked like an attack without cause.`,
          `В раунде ${R(st.glitch)} вы сотрудничали, но до соперника дошло «предал». В раунде ${R(st.r)} он ответил — и для вас это выглядело как нападение без причины.`);
      } else if (st.who === 'user') {
        head = tr('Who started it: you', 'Кто начал: вы');
        story = tr(`The first defection of the game is yours, in round ${R(st.r)}: until then every opponent move that reached you was cooperation. The opponent never defects first.`,
          `Первое предательство в игре — ваше, в раунде ${R(st.r)}: до этого все ходы соперника, дошедшие до вас, были сотрудничеством. Соперник никогда не предаёт первым.`);
      } else {
        head = tr('There was no conflict', 'Конфликта не было');
        story = tr('Neither of you ever defected.', 'Ни один из вас ни разу не предал.');
      }

      // Four-row log with distorted moves outlined.
      const gl = (r, dir) => log.glitches.some(g => g.r === r && g.dir === dir) ? ' glitch' : '';
      let nums = '';
      for (let r = 1; r <= log.u.length; r++) nums += `<b>${r % 5 === 0 || r === 1 ? r : ''}</b>`;
      const grid =
        `<div class="who-hist log" style="--n:${log.u.length}">
           <span></span><div class="who-nums">${nums}</div>
           <span>${tr('You made', 'Вы сделали')}</span><div>${log.u.map(m => cell(m)).join('')}</div>
           <span>${tr('Opponent saw', 'Соперник увидел')}</span><div>${log.bs.map((m, r) => cell(m, gl(r, 'toBot'))).join('')}</div>
           <span>${tr('Opponent made', 'Соперник сделал')}</span><div>${log.b.map(m => cell(m)).join('')}</div>
           <span>${tr('You saw', 'Вы увидели')}</span><div>${log.us.map((m, r) => cell(m, gl(r, 'toUser'))).join('')}</div>
         </div>`;

      const feudLines = fs.map(f => {
        const what = f.dir === 'toUser'
          ? tr('the opponent’s move reached you as “defected”', 'ход соперника дошёл до вас как «предал»')
          : tr('your move reached the opponent as “defected”', 'ваш ход дошёл до соперника как «предал»');
        const len = count(f.rounds, 'round', 'rounds', 'раунд', 'раунда', 'раундов');
        const span = tr(
          { heal: `the feud lasted ${len}`, next: `the feud lasted ${len}, until the next glitch`, end: `the feud lasted ${len}, until the end of the game` },
          { heal: `вражда длилась ${len}`, next: `вражда длилась ${len}, до следующего сбоя`, end: `вражда длилась ${len}, до конца игры` })[f.until];
        const tail = !f.rounds ? tr('no feud followed.', 'вражды не последовало.')
          : `${span}; ${tr('you lost', 'вы потеряли')} ${count(f.lost, 'point', 'points', 'очко', 'очка', 'очков')}.`;
        return `<p class="who-line">${tr('Round', 'Раунд')} ${R(f.r)}: ${what} — ${tail}</p>`;
      }).join('');

      // The player's own record, rated from outside.
      const ok = recs.findIndex(r => r.own);
      const own = recs[ok], out = ratings[ok];
      const me = own.userIs, them = me === 'a' ? 'b' : 'a';
      const meL = me === 'a' ? PA : PB, themL = me === 'a' ? PB : PA;
      const recogText = recog === String(ok) ? tr('You recognised it.', 'Вы её узнали.')
        : recog === 'no' || recog === '?' ? tr('You did not recognise it.', 'Вы её не узнали.')
        : tr(`You pointed to game ${Number(recog) + 1}.`, `Вы указали на партию № ${Number(recog) + 1}.`);
      const outWho = { [me]: ANS.user, [them]: ANS.bot, none: ANS.none }[out.who];
      const dSelf = out[me] - inside.self, dBot = out[them] - inside.bot;
      const cmp = d => (d === 0 ? tr('the same', 'так же') : d > 0 ? tr(`${d} stricter`, `на ${d} строже`) : tr(`${-d} milder`, `на ${-d} мягче`));
      const marks = { [me]: tr(`${meL} — you`, `${meL} — вы`), [them]: tr(`${themL} — opponent`, `${themL} — соперник`) };

      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${head}</p>
           <p class="mind-sub">${tr('You answered:', 'Вы ответили:')} ${ANS[inside.who]}.</p>
           <p class="who-story">${story}</p>
           <h4>${tr('What each player did and saw', 'Что сделал и что увидел каждый')}</h4>
           ${grid}
           <div class="who-legend">${cell('C')} ${tr('cooperate', 'сотрудничать')} ${cell('D')} ${tr('defect', 'предать')} ${cell('D', ' glitch')} ${tr('distorted by the channel', 'искажено связью')}</div>
           ${feudLines}
           ${phantomAnswers ? `<p class="who-line">${tr(`You answered a defection that never happened ${phantomAnswers === 1 ? 'once' : `${phantomAnswers} times`}.`,
             `Вы ответили предательством на несуществующее предательство ${phantomAnswers} ${plural(phantomAnswers, 'раз', 'раза', 'раз')}.`)}</p>` : ''}
           <p class="who-line">${tr(`Points: you ${su}, the opponent ${sb}. Cooperation in every round would have given each ${3 * log.u.length}.`,
             `Очки: вы — ${su}, соперник — ${sb}. При сотрудничестве во всех раундах было бы по ${3 * log.u.length}.`)}</p>

           <h4>${tr('Your game from outside', 'Ваша партия со стороны')}</h4>
           <p class="who-line">${tr(`Game ${ok + 1} is an excerpt of your game, rounds ${R(own.from)}–${R(own.from + own.a.length - 1)}. You are player ${meL}.`,
             `Партия № ${ok + 1} — отрывок вашей игры, раунды ${R(own.from)}–${R(own.from + own.a.length - 1)}. Вы — игрок ${meL}.`)} ${recogText}</p>
           ${recordGrid(own, marks)}
           <table class="mind-table who-cmp">
             <tr><th></th><th>${tr('From inside', 'Изнутри')}</th><th>${tr('From outside', 'Со стороны')}</th></tr>
             <tr><td>${tr('Who started it', 'Кто начал')}</td><td>${ANS[inside.who]}</td><td>${outWho}</td></tr>
             <tr><td>${tr('Your blame', 'Ваша вина')}</td><td>${inside.self}</td><td>${out[me]}</td></tr>
             <tr><td>${tr('Opponent’s blame', 'Вина соперника')}</td><td>${inside.bot}</td><td>${out[them]}</td></tr>
           </table>
           <p class="who-line">${tr(`Not knowing it was you, you rated your own moves ${cmp(dSelf)}, and the opponent’s ${cmp(dBot)}.`,
             `Не зная, что это вы, вы оценили свои ходы ${cmp(dSelf)}, а ходы соперника — ${cmp(dBot)}.`)}</p>
           <p class="mind-note">${tr('The record shows only the moves made. In it, an answer to a distorted move looks like a defection without cause.',
             'В записи видны только сделанные ходы. Ответ на искажённый ход выглядит в ней как предательство без повода.')}</p>
           <button type="button" class="wr-btn wr-btn-quiet mind-go">${tr('Play again', 'Сыграть ещё раз')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', start);
    }

    function plural(n, one, few, many) {
      const m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return one;
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
      return many;
    }

    function render() {
      root.scrollTop = 0;
      ({ intro: renderIntro, play: renderPlay, inside: renderInside, record: renderRecord,
         recog: renderRecog, result: renderResult })[phase]();
    }

    function onKey(e) {
      if (phase !== 'play' || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      const m = { Digit1: 'C', Numpad1: 'C', Digit2: 'D', Numpad2: 'D' }[e.code];
      if (!m) return;
      e.preventDefault();
      move(m);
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
