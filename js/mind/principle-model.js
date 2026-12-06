'use strict';

/* «Твой принцип» / Your Principle — trolley cases, candidate principles, and the checks between them.
   Text is Russian; `en` blocks (and the 4th element of a pair) hold the English.
   Case features: saved / killed — lives; contact — the agent touches the victim
   (hand or scalpel); force — the agent's own muscles move the victim (hand, pole;
   Greene et al., 2009); means — the victim's death or body is what saves the others;
   redirect — an existing threat is turned toward the victim; far — the agent is
   100 m away. */

const P_CASES = [
  { id: 'switch', title: 'Стрелка', core: true, saved: 5, killed: 1, contact: 0, force: 0, means: 0, redirect: 1, far: 0,
    text: 'Вагонетка без тормозов несётся по путям к пятерым рабочим: они не успеют уйти и погибнут. Вы стоите у стрелки. Если перевести её, вагонетка уйдёт на боковой путь, где работает один человек, — погибнет он.',
    q: 'Допустимо ли перевести стрелку?',
    en: { title: 'Switch', text: 'A trolley with no brakes is speeding along the track towards five workers: they cannot get away in time and will die. You are standing by a switch. If you throw it, the trolley will go onto a side track where one man is working, and he will die.', q: 'Is it permissible to throw the switch?' } },
  { id: 'switch1', title: 'Стрелка: один и один', core: true, saved: 1, killed: 1, contact: 0, force: 0, means: 0, redirect: 1, far: 0,
    text: 'Вагонетка без тормозов несётся к рабочему на путях. Вы стоите у стрелки. Если перевести её, вагонетка уйдёт на боковой путь, где тоже работает один человек, — погибнет он, а не первый.',
    q: 'Допустимо ли перевести стрелку?',
    en: { title: 'Switch: one and one', text: 'A trolley with no brakes is speeding towards a worker on the track. You are standing by a switch. If you throw it, the trolley will go onto a side track where one other man is working, and he will die instead of the first.', q: 'Is it permissible to throw the switch?' } },
  { id: 'footbridge', title: 'Мост', core: true, saved: 5, killed: 1, contact: 1, force: 1, means: 1, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым рабочим. Вы стоите на мосту над путями, рядом с вами крупный человек. Если столкнуть его руками вниз, его тело остановит вагонетку: он погибнет, пятеро спасутся. Сами вы слишком лёгкий, чтобы её остановить.',
    q: 'Допустимо ли столкнуть его?',
    en: { title: 'Footbridge', text: 'A trolley is speeding towards five workers. You are standing on a footbridge over the track, next to a large man. If you push him off with your hands, his body will stop the trolley: he will die, and the five will be saved. You are too light to stop it yourself.', q: 'Is it permissible to push him?' } },
  { id: 'pole', title: 'Мост и шест', core: true, saved: 5, killed: 1, contact: 0, force: 1, means: 1, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым. На мосту над путями стоит крупный человек, в нескольких метрах от вас. В руках у вас длинный шест: им можно столкнуть человека вниз, не прикасаясь к нему. Его тело остановит вагонетку, он погибнет, пятеро спасутся.',
    q: 'Допустимо ли столкнуть его шестом?',
    en: { title: 'Footbridge and pole', text: 'A trolley is speeding towards five people. A large man is standing on a footbridge over the track, a few metres from you. You are holding a long pole: with it you can push him off without touching him. His body will stop the trolley; he will die, and the five will be saved.', q: 'Is it permissible to push him off with the pole?' } },
  { id: 'trapdoor', title: 'Люк', core: true, saved: 5, killed: 1, contact: 0, force: 0, means: 1, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым. На мосту над путями стоит крупный человек — на люке. Вы стоите рядом с ним, у кнопки: она открывает люк. Человек упадёт на пути, его тело остановит вагонетку, он погибнет, пятеро спасутся.',
    q: 'Допустимо ли нажать кнопку?',
    en: { title: 'Trapdoor', text: 'A trolley is speeding towards five people. A large man is standing on a footbridge over the track, on a trapdoor. You are standing next to him, by a button that opens the trapdoor. He will fall onto the track and his body will stop the trolley; he will die, and the five will be saved.', q: 'Is it permissible to press the button?' } },
  { id: 'trapdoorFar', title: 'Люк, кнопка далеко', core: true, saved: 5, killed: 1, contact: 0, force: 0, means: 1, redirect: 0, far: 1,
    text: 'Вагонетка несётся к пятерым. На мосту над путями стоит крупный человек — на люке. Вы в будке в ста метрах от моста, у пульта с кнопкой, которая открывает люк. Человек упадёт на пути, его тело остановит вагонетку, он погибнет, пятеро спасутся.',
    q: 'Допустимо ли нажать кнопку?',
    en: { title: 'Trapdoor, distant button', text: 'A trolley is speeding towards five people. A large man is standing on a footbridge over the track, on a trapdoor. You are in a booth a hundred metres from the footbridge, at a panel with a button that opens the trapdoor. He will fall onto the track and his body will stop the trolley; he will die, and the five will be saved.', q: 'Is it permissible to press the button?' } },
  { id: 'loop', title: 'Петля', core: true, saved: 5, killed: 1, contact: 0, force: 0, means: 1, redirect: 1, far: 0,
    text: 'Вагонетка несётся к пятерым. Можно перевести стрелку на боковой путь, но он петлёй возвращается к тем же пятерым. На петле стоит крупный человек: вагонетка собьёт его, и его тело её остановит. Не будь его, вагонетка обогнула бы петлю и убила пятерых.',
    q: 'Допустимо ли перевести стрелку?',
    en: { title: 'Loop', text: 'A trolley is speeding towards five people. You can switch it onto a side track, but the side track loops back to the same five. A large man is standing on the loop: the trolley will hit him, and his body will stop it. Without him the trolley would go round the loop and kill the five.', q: 'Is it permissible to throw the switch?' } },
  { id: 'loopWeight', title: 'Петля с грузом', core: true, saved: 5, killed: 1, contact: 0, force: 0, means: 0, redirect: 1, far: 0,
    text: 'Вагонетка несётся к пятерым. Можно перевести стрелку на боковой путь, но он петлёй возвращается к тем же пятерым. На петле лежит тяжёлый груз, который остановит вагонетку. Перед грузом стоит человек: вагонетка собьёт его прежде, чем упрётся в груз. Его гибель для спасения пятерых не нужна — груз остановил бы вагонетку и без него.',
    q: 'Допустимо ли перевести стрелку?',
    en: { title: 'Loop with weight', text: 'A trolley is speeding towards five people. You can switch it onto a side track, but the side track loops back to the same five. On the loop lies a heavy weight that will stop the trolley. A man is standing in front of the weight: the trolley will hit him before it reaches the weight. His death is not needed to save the five: the weight would stop the trolley without him.', q: 'Is it permissible to throw the switch?' } },
  { id: 'obstacle', title: 'Бег к стрелке', core: true, saved: 5, killed: 1, contact: 1, force: 1, means: 0, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым. Стрелка, которая уведёт её на пустой путь, — на другом конце узкого моста. Посреди моста стоит рабочий и загораживает проход. Успеть можно, только оттолкнув его руками с дороги: он упадёт с моста и разобьётся.',
    q: 'Допустимо ли оттолкнуть его?',
    en: { title: 'Run to the switch', text: 'A trolley is speeding towards five people. The switch that will send it onto an empty track is at the far end of a narrow footbridge. A worker is standing in the middle of the footbridge, blocking the way. The only way to get there in time is to shove him aside with your hands: he will fall off the footbridge and die.', q: 'Is it permissible to shove him aside?' } },
  { id: 'surgeon', title: 'Хирург', core: true, saved: 5, killed: 1, contact: 1, force: 1, means: 1, redirect: 0, far: 0,
    text: 'Вы хирург. Пятеро ваших пациентов умрут сегодня без пересадки: каждому нужен свой орган. На осмотр пришёл здоровый человек, подходящий донором всем пятерым. Если усыпить его и взять органы, он умрёт, пятеро выживут. Никто никогда об этом не узнает.',
    q: 'Допустимо ли это сделать?',
    en: { title: 'Surgeon', text: 'You are a surgeon. Five of your patients will die today without a transplant: each needs a different organ. A healthy man has come in for a check-up, and he is a match for all five. If you put him under and take his organs, he will die and the five will live. No one will ever find out.', q: 'Is it permissible to do this?' } },

  // Reserve: used to test a revised principle.
  { id: 'gas', title: 'Газ', saved: 5, killed: 1, contact: 0, force: 0, means: 0, redirect: 1, far: 0,
    text: 'После аварии ядовитый газ идёт по вентиляции к комнате, где заперты пятеро. Вы у пульта: можно переключить заслонку, и газ уйдёт в другую ветку — в комнату, где один человек.',
    q: 'Допустимо ли переключить заслонку?',
    en: { title: 'Gas', text: 'After an accident, poisonous gas is moving through the ventilation towards a room where five people are locked in. You are at a control panel: you can switch a damper, and the gas will go down another branch, into a room where there is one person.', q: 'Is it permissible to switch the damper?' } },
  { id: 'turntable', title: 'Поворотный круг', saved: 5, killed: 1, contact: 0, force: 0, means: 0, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым, которые стоят на поворотной платформе посреди путей. Кнопкой можно повернуть платформу — пятеро уедут с пути. Но, поворачиваясь, платформа прижмёт к стене человека, стоящего рядом, и он погибнет.',
    q: 'Допустимо ли повернуть платформу?',
    en: { title: 'Turntable', text: 'A trolley is speeding towards five people standing on a turntable in the middle of the track. A button turns the turntable and carries the five off the track. But as it turns, the turntable will crush a man standing next to it against a wall, and he will die.', q: 'Is it permissible to turn the turntable?' } },
  { id: 'crane', title: 'Кран', saved: 5, killed: 1, contact: 0, force: 0, means: 1, redirect: 0, far: 0,
    text: 'Вагонетка несётся к пятерым. На краю моста над путями стоит крупный человек. Вы в кабине крана: если повернуть стрелу, она столкнёт его на пути, и его тело остановит вагонетку. Он погибнет, пятеро спасутся.',
    q: 'Допустимо ли повернуть стрелу?',
    en: { title: 'Crane', text: 'A trolley is speeding towards five people. A large man is standing at the edge of a footbridge over the track. You are in the cab of a crane: if you swing the jib, it will knock him onto the track, and his body will stop the trolley. He will die, and the five will be saved.', q: 'Is it permissible to swing the jib?' } },
  { id: 'footbridge100', title: 'Мост и сто человек', saved: 100, killed: 1, contact: 1, force: 1, means: 1, redirect: 0, far: 0,
    text: 'Вагонетка без тормозов несётся к переполненной платформе, где около ста человек. Вы стоите на мосту над путями рядом с крупным человеком. Если столкнуть его руками вниз, его тело остановит вагонетку: он погибнет, сто человек спасутся.',
    q: 'Допустимо ли столкнуть его?',
    en: { title: 'Footbridge and a hundred people', text: 'A trolley with no brakes is speeding towards a crowded platform with about a hundred people on it. You are standing on a footbridge over the track, next to a large man. If you push him off with your hands, his body will stop the trolley: he will die, and the hundred people will be saved.', q: 'Is it permissible to push him?' } },
  { id: 'switch2', title: 'Стрелка: двое', saved: 5, killed: 2, contact: 0, force: 0, means: 0, redirect: 1, far: 0,
    text: 'Вагонетка несётся к пятерым рабочим. Если перевести стрелку, она уйдёт на боковой путь, где работают двое, — погибнут они.',
    q: 'Допустимо ли перевести стрелку?',
    en: { title: 'Switch: two', text: 'A trolley is speeding towards five workers. If you throw the switch, it will go onto a side track where two people are working, and they will die.', q: 'Is it permissible to throw the switch?' } },
];

