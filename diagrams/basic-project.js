/* basic-project: the basic project of 3.1.9 and 3.1.10 - two inputs, the ESP32, two outputs, and the module of each. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['basic-project'] = function (D) {
  D.size(940, 300);
  D.minWidth(680);
  const I = (en, fr) => ({ en, fr });
  D.text(110, 22, I('Inputs', 'Entrées'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(830, 22, I('Outputs', 'Sorties'), { anchor: 'middle', weight: 700, size: 15 });
  D.box(20, 40, 180, 74, { title: I('Push button', 'Bouton poussoir'), sub: 'GPIO18 · button.h / .cpp',
    info: I('Input 1. Pressed = LOW thanks to the internal pull-up. Module button.h / button.cpp, Arduino-like C.', 'Entrée 1. Appuyé = LOW grâce au pull-up interne. Module button.h / button.cpp, en C façon Arduino.') });
  D.box(20, 160, 180, 74, { title: I('Potentiometer', 'Potentiomètre'), sub: 'GPIO34 · potentiometer.h / .cpp',
    info: I('Input 2. 0 to 3.3 V read by the ADC as 0 to 4095, turned into a speed. Arduino-like C.', 'Entrée 2. 0 à 3,3 V lus par l’ADC de 0 à 4095, transformés en vitesse. C façon Arduino.') });
  D.box(360, 70, 220, 140, { title: 'ESP32 DevKit V1', sub: 'main.cpp · sketch.ino',
    info: I('main.cpp in PlatformIO, sketch.ino in Velxio. The main program only calls the modules: setup() starts them, loop() (and later the FreeRTOS tasks of 3.1.10) links inputs to outputs.',
      'main.cpp dans PlatformIO, sketch.ino dans Velxio. Le programme principal ne fait qu’appeler les modules : setup() les démarre, loop() (puis les tâches FreeRTOS de 3.1.10) relie entrées et sorties.') });
  D.box(740, 40, 180, 74, { title: 'LED', sub: 'GPIO4 · led.h / .cpp',
    info: I('Output 1. Lit while the button is pressed. Arduino-like C.', 'Sortie 1. Allumée tant que le bouton est appuyé. C façon Arduino.') });
  D.box(740, 160, 180, 74, { title: I('A4988 + stepper', 'A4988 + moteur pas à pas'), sub: 'GPIO26/27 · stepper.h / .cpp',
    info: I('Output 2. One pulse on STEP = one step; the speed follows the potentiometer. A pure C++ class, with a fast ESP-IDF C call for the pulse.',
      'Sortie 2. Une impulsion sur STEP = un pas ; la vitesse suit le potentiomètre. Une classe en C++ pur, avec un appel C rapide d’ESP-IDF pour l’impulsion.') });
  D.arrow([[200, 77], [360, 110]], { cls: 'sig' });
  D.arrow([[200, 197], [360, 170]], { cls: 'sig' });
  D.arrow([[580, 110], [740, 77]], { cls: 'sig' });
  D.arrow([[580, 170], [740, 197]], { cls: 'sig' });
  D.note(280, 80, I('pressed?', 'appuyé ?'), { anchor: 'middle' });
  D.note(280, 200, I('speed', 'vitesse'), { anchor: 'middle' });
  D.note(660, 80, I('on / off', 'allumée / éteinte'), { anchor: 'middle' });
  D.note(660, 200, I('steps', 'pas'), { anchor: 'middle' });
  D.box(330, 250, 280, 40, { title: I('include/pins.h: one pin map for every module', 'include/pins.h : un plan des broches pour tous les modules'), size: 12,
    info: I('Every module includes pins.h, so a pin number is written in one place only.', 'Chaque module inclut pins.h : un numéro de broche n’est écrit qu’à un seul endroit.') });
  D.wire([[470, 210], [470, 250]], { cls: 'gnd', dash: true });
};
