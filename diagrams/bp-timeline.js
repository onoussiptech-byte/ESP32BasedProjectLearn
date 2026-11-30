/* bp-timeline: one millisecond of the basic project - which task runs when. The timer ticks every 100 us, the stepper
 * task (priority 3) pre-empts the button task (priority 2), and a STEP pulse leaves when the step interval is over. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-timeline'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 200, PX = 0.72;                     // x = X0 + t(us) * PX ; 0 .. 1000 us
  const x = (us) => X0 + us * PX;
  const rows = [
    ['timer', I('Timer interrupt', 'Interruption du timer'), 60],
    ['step', I('stepperTask (prio 3)', 'stepperTask (prio 3)'), 120],
    ['button', I('buttonTask (prio 2)', 'buttonTask (prio 2)'), 180],
    ['idle', I('Idle task (prio 0)', 'Tâche Idle (prio 0)'), 240],
    ['pin', I('STEP pin (GPIO26)', 'Broche STEP (GPIO26)'), 300],
  ];
  rows.forEach(([, lab, y]) => {
    D.text(X0 - 14, y, lab, { anchor: 'end', size: 13, weight: 700 });
    D.wire([[X0, y + 16], [x(1000), y + 16]], { cls: 'gnd', dash: true });
  });
  // time axis
  D.arrow([[X0, 345], [x(1000) + 20, 345]], { cls: 'gnd' });
  for (let t = 0; t <= 1000; t += 100) {
    D.wire([[x(t), 340], [x(t), 350]], { cls: 'gnd' });
    D.note(x(t), 364, t + ' µs', { anchor: 'middle', size: 11 });
  }
  // timer ticks and stepper runs
  for (let t = 0; t <= 900; t += 100) {
    D.arrow([[x(t), 74], [x(t), 46]], { cls: 'v12' });
    D.box(x(t) + 2, 106, 12, 28, { r: 2,
      info: I('A few microseconds: take a new speed if there is one, call motor.update(), then block again on ulTaskNotifyTake().',
        'Quelques microsecondes : prendre une nouvelle vitesse s’il y en a une, appeler motor.update(), puis se bloquer de nouveau sur ulTaskNotifyTake().') });
  }
  // the button task, pre-empted at 400 us
  D.box(x(330), 166, x(400) - x(330), 28, { r: 2, info: I('The button task wakes for its 10 ms period and starts reading the button.', 'La tâche bouton se réveille pour sa période de 10 ms et commence à lire le bouton.') });
  D.box(x(400) + 16, 166, x(470) - x(400) - 16, 28, { r: 2, info: I('It continues after the stepper task blocks again: it was pre-empted, not stopped.', 'Elle continue après que la tâche moteur s’est de nouveau bloquée : elle a été préemptée, pas arrêtée.') });
  D.note(x(400), 212, I('pre-empted', 'préemptée'), { anchor: 'middle' });
  // idle fills the rest
  D.box(x(0) + 16, 226, x(330) - x(0) - 16, 28, { cls: 'dg-water', r: 2, info: I('Nothing to do: the Idle task runs (and the CPU can save power).', 'Rien à faire : la tâche Idle tourne (et le CPU peut économiser de l’énergie).') });
  D.box(x(470) + 4, 226, x(1000) - x(470) - 4, 28, { cls: 'dg-water', r: 2 });
  // STEP pulse at 600 us
  D.wire([[X0, 316], [x(600) + 4, 316], [x(600) + 4, 290], [x(600) + 9, 290], [x(600) + 9, 316], [x(1000), 316]], { cls: 'sig',
    info: I('motor.update() found the interval over (here at 600 µs) and sent one 2 µs pulse: the A4988 moves one step.',
      'motor.update() a trouvé l’intervalle écoulé (ici à 600 µs) et envoyé une impulsion de 2 µs : l’A4988 avance d’un pas.') });
  D.note(x(600) + 16, 286, I('one step', 'un pas'));
  D.note(X0, 388, I('Task lengths are enlarged to be visible; the order and the pre-emption are real.', 'Les durées des tâches sont agrandies pour être visibles ; l’ordre et la préemption sont réels.'), { size: 11 });
};
