/* cfg-dosing: the cfg::dosing timings on a time line - boot hold, a 2 s pulse, the mixing wait, re-measure, at most
 * 4 doses per hour; bench values (BENCH_MODE=1, hardware). Lesson 3.2.2. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-dosing'] = function (D) {
  D.size(980, 300);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const x = (s) => 40 + s * 2.3;          // seconds to pixels (0 to about 390 s)

  D.text(20, 24, I('Dosing on the bench (BENCH_MODE = 1, hardware), pH stays below 6.6', 'Dosage sur le banc (BENCH_MODE = 1, matériel), le pH reste sous 6,6'), { weight: 700, size: 15 });
  D.wire([[x(0), 210], [x(390), 210]], { cls: 'gnd' });
  [0, 60, 120, 180, 240, 300, 360].forEach((s) => { D.wire([[x(s), 205], [x(s), 215]], { cls: 'gnd' }); D.text(x(s), 230, s + ' s', { anchor: 'middle', size: 12 }); });

  D.box(x(0), 70, x(90) - x(0), 60, { title: I('boot hold', 'attente au boot'), sub: 'BOOT_HOLD_MS = 90 s',
    info: I('After a reset, no dose until a full mixing wait has passed (on hardware BOOT_HOLD_MS = MIX_WAIT_MS). A board that keeps resetting can never dose continuously. In SIM_MODE it is only 10 s.',
      'Après un reset, aucun dosage avant une attente de mélange complète (sur le matériel BOOT_HOLD_MS = MIX_WAIT_MS). Une carte qui redémarre sans cesse ne peut jamais doser en continu. En SIM_MODE, seulement 10 s.') });
  const cycle = (t0, n) => {
    D.box(x(t0), 150, Math.max(x(t0 + 2) - x(t0), 10), 40, { title: '', info: I('PULSE_MS = 2000: the dosing pump runs 2 s (the driver refuses more than MAX_PULSE_MS = 10 s).', 'PULSE_MS = 2000 : la pompe doseuse tourne 2 s (le pilote refuse plus de MAX_PULSE_MS = 10 s).') });
    D.note(x(t0) + 6, 144, I('pulse ' + n, 'impulsion ' + n), { size: 12 });
    D.box(x(t0 + 2), 70, x(t0 + 92) - x(t0 + 2), 60, { title: I('mixing wait', 'attente de mélange'), sub: 'MIX_WAIT_MS = 90 s',
      info: I('The base must spread in the water before the probe measures again: 90 s in a small bench container, 10 min on the bucket rig (BENCH_MODE = 0).',
        'La base doit se répartir dans l’eau avant que la sonde mesure à nouveau : 90 s dans un petit récipient de banc, 10 min sur le banc à seaux (BENCH_MODE = 0).') });
    D.arrow([[x(t0 + 92), 120], [x(t0 + 92), 150]], { cls: 'data' });
  };
  cycle(90, 1); cycle(182, 2); cycle(274, 3);
  D.note(x(366), 160, I('re-measure', 'nouvelle mesure'), { anchor: 'middle' });
  D.box(560, 248, 400, 40, { title: I('at most 4 doses per hour (MAX_DOSES_PER_HOUR)', 'au plus 4 doses par heure (MAX_DOSES_PER_HOUR)'), size: 13,
    info: I('A hard limit against overdosing: even if the pH stays low (a faulty probe, an empty base bottle), the fifth dose waits for the next hour.',
      'Une limite stricte contre le surdosage : même si le pH reste bas (sonde en panne, flacon de base vide), la cinquième dose attend l’heure suivante.') });
};