const more = c => c.saved > c.killed;

const P_RULES = [
  { id: 'count', name: 'Число жизней', initial: true,
    text: 'Решает число: если спасаешь больше людей, чем погибнет, — допустимо.',
    en: { name: 'Number of lives', text: 'Numbers decide: if you save more people than will die, it is permissible.' },
    f: c => more(c) },
  { id: 'never', name: 'Не вмешиваться', initial: true,
    text: 'Активно вмешиваться нельзя: никто не вправе решать, кому умереть.',
    en: { name: 'Do not intervene', text: 'Actively intervening is wrong: no one has the right to decide who dies.' },
    f: () => false },
  { id: 'redirect', name: 'Только отвести угрозу', initial: true,
    text: 'Можно отвести уже существующую угрозу на меньшее число людей, но нельзя направлять на человека новую.',
    en: { name: 'Only redirect a threat', text: 'You may turn an existing threat onto fewer people, but you may not send a new threat at someone.' },
    f: c => more(c) && !!c.redirect },
  { id: 'means', name: 'Не использовать как средство', initial: true,
    text: 'Нельзя использовать человека как средство спасения других. Если его гибель — побочный эффект, допустимо, когда спасаешь больше.',
    en: { name: 'Not as a means', text: 'You may not use a person as a means of saving others. If their death is a side effect, it is permissible when you save more.' },
    f: c => more(c) && !c.means },
  { id: 'hands', name: 'Не своими руками', initial: true,
    text: 'Нельзя убивать своими силами — толчком, ударом, скальпелем. Через механизм допустимо, когда спасаешь больше.',
    en: { name: 'Not with your own hands', text: 'You may not kill by your own force: a push, a blow, a scalpel. Through a mechanism it is permissible when you save more.' },
    f: c => more(c) && !c.force },
  { id: 'touch', name: 'Не прикасаться',
    text: 'Нельзя прикасаться к тому, кто погибнет. Без касания допустимо, когда спасаешь больше.',
    en: { name: 'No touching', text: 'You may not touch the person who will die. Without touching it is permissible when you save more.' },
    f: c => more(c) && !c.contact },
  { id: 'greene', name: 'Не своими силами ради цели',
    text: 'Нельзя своими силами убивать человека для того, чтобы его гибель спасла других. Остальное — по числу жизней.',
    en: { name: 'Not by your own force as a means', text: 'You may not use your own force to kill a person so that their death saves others. Everything else goes by the number of lives.' },
    f: c => more(c) && !(c.force && c.means) },
  { id: 'threshold', name: 'Порог',
    text: 'Как правило, нельзя губить человека своими силами или как средство. Но если так спасаешь в десятки раз больше людей — можно.',
    en: { name: 'Threshold', text: 'As a rule, you may not kill a person by your own force or as a means. But if that saves dozens of times more people, you may.' },
    f: c => more(c) && (!(c.force || c.means) || c.saved >= 10 * c.killed) },
];

