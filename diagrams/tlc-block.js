/* tlc-block: block diagram of the subproject "Temp and Level Control" - two inputs (float switch, DS18B20), the ESP32
 * with four FreeRTOS tasks, two outputs through MOSFETs (DC motor standing in for the pump, heater demo), and the
 * power chain from the laptop adapter. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-block'] = function (D) {
  D.size(980, 470);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  D.text(110, 24, I('Inputs', 'Entrées'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(490, 24, 'ESP32 DevKit V1', { anchor: 'middle', weight: 700, size: 15 });
  D.text(860, 24, I('Outputs', 'Sorties'), { anchor: 'middle', weight: 700, size: 15 });
  D.box(20, 50, 180, 80, { title: I('Float switch', 'Flotteur'), sub: 'GPIO 27 · LevelSwitch',
    info: I('Low-water contact, debounced every 100 ms (3.2.5, 3.2.6). Closed = LOW WATER.', 'Contact d’eau basse, filtré toutes les 100 ms (3.2.5, 3.2.6). Fermé = EAU BASSE.') });
  D.box(20, 170, 180, 80, { title: 'DS18B20', sub: 'GPIO 4 · TemperatureSensor',
    info: I('Water temperature on the 1-Wire bus, read without waiting once a second (3.2.8, 3.2.9).', 'Température de l’eau sur le bus 1-Wire, lue sans attendre une fois par seconde (3.2.8, 3.2.9).') });
  D.box(260, 40, 460, 230, { cls: 'dg-water', r: 14 });
  const t = [[280, 60, I('safety task', 'tâche sécurité'), I('100 ms · priority 5', '100 ms · priorité 5'), I('Debounces the float switch and is the ONLY task that drives the outputs: low water stops the motor and the heater at once.', 'Filtre le flotteur et est la SEULE tâche qui pilote les sorties : l’eau basse arrête tout de suite le moteur et le chauffage.')],
    [500, 60, I('control task', 'tâche commande'), I('1 s · priority 4', '1 s · priorité 4'), I('Runs TempLevelLogic (pure C++): heater hysteresis, pump duty, alarms. It only REQUESTS.', 'Exécute TempLevelLogic (C++ pur) : hystérésis du chauffage, rapport de la pompe, alarmes. Elle ne fait que DEMANDER.')],
    [280, 160, I('sensing task', 'tâche mesure'), I('1 s · priority 3', '1 s · priorité 3'), I('Reads the temperature and posts it in a one-place mailbox (queue).', 'Lit la température et la dépose dans une boîte aux lettres d’une place (file).')],
    [500, 160, I('report task', 'tâche rapport'), I('1 s · priority 1', '1 s · priorité 1'), I('Prints one status line per second on the serial monitor.', 'Affiche une ligne d’état par seconde sur le moniteur série.')]];
  t.forEach(([x, y, a, b, info]) => D.box(x, y, 200, 80, { title: a, sub: b, info }));
  D.arrow([[200, 90], [280, 90]], { cls: 'sig' });
  D.arrow([[200, 210], [280, 210]], { cls: 'data' });
  D.arrow([[380, 160], [380, 145], [600, 145], [600, 140]], { cls: 'data', flow: true });
  D.arrow([[500, 115], [480, 115]], { cls: 'data', flow: true });
  D.box(800, 50, 160, 80, { title: I('DC motor', 'Moteur CC'), sub: I('pump stand-in · Q1 · GPIO 25', 'remplace la pompe · Q1 · GPIO 25'),
    info: I('A 12 V brushed DC motor, driven exactly like the future pump: 20 kHz PWM, soft start, minimum duty, flyback diode.', 'Un moteur CC à balais de 12 V, piloté exactement comme la future pompe : PWM 20 kHz, démarrage progressif, rapport minimal, diode de roue libre.') });
  D.box(800, 170, 160, 80, { title: I('Heater demo', 'Chauffage démo'), sub: I('2 × 47 Ω 5 W · Q4 · GPIO 32', '2 × 47 Ω 5 W · Q4 · GPIO 32'),
    info: I('Two cement resistors in parallel: about 6 W at 12 V, switched ON/OFF by a MOSFET. It prepares the real heater.', 'Deux résistances céramiques en parallèle : environ 6 W sous 12 V, commutées ON/OFF par un MOSFET. Elles préparent le vrai chauffage.') });
  D.arrow([[480, 90], [500, 90]], { cls: 'gnd' });
  D.arrow([[720, 90], [800, 90]], { cls: 'v12' });
  D.arrow([[720, 210], [800, 210]], { cls: 'v12' });
  D.note(760, 78, 'PWM', { anchor: 'middle', size: 12 }); D.note(760, 198, 'ON/OFF', { anchor: 'middle', size: 12 });
  // power
  const pw = [[20, I('laptop adapter', 'adaptateur portable'), '19 V ≥ 3 A'], [220, I('fuse', 'fusible'), '3 A'], [420, 'LM2596 #1', '→ 12.0 V'], [620, 'LM2596 #2', '→ 5.0 V']];
  pw.forEach(([x, a, b], i) => { D.box(x, 330, 170, 64, { title: a, sub: b, size: 13 }); if (i) D.arrow([[x - 30, 362], [x, 362]], { cls: i < 3 ? 'v19' : 'v19' }); });
  D.arrow([[505, 330], [505, 300], [880, 300], [880, 250]], { cls: 'v12', info: I('12 V rail: motor and heater, about 1 A together.', 'Rail 12 V : moteur et chauffage, environ 1 A ensemble.') });
  D.arrow([[705, 394], [705, 420], [960, 420], [960, 300], [920, 300]], { cls: 'v5', dash: true });
  D.note(830, 440, I('5 V → ESP32 VIN (or USB on the bench)', '5 V → VIN de l’ESP32 (ou USB sur le banc)'), { anchor: 'middle', size: 12 });
};
