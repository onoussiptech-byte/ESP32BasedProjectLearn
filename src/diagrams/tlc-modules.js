/* tlc-modules: the files of the subproject in three layers - Arduino-style hardware drivers, pure C++ logic and shared
 * types, FreeRTOS glue in main.cpp - and the libraries below them; arrows are #include dependencies. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-modules'] = function (D) {
  D.size(980, 520);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  const layer = (y, h, t, s, info) => { D.box(20, y, 940, h, { cls: 'dg-water', r: 12 }); D.text(30, y + 18, t, { weight: 700, size: 14 }); D.text(30, y + 36, s, { size: 11, cls: 'dg-muted' }); return info; };
  layer(20, 100, I('FreeRTOS glue (C++ calling the C API of FreeRTOS)', 'Colle FreeRTOS (C++ qui appelle l’API C de FreeRTOS)'), I('tasks, mailbox, atomics, watchdog', 'tâches, boîte aux lettres, atomiques, chien de garde'));
  D.box(380, 40, 220, 64, { title: 'main.cpp', sub: I('4 tasks · setup()', '4 tâches · setup()'), info: I('Creates one object per input and output, the mailbox and the tasks. The only file that knows about tasks.', 'Crée un objet par entrée et par sortie, la boîte aux lettres et les tâches. Le seul fichier qui connaît les tâches.') });
  layer(140, 130, I('Hardware drivers: Arduino-style C++', 'Pilotes matériels : C++ façon Arduino'), I('pinMode, digitalRead, ledcAttach, OneWire… only here', 'pinMode, digitalRead, ledcAttach, OneWire… seulement ici'));
  const drv = [[40, 'LevelSwitch', 'e1_sensors/'], [230, 'TemperatureSensor', I('e1_sensors/ (Velxio: sim/)', 'e1_sensors/ (Velxio : sim/)')], [460, 'PumpDriver', 'p3_outputs/'], [640, 'HeaterDriver', 'p3_outputs/'], [810, 'LowSideSwitch', 'p3_outputs/']];
  drv.forEach(([x, t, s]) => D.box(x, 190, x === 230 ? 210 : 150, 64, { title: t, sub: s, size: 13,
    info: I('Touches pins through the Arduino API (or a library). Its job: turn electrical signals into values, or values into electrical signals.', 'Touche les broches par l’API Arduino (ou une bibliothèque). Son rôle : transformer des signaux électriques en valeurs, ou des valeurs en signaux électriques.') }));
  layer(290, 110, I('Pure C++: no Arduino, no FreeRTOS', 'C++ pur : ni Arduino, ni FreeRTOS'), I('testable on a PC, reusable as is', 'testable sur un PC, réutilisable tel quel'));
  const pure = [[40, 'TempLevelLogic', 'control/'], [260, 'SignalFilter.h', 'e1_sensors/'], [480, 'types.h', 'include/'], [700, 'config.h', 'include/']];
  pure.forEach(([x, t, s]) => D.box(x, 335, 200, 56, { title: t, sub: s, size: 13,
    info: I('Only numbers and rules. It cannot touch a pin, so it can be compiled and tested anywhere.', 'Seulement des nombres et des règles. Il ne peut toucher aucune broche : il se compile et se teste partout.') }));
  layer(420, 80, I('Libraries (compiled once, then linked)', 'Bibliothèques (compilées une fois, puis liées)'), '');
  [[40, I('Arduino core 3.x', 'cœur Arduino 3.x')], [260, 'ESP-IDF + FreeRTOS'], [480, 'OneWire'], [700, 'DallasTemperature']].forEach(([x, t]) => D.box(x, 450, 200, 40, { title: t, size: 13 }));
  D.arrow([[490, 104], [490, 140]], { cls: 'data' }); D.arrow([[440, 104], [140, 335]], { cls: 'data', dash: true });
  D.arrow([[115, 254], [115, 290]], { cls: 'gnd' }); D.arrow([[335, 254], [355, 335]], { cls: 'gnd' }); D.arrow([[535, 254], [580, 335]], { cls: 'gnd' });
  D.note(980 - 20, 125, I('arrows = #include', 'flèches = #include'), { anchor: 'end' });
};