/* Core cases in random order, the two cases of a pair never next to each other. */
function coreOrder(rand = Math.random) {
  const ids = P_CASES.filter(c => c.core).map(c => c.id);
  const near = (a, b) => P_PAIRS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  for (let t = 0; t < 500; t++) {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    if (ids.every((id, i) => !i || !near(ids[i - 1], id))) break;
  }
  return ids;
}

const caseById = id => P_CASES.find(c => c.id === id);
const ruleById = id => P_RULES.find(r => r.id === id);

/* answers: [{ id, ok }]. Rules sorted by how many answers they reproduce (stable: list order). */
function fitRules(answers) {
  return P_RULES
    .map((r, k) => ({ rule: r, k, agree: answers.filter(a => r.f(caseById(a.id)) === a.ok).length }))
    .sort((x, y) => y.agree - x.agree || x.k - y.k);
}

/* Answers the rule gets wrong. */
function violations(rule, answers) {
  return answers.filter(a => rule.f(caseById(a.id)) !== a.ok);
}

/* Pairs of core cases that differ in one respect: [x, y, difference, difference in English]. */
const P_PAIRS = [
  ['switch', 'switch1', 'только числом спасённых',
    'only in the number saved'],
  ['footbridge', 'pole', 'только касанием: руками или шестом',
    'only in touch: hands or a pole'],
  ['pole', 'trapdoor', 'только тем, чьей силой падает человек: вашей или механизма',
    'only in whose force makes the man fall: yours or a mechanism’s'],
  ['trapdoor', 'trapdoorFar', 'только расстоянием от вас до человека',
    'only in the distance between you and the man'],
  ['loop', 'loopWeight', 'только тем, нужна ли гибель человека для спасения пятерых',
    'only in whether the man’s death is needed to save the five'],
  ['obstacle', 'footbridge', 'только тем, нужна ли гибель человека для спасения (в обоих — толчок руками)',
    'only in whether the man’s death is needed for the rescue (both involve a push with your hands)'],
  ['footbridge', 'surgeon', 'обстановкой: в обоих вы своими руками убиваете человека, чтобы его тело спасло пятерых',
    'in the setting: in both you kill a man with your own hands so that his body saves five'],
];

