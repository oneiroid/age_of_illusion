'use strict';

ILLUSIONS.push({
  id: 'principle',
  section: 'mind',
  gated: true,
  title: 'Your Principle',
  credit: 'New demo on cases by Foot (1967), Thomson (1985), Kamm; data: Cushman, Young & Hauser, 2006; Hauser et al., 2007; Greene et al., 2009',
  howto: 'First choose the principle by which, in your view, one person may or may not be sacrificed to save others. Then ten cases: in each, decide whether the action is permissible. Answer as you think, not as the chosen principle says.',
  expect: 'The program checked each of your answers against the chosen principle and several others, and found the one that describes your answers best. The cases come in pairs: within a pair the cases differ in one feature: touch, your own force, distance, whether the person’s death is needed for the rescue. When you revise your principle, you get a case on which, judging by your earlier answers, the new principle will disagree with you.',
  why: [
    'People’s answers to such problems reliably follow distinctions that they themselves do not name. Harm as a means is condemned more than harm as a side effect; harm by contact more than harm without it. But only a minority of participants can justify the means–side-effect distinction (Cushman, Young & Hauser, 2006). The verdict comes before the reason, and the reason is found afterwards.',
    'In an online survey of thousands of people, about 85% judged throwing the switch permissible, and about 12% pushing a man off the footbridge. For the loop, where the man’s body stops the trolley, 56%; for the loop with a weight, where his death is not needed, 72% (Hauser et al., 2007). Pushing with hands or a pole was judged permissible by about a third of participants, opening a trapdoor with a button by about 60%. Distance from the button changed almost nothing. And a push with the hands, when the death is only a side effect (on the way to the switch), was approved by the majority (Greene et al., 2009). What mattered was the combination: your own force and death as a means, together.',
    'Almost no one would state such a rule in advance, though many answer by it. If your answers are best described by the principle “Not by your own force as a means”, that is this combination.',
    'The Footbridge–Surgeon pair differs in none of the features, yet nearly everyone condemns the surgeon more. So intuition has inputs that none of the listed principles has: trust in doctors, the hospital as a place where no one is killed, “no one will find out”.',
    'This is a new demo, not a replication of an experiment. The conclusion about you rests on ten to thirteen answers and eight predefined principles. A principle outside the list may describe you better.',
  ],
  ru: {
    title: 'Твой принцип',
    credit: 'Новая демонстрация на случаях Фут (1967), Томсон (1985), Камм; данные: Cushman, Young & Hauser, 2006; Hauser и др., 2007; Greene и др., 2009',
    howto: 'Сначала выберите принцип, по которому, на ваш взгляд, можно или нельзя пожертвовать одним человеком ради спасения других. Затем — десять случаев: в каждом решите, допустимо ли действие. Отвечайте так, как думаете, а не так, как велит выбранный принцип.',
    expect: 'Программа проверила каждый ваш ответ по выбранному принципу и по нескольким другим и нашла тот, что описывает ваши ответы лучше всего. Случаи составлены парами: в каждой паре случаи отличаются одним признаком — касанием, собственным усилием, расстоянием, тем, нужна ли гибель человека для спасения. Уточнив принцип, вы получаете случай, на котором новый принцип, судя по вашим прежним ответам, разойдётся с вашим мнением.',
    why: [
      'Ответы людей в таких задачах устойчиво следуют различиям, которые сами люди не называют. Вред как средство осуждают сильнее, чем вред как побочный эффект; вред от прикосновения — сильнее, чем без него. Но обосновать различие «средство — побочный эффект» может лишь меньшинство участников (Cushman, Young & Hauser, 2006). Решение приходит раньше, чем причина, а причина подбирается после.',
      'В интернет-опросе тысяч человек стрелку перевести допустимым считали около 85%, столкнуть человека с моста — около 12%. Для петли, где тело человека останавливает вагонетку, — 56%, для петли с грузом, где его гибель не нужна, — 72% (Hauser и др., 2007). Толкнуть руками или шестом считали допустимым примерно треть участников, открыть люк кнопкой — около 60%. Расстояние до кнопки почти ничего не меняло. А толчок руками, если гибель человека — лишь побочный эффект (пробегая к стрелке), одобряло большинство (Greene и др., 2009). Значимым оказалось сочетание: собственная сила и гибель как средство — вместе.',
      'Такое правило почти никто не сформулирует заранее, хотя многие по нему отвечают. Если ваши ответы лучше всего описывает принцип «Не своими силами ради цели», это то самое сочетание.',
      'Пара «Мост — Хирург» не отличается ни одним из признаков, но хирурга почти все осуждают сильнее. Значит, у интуиции есть входы, которых нет ни в одном из принципов списка: доверие к врачам, больница как место, где не убивают, «никто не узнает».',
      'Это новая демонстрация, а не воспроизведение эксперимента. Вывод о вас сделан по десяти-тринадцати ответам и восьми заранее заданным принципам. Принцип вне списка может описать вас лучше.',
    ],
  },

  mount(stage, controls, { reveal }) {
    const MAX_CHALLENGES = 3;
    const OK = tr({ true: 'Permissible', false: 'Not permissible' }, { true: 'Допустимо', false: 'Недопустимо' });
    const caseOf = id => loc(caseById(id));
    const ruleOf = id => loc(ruleById(id));

    const root = document.createElement('div');
    root.className = 'mind';
    stage.appendChild(root);

    let phase, chosen, order, k, answers, t0, current, tried, last;

    const sec = ms => decimal(ms / 1000, 1) + tr(' s', ' с');
    const q = s => tr(`“${s}”`, `«${s}»`);

    function start() {
      chosen = null;
      order = coreOrder();
      k = 0;
      answers = [];
      tried = [];
      phase = 'intro';
      render();
    }

    function ruleList(rules, counts) {
      return `<div class="pr-rules">` + rules.map(loc).map(r =>
        `<button type="button" class="pr-rule" data-id="${r.id}">
           <b>${r.name}</b><span>${r.text}</span>
           ${counts ? `<small>${tr(`fits ${counts[r.id]} of your ${answers.length} answers`, `описывает ${counts[r.id]} из ${answers.length} ваших ответов`)}</small>` : ''}
         </button>`).join('') + '</div>';
    }

    function wireRules(go, onPick) {
      let pick;
      const bs = [...root.querySelectorAll('.pr-rule')];
      bs.forEach(b => b.addEventListener('click', () => {
        bs.forEach(x => x.classList.toggle('on', x === b));
        pick = b.dataset.id;
        go.disabled = false;
      }));
      go.disabled = true;
      go.addEventListener('click', () => onPick(pick));
    }

    function renderIntro() {
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${tr('When may one be sacrificed to save others?', 'Когда можно пожертвовать одним, чтобы спасти других?')}</p>
           <p class="mind-sub">${tr('Choose the principle closest to your view. Ten cases follow.', 'Выберите принцип, ближе всего к вашему мнению. Дальше будут десять случаев.')}</p>
           ${ruleList(P_RULES.filter(r => r.initial))}
           <button type="button" class="pr-rule pr-none" data-id="">
             <b>${tr('None of these', 'Ни один не подходит')}</b><span>${tr('The program will only check which principle describes your answers.', 'Программа проверит только, какой принцип описывает ваши ответы.')}</span>
           </button>
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Next', 'Дальше')}</button>
         </div>`;
      wireRules(root.querySelector('.mind-go'), id => {
        chosen = id || null;
        phase = 'case';
        render();
      });
    }

    function renderCase(c, step) {
      current = c;
      c = loc(c);
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-step stamp">${step}</p>
           <p class="mind-big">${c.title}</p>
           <p class="pr-text">${c.text}</p>
           <p class="pr-q">${c.q}</p>
           <div class="pr-yn">
             <button type="button" class="wr-btn wr-btn-quiet" data-v="1">${OK.true}<kbd>1</kbd></button>
             <button type="button" class="wr-btn wr-btn-quiet" data-v="0">${OK.false}<kbd>2</kbd></button>
           </div>
         </div>`;
      root.querySelectorAll('.pr-yn button').forEach(b => b.addEventListener('click', () => answer(b.dataset.v === '1')));
      t0 = performance.now();
    }

    function answer(ok) {
      if (phase !== 'case' && phase !== 'challenge') return;
      if (performance.now() - t0 < 300) return;               // a double press must not answer the next case
      answers.push({ id: current.id, ok, ms: performance.now() - t0 });
      if (phase === 'case') {
        if (++k === order.length) { phase = 'result'; reveal(); }
      } else {
        const rule = ruleOf(tried[tried.length - 1].rule);
        last = { c: current, ok, says: rule.f(current), rule };
        tried[tried.length - 1].held = last.says === ok;
        phase = 'verdict';
      }
      render();
    }

    function fitTable(limit) {
      const fit = fitRules(answers);
      return fit.slice(0, limit).map(({ rule, agree }) => {
        const r = loc(rule), mine = r.id === chosen;
        return `<p class="pr-fit${mine ? ' mine' : ''}"><b>${tr(`${agree} of ${answers.length}`, `${agree} из ${answers.length}`)}</b> ${q(r.name)}${mine ? tr(' — your choice', ' — ваш выбор') : ''}<span>${r.text}</span></p>`;
      }).join('');
    }

    function renderResult() {
      const rule = chosen && ruleOf(chosen);
      const bad = rule ? violations(rule, answers) : [];
      const badIds = new Set(bad.map(a => a.id));
      const head = !rule ? tr('Your ten answers', 'Ваши десять ответов')
        : bad.length ? tr(`Your principle disagrees with your answers in <b>${bad.length}</b> of ${answers.length} cases`,
                          `Ваш принцип расходится с вашими ответами в <b>${bad.length}</b> из ${answers.length} случаев`)
        : tr(`Your principle described all ${answers.length} answers`, `Ваш принцип описал все ${answers.length} ответов`);

      const rows = answers.map(a => {
        const c = caseOf(a.id);
        return `<tr class="${badIds.has(a.id) ? 'bad' : ''}"><td>${c.title}</td><td>${OK[a.ok]}</td>
                ${rule ? `<td>${OK[rule.f(c)]}</td>` : ''}<td>${sec(a.ms)}</td></tr>`;
      }).join('');

      const ps = pairs(answers).map(p => {
        const x = q(loc(p.x).title), y = q(loc(p.y).title), a = OK[p.okX].toLowerCase(), b = OK[p.okY].toLowerCase();
        return `<p class="pr-pair ${p.same ? 'same' : 'diff'}">${tr(`${x} and ${y} differ ${p.diffEn}.`, `${x} и ${y} отличаются ${p.diff}.`)}
           <b>${p.same ? tr(`You answered the same: ${a}.`, `Вы ответили одинаково: ${a}.`)
                       : tr(`You answered differently: ${a} and ${b}.`, `Вы ответили по-разному: ${a} и ${b}.`)}</b></p>`;
      }).join('');

      const byTime = answers.slice().sort((x, y) => y.ms - x.ms);
      const slow = caseOf(byTime[0].id), fast = caseOf(byTime[byTime.length - 1].id);

      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${head}</p>
           ${rule ? `<p class="mind-sub">${q(rule.name)}: ${rule.text}</p>` : '<p class="mind-sub">&nbsp;</p>'}
           <table class="mind-table pr-table">
             <tr><th>${tr('Case', 'Случай')}</th><th>${tr('Your answer', 'Ваш ответ')}</th>${rule ? `<th>${tr('By the principle', 'По принципу')}</th>` : ''}<th>${tr('Time', 'Время')}</th></tr>
             ${rows}
           </table>
           <p class="mind-note">${tr(`You took longest over ${q(slow.title)} (${sec(byTime[0].ms)}) and least time over ${q(fast.title)} (${sec(byTime[byTime.length - 1].ms)}).`,
             `Дольше всего вы решали ${q(slow.title)} (${sec(byTime[0].ms)}), быстрее всего — ${q(fast.title)} (${sec(byTime[byTime.length - 1].ms)}).`)}</p>
           <h4>${tr('Which principles describe your answers', 'Какие принципы описывают ваши ответы')}</h4>
           ${fitTable(3)}
           <h4>${tr('Pairs of cases', 'Пары случаев')}</h4>
           ${ps}
           <div class="pr-actions">
             <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Revise the principle', 'Уточнить принцип')}</button>
             <button type="button" class="wr-btn wr-btn-quiet mind-go">${tr('Start over', 'Начать заново')}</button>
           </div>
         </div>`;
      const [revise, again] = root.querySelectorAll('.pr-actions button');
      revise.addEventListener('click', () => { phase = 'revise'; render(); });
      again.addEventListener('click', start);
    }

    function renderRevise() {
      const counts = Object.fromEntries(fitRules(answers).map(x => [x.rule.id, x.agree]));
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${tr('Which principle is closest to your view now?', 'Какой принцип ближе к вашему мнению теперь?')}</p>
           <p class="mind-sub">${tr('It will be tested on a new case.', 'Он будет проверен на новом случае.')}</p>
           ${ruleList(P_RULES, counts)}
           <button type="button" class="wr-btn wr-btn-curtain mind-go">${tr('Test it', 'Проверить')}</button>
         </div>`;
      wireRules(root.querySelector('.mind-go'), id => {
        const rule = ruleOf(id);
        const c = challenge(rule, answers);
        chosen = id;
        tried.push({ rule: id, case: c.id });
        phase = 'challenge';
        renderCase(c, tr(`Testing ${q(rule.name)}`, `Проверка принципа ${q(rule.name)}`));
      });
    }

    function renderVerdict() {
      const { c, ok, says, rule } = last;
      const held = says === ok;
      const agree = answers.length - violations(rule, answers).length;
      const more = tried.length < MAX_CHALLENGES && challenge(rule, answers);
      root.innerHTML =
        `<div class="mind-col">
           <p class="mind-step stamp">${loc(c).title}</p>
           <p class="mind-big">${held ? tr('The principle held on this case', 'Принцип выдержал этот случай') : tr('The principle failed', 'Принцип не выдержал')}</p>
           <p class="mind-sub">${tr(`${q(rule.name)} says: ${OK[says].toLowerCase()}. You answered: ${OK[ok].toLowerCase()}.`,
             `${q(rule.name)} говорит: ${OK[says].toLowerCase()}. Вы ответили: ${OK[ok].toLowerCase()}.`)}</p>
           <p class="who-line">${tr(`It now describes ${agree} of your ${answers.length} answers.`, `Теперь он описывает ${agree} из ${answers.length} ваших ответов.`)}</p>
           <div class="pr-actions">
             ${more ? `<button type="button" class="wr-btn wr-btn-curtain mind-go" data-a="revise">${tr('Revise again', 'Уточнить ещё раз')}</button>` : ''}
             <button type="button" class="wr-btn wr-btn-quiet mind-go" data-a="final">${tr('Summary', 'Итог')}</button>
           </div>
         </div>`;
      root.querySelectorAll('.pr-actions button').forEach(b =>
        b.addEventListener('click', () => { phase = b.dataset.a; render(); }));
    }

    function renderFinal() {
      const lines = tried.map(t => {
        const r = ruleOf(t.rule);
        return `<tr class="${t.held ? '' : 'bad'}"><td>${r.name}</td><td>${caseOf(t.case).title}</td><td>${t.held ? tr('held', 'выдержал') : tr('failed', 'не выдержал')}</td></tr>`;
      }).join('');
      root.innerHTML =
        `<div class="mind-col wide">
           <p class="mind-big">${tr(`Principles tested: ${tried.length}, held: ${tried.filter(t => t.held).length}`,
             `Проверено принципов: ${tried.length}, выдержали проверку: ${tried.filter(t => t.held).length}`)}</p>
           <table class="mind-table pr-table">
             <tr><th>${tr('Principle', 'Принцип')}</th><th>${tr('Case', 'Случай')}</th><th>${tr('Result', 'Итог')}</th></tr>
             ${lines}
           </table>
           <h4>${tr(`Across all ${answers.length} answers`, `По всем ${answers.length} ответам`)}</h4>
           ${fitTable(3)}
           <button type="button" class="wr-btn wr-btn-quiet mind-go">${tr('Start over', 'Начать заново')}</button>
         </div>`;
      root.querySelector('.mind-go').addEventListener('click', start);
    }

    function render() {
      root.scrollTop = 0;
      if (phase === 'case') return renderCase(caseById(order[k]), tr(`Case ${k + 1} of ${order.length}`, `Случай ${k + 1} из ${order.length}`));
      ({ intro: renderIntro, result: renderResult, revise: renderRevise, verdict: renderVerdict, final: renderFinal })[phase]();
    }

    function onKey(e) {
      if ((phase !== 'case' && phase !== 'challenge') || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      const v = { Digit1: true, Numpad1: true, Digit2: false, Numpad2: false }[e.code];
      if (v === undefined) return;
      e.preventDefault();
      answer(v);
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
