/* bounce-timeline: what LevelSwitch::update() sees every 100 ms - the raw contact (bounce, a wave), the sample
 * points, the counter sameCount_ and the debounced state stableOk_ (3 samples to trip, 30 to recover). Lesson 3.2.6. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bounce-timeline'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 150, DX = 40;                            // one sample = 100 ms = 40 px
  const x = (k) => X0 + k * DX;
  // samples k = 0..19: 1 = HIGH (open, level OK), 0 = LOW (closed, low water)
  const raw = [1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  D.text(20, 24, I('Water drops; the float bounces, then a wave lifts it once', 'L’eau baisse ; le flotteur rebondit, puis une vague le soulève une fois'), { weight: 700, size: 15 });
  D.text(20, 80, I('raw pin', 'broche brute'), { weight: 700, size: 13 });
  D.text(20, 190, 'sameCount_', { weight: 700, size: 13, cls: 'dg-mono' });
  D.text(20, 290, 'stableOk_', { weight: 700, size: 13, cls: 'dg-mono' });
  // raw waveform
  const pts = []; raw.forEach((v, k) => { const y = v ? 60 : 100; pts.push([x(k), y], [x(k + 1), y]); });
  D.wire(pts, { cls: 'sig', info: I('The contact as the pin reads it: HIGH = open = level OK, LOW = closed = low water. Short changes are bounce or waves.', 'Le contact tel que la broche le lit : HIGH = ouvert = niveau OK, LOW = fermé = eau basse. Les changements brefs sont des rebonds ou des vagues.') });
  D.note(x(20) + 6, 60, 'HIGH'); D.note(x(20) + 6, 100, 'LOW');
  // samples, counter, state (computed with the firmware rule)
  let last = 1, same = 5, ok = 1; const okPts = [];
  raw.forEach((v, k) => {
    if (v === last) same = Math.min(same + 1, 255); else { last = v; same = 1; }
    const need = v ? 30 : 3;
    if (same >= need) ok = v;
    D.dot(x(k) + DX / 2, v ? 60 : 100);
    D.text(x(k) + DX / 2, 190, String(same), { anchor: 'middle', size: 13, weight: same >= need ? 700 : 400 });
    okPts.push([x(k), ok ? 270 : 310], [x(k + 1), ok ? 270 : 310]);
  });
  D.wire(okPts, { cls: 'data', info: I('The accepted state. It turns to LOW WATER only after 3 identical LOW samples in a row; the bounce and the single wave never reach it.', 'L’état accepté. Il passe à EAU BASSE seulement après 3 échantillons LOW identiques de suite ; les rebonds et la vague isolée ne l’atteignent jamais.') });
  D.note(x(20) + 6, 270, 'OK'); D.note(x(20) + 6, 310, 'LOW');
  for (let k = 0; k <= 20; k += 5) { D.wire([[x(k), 340], [x(k), 348]], { cls: 'gnd' }); D.text(x(k), 362, (k * 100) + ' ms', { anchor: 'middle', size: 11 }); }
  D.box(x(4), 120, 3 * DX, 40, { title: I('3 LOW → accept', '3 LOW → accepter'), size: 12, r: 4,
    info: I('Three LOW samples in a row (400, 500 and 600 ms): the counter reaches DEBOUNCE_SAMPLES = 3 and the state changes to LOW WATER. The single LOW at 200 ms was bounce: the counter went back to 1.', 'Trois échantillons LOW de suite (400, 500 et 600 ms) : le compteur atteint DEBOUNCE_SAMPLES = 3 et l’état passe à EAU BASSE. Le LOW isolé à 200 ms était un rebond : le compteur est revenu à 1.') });
  D.box(x(9), 120, 4 * DX, 40, { title: I('wave: counter restarts', 'vague : le compteur repart'), size: 12, r: 4,
    info: I('One HIGH sample: the counter restarts at 1. To go back to OK it would need 30 HIGH samples in a row (RECOVER_SAMPLES, 3 s).', 'Un échantillon HIGH : le compteur repart à 1. Pour revenir à OK, il faudrait 30 échantillons HIGH de suite (RECOVER_SAMPLES, 3 s).') });
  D.note(x(20) - 4, 220, I('dots = one update() every 100 ms (safety task)', 'points = un update() toutes les 100 ms (tâche sécurité)'), { anchor: 'end' });
};