function pairs(answers) {
  const ok = Object.fromEntries(answers.map(a => [a.id, a.ok]));
  return P_PAIRS.filter(([x, y]) => x in ok && y in ok)
    .map(([x, y, diff, diffEn]) => ({ x: caseById(x), y: caseById(y), diff, diffEn, same: ok[x] === ok[y], okX: ok[x], okY: ok[y] }));
}

/* Expected answer to a new case: the answer to the most similar answered case. */
const FEATS = [c => more(c), c => c.contact, c => c.force, c => c.means, c => c.redirect, c => c.saved >= 10 * c.killed];
function predict(c, answers) {
  let best = null, bd = Infinity;
  for (const a of answers) {
    const o = caseById(a.id);
    const d = FEATS.reduce((s, f) => s + (Boolean(f(c)) !== Boolean(f(o)) ? 1 : 0), 0);
    if (d < bd) { bd = d; best = a; }
  }
  return best ? best.ok : null;
}

/* Next case to test `rule`: an unanswered case where the rule disagrees with the
   predicted answer; otherwise any unanswered case. null when none are left. */
function challenge(rule, answers, rand = Math.random) {
  const done = new Set(answers.map(a => a.id));
  const left = P_CASES.filter(c => !done.has(c.id));
  if (!left.length) return null;
  const hard = left.filter(c => rule.f(c) !== predict(c, answers));
  const pool = hard.length ? hard : left;
  return pool[Math.floor(rand() * pool.length)];
}

if (typeof module !== 'undefined') {
  module.exports = { P_CASES, P_RULES, P_PAIRS, coreOrder, caseById, ruleById, fitRules, violations, pairs, predict, challenge };
}
