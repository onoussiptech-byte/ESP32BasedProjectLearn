/* pwm-softstart: the pump duty over time in the subproject - the soft-start ramp from 0 to 60 % (1 s for 0 to 100 %, so
 * 0.6 s), an instant stop when low water is accepted, and a new ramp after the 3 s recovery. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['pwm-softstart'] = function (D) {
  D.size(980, 360);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 90, PX = 80, Y0 = 280, PY = 2.2;          // 1 s = 80 px, 1 % = 2.2 px
  const x = (s) => X0 + s * PX, y = (d) => Y0 - d * PY;
  D.wire([[X0, 50], [X0, Y0], [x(10.5), Y0]], { cls: 'gnd' });
  [0, 30, 60, 100].forEach((d) => { D.wire([[X0 - 5, y(d)], [X0, y(d)]], { cls: 'gnd' }); D.text(X0 - 10, y(d), d + ' %', { anchor: 'end', size: 12 }); });
  for (let s = 0; s <= 10; s += 1) D.text(x(s), Y0 + 18, s + ' s', { anchor: 'middle', size: 11 });
  D.wire([[X0, y(30)], [x(10.5), y(30)]], { cls: 'gnd', dash: true });
  D.note(x(10.5), y(30) - 10, I('MIN_DUTY 30 %', 'MIN_DUTY 30 %'), { anchor: 'end' });
  const pts = [[x(0), y(0)], [x(0.6), y(60)], [x(4.2), y(60)], [x(4.2), y(0)], [x(7.3), y(0)], [x(7.9), y(60)], [x(10.5), y(60)]];
  D.wire(pts, { cls: 'v12', info: I('The duty actually applied by PumpDriver: ramp at 10 % per 100 ms step, instant 0 on forceOff(), ramp again.', 'Le rapport réellement appliqué par PumpDriver : rampe de 10 % par pas de 100 ms, 0 immédiat avec forceOff(), puis nouvelle rampe.') });
  D.box(x(0) + 4, 60, 160, 44, { title: I('soft start 0.6 s', 'démarrage progressif 0,6 s'), size: 12, r: 4, info: I('RAMP_TIME_MS = 1000 for 0 → 100 %, so 0 → 60 % takes 0.6 s. The 12 V rail never sees a step of the full start current.', 'RAMP_TIME_MS = 1000 pour 0 → 100 %, donc 0 → 60 % prend 0,6 s. Le rail 12 V ne voit jamais un échelon du plein courant de démarrage.') });
  D.box(x(4.2) - 70, 60, 150, 44, { title: I('low water: 0 at once', 'eau basse : 0 tout de suite'), size: 12, r: 4, info: I('When LOW WATER is accepted (0.2 to 0.3 s after the float drops), the safety task calls forceOff(): no ramp down.', 'Quand EAU BASSE est acceptée (0,2 à 0,3 s après la descente du flotteur), la tâche de sécurité appelle forceOff() : pas de rampe descendante.') });
  D.box(x(4.2) + 90, 120, 180, 44, { title: I('3 s of good level', '3 s de bon niveau'), size: 12, r: 4, info: I('After the water is back, LevelSwitch waits 30 samples (2.9 to 3 s) before reporting OK; then the ramp starts again.', 'Après le retour de l’eau, LevelSwitch attend 30 échantillons (2,9 à 3 s) avant de dire OK ; ensuite la rampe recommence.') });
  D.note(x(4.0), y(60) - 12, '60 %', { anchor: 'end', size: 12 });
  D.note(x(0), 335, I('Motor stand-in: one duty step every 100 ms (safety task); PWM itself switches 20 000 times per second.', 'Remplaçant moteur : un pas de rapport toutes les 100 ms (tâche sécurité) ; le PWM lui-même commute 20 000 fois par seconde.'), { size: 12 });
};
