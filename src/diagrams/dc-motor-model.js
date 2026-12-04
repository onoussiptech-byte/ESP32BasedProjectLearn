/* dc-motor-model: what the ESP32 "sees" when it drives a brushed DC motor through a low-side MOSFET - the motor as a
 * resistance, an inductance and a back-EMF, the flyback diode, and PWM: the average voltage is duty x 12 V. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['dc-motor-model'] = function (D) {
  D.size(980, 420);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  D.rail(200, 40, '+12 V', 'v12');
  D.wire([[200, 40], [200, 70]], { cls: 'v12' });
  D.box(120, 70, 160, 210, { cls: 'dg-water', r: 12 });
  D.text(200, 88, I('the motor, electrically', 'le moteur, électriquement'), { anchor: 'middle', size: 12, weight: 700 });
  D.resistor([200, 100], [200, 160], { label: 'R', value: I('winding', 'bobinage'), info: I('The copper winding resistance, a few ohms. At start (not turning) only R limits the current: I = 12 V / R, the large start or stall current.', 'La résistance du bobinage de cuivre, quelques ohms. Au démarrage (moteur arrêté), seule R limite le courant : I = 12 V / R, le fort courant de démarrage ou de blocage.') });
  D.box(170, 165, 60, 36, { title: 'L', size: 14, r: 4, info: I('The winding inductance: the current cannot stop instantly. When the MOSFET switches off, L pushes the current on, which is why the diode is needed.', 'L’inductance du bobinage : le courant ne peut pas s’arrêter instantanément. Quand le MOSFET s’ouvre, L pousse le courant à continuer, d’où la diode.') });
  D.box(165, 210, 70, 50, { title: 'E = k·ω', size: 13, r: 25, info: I('Back-EMF: a turning motor is also a generator. Its voltage grows with the speed ω and opposes the supply, so a running motor draws much less current than a stalled one.', 'Force contre-électromotrice : un moteur qui tourne est aussi une génératrice. Sa tension grandit avec la vitesse ω et s’oppose à l’alimentation : un moteur qui tourne consomme bien moins qu’un moteur bloqué.') });
  D.wire([[200, 160], [200, 165]], { cls: 'gnd' }); D.wire([[200, 201], [200, 210]], { cls: 'gnd' });
  D.wire([[200, 260], [200, 300]], { cls: 'sig' });
  D.diode([300, 300], [300, 40], { schottky: true, label: '1N5819', info: I('Flyback diode across the motor, cathode to +12 V. At each PWM switch-off it gives the coil current a path instead of a high-voltage spike on the MOSFET drain.', 'Diode de roue libre aux bornes du moteur, cathode vers +12 V. À chaque coupure du PWM, elle offre un chemin au courant de la bobine au lieu d’une pointe de haute tension sur le drain du MOSFET.') });
  D.wire([[200, 300], [300, 300]], { cls: 'sig' }); D.wire([[200, 40], [300, 40]], { cls: 'v12' });
  const q = D.nmos(120, 340, { label: 'Q1', value: 'IRLZ44N' });
  D.wire([[200, 300], [q.d[0], 300], [q.d[0], q.d[1]]], { cls: 'sig' });
  D.ground(q.s[0], q.s[1]);
  D.wire([[40, 340], [120, 340]], { cls: 'data', label: [40, 328, 'GPIO 25 (PWM)'] });
  // PWM panel
  D.text(640, 40, I('PWM at 20 kHz: period 50 µs', 'PWM à 20 kHz : période 50 µs'), { anchor: 'middle', weight: 700, size: 14 });
  const wave = (y, duty, label) => {
    const pts = []; let x = 460;
    for (let k = 0; k < 4; k++) { pts.push([x, y + 40], [x, y], [x + 90 * duty, y], [x + 90 * duty, y + 40], [x + 90, y + 40]); x += 90; }
    D.wire(pts, { cls: 'data' });
    D.wire([[460, y + 40 - 40 * duty], [820, y + 40 - 40 * duty]], { cls: 'v12', dash: true });
    D.text(830, y + 14, label[0], { size: 13, weight: 700 });
    D.text(830, y + 32, label[1], { size: 12 });
  };
  wave(70, 0.3, [I('30 % → ≈ 3.6 V', '30 % → ≈ 3,6 V'), I('may not start', 'peut ne pas démarrer')]);
  wave(150, 0.6, [I('60 % → ≈ 7.2 V', '60 % → ≈ 7,2 V'), I('boot duty', 'rapport au démarrage')]);
  wave(230, 1.0, [I('100 % → 12 V', '100 % → 12 V'), I('full speed', 'pleine vitesse')]);
  D.note(640, 310, I('The coil smooths the pulses: the motor feels the average, duty × 12 V.', 'La bobine lisse les impulsions : le moteur ressent la moyenne, rapport × 12 V.'), { anchor: 'middle' });
  D.note(640, 336, I('Dashed line = average. 20 kHz is above hearing: no whistle.', 'Ligne pointillée = moyenne. 20 kHz est au-dessus de l’audition : pas de sifflement.'), { anchor: 'middle' });
};
