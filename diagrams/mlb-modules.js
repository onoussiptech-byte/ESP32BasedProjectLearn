/* mlb-modules: how the five source files of MultiLED Blink become one firmware - #include copies the declarations,
 * each .cpp is compiled alone into a .o, the linker joins the definitions. Lesson 1.8.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-modules'] = function (D) {
  D.size(980, 420);
  D.minWidth(740);
  const I = (en, fr) => ({ en, fr });
  D.box(20, 30, 240, 56, { title: 'TaskLed1.h', sub: I('declares setupTask1(), loopTask1()', 'déclare setupTask1(), loopTask1()'), size: 13,
    info: I('Only declarations: “these functions exist somewhere”. #pragma once stops the file from being pasted twice into the same .cpp.', 'Seulement des déclarations : « ces fonctions existent quelque part ». #pragma once empêche le fichier d’être collé deux fois dans le même .cpp.') });
  D.box(720, 30, 240, 56, { title: 'TaskLed2.h', sub: I('declares setupTask2(), loopTask2()', 'déclare setupTask2(), loopTask2()'), size: 13,
    info: I('The same for LED 2.', 'La même chose pour la LED 2.') });
  const src = [[20, 'TaskLed1.cpp', I('LED 1: functions + variables', 'LED 1 : fonctions + variables')],
               [370, 'main.cpp', I('setup() and loop() call them', 'setup() et loop() les appellent')],
               [720, 'TaskLed2.cpp', I('LED 2: functions + variables', 'LED 2 : fonctions + variables')]];
  src.forEach(([x, t, s]) => D.box(x, 140, 240, 64, { title: t, sub: s, size: 13,
    info: I('A translation unit: the compiler sees this file plus the headers it includes, and nothing else.', 'Une unité de traduction : le compilateur voit ce fichier et les en-têtes qu’il inclut, rien d’autre.') }));
  D.arrow([[140, 86], [140, 140]], { cls: 'data' }); D.arrow([[230, 86], [420, 140]], { cls: 'data' });
  D.arrow([[840, 86], [840, 140]], { cls: 'data' }); D.arrow([[750, 86], [560, 140]], { cls: 'data' });
  D.note(490, 115, '#include', { anchor: 'middle', size: 12, weight: 700 });
  [[20, 'TaskLed1.o'], [370, 'main.o'], [720, 'TaskLed2.o']].forEach(([x, t]) => {
    D.arrow([[x + 120, 204], [x + 120, 250]], { cls: 'gnd' });
    D.box(x, 250, 240, 44, { title: t, size: 13, cls: 'dg-mono',
      info: I('Machine code plus a symbol table: the names this file DEFINES (for example loopTask1, previousMillis1) and the names it NEEDS from elsewhere (main.o needs loopTask1, setupTask1…).',
        'Du code machine plus une table des symboles : les noms que ce fichier DÉFINIT (par exemple loopTask1, previousMillis1) et ceux dont il a BESOIN ailleurs (main.o a besoin de loopTask1, setupTask1…).') });
  });
  D.note(500, 232, I('compiler (one .cpp at a time)', 'compilateur (un .cpp à la fois)'), { anchor: 'start', size: 12 });
  D.box(330, 340, 320, 56, { title: I('linker → firmware.elf → firmware.bin', 'éditeur de liens → firmware.elf → firmware.bin'), size: 13,
    info: I('Matches every needed name with exactly one definition, adds the Arduino core, and writes the program. Two files defining the same global name (two previousMillis) is a “multiple definition” error; a declared function with no .cpp is an “undefined reference”.',
      'Associe chaque nom demandé à exactement une définition, ajoute le cœur Arduino et écrit le programme. Deux fichiers qui définissent le même nom global (deux previousMillis) donnent une erreur « multiple definition » ; une fonction déclarée sans .cpp donne « undefined reference ».') });
  [[140, 294], [490, 294], [840, 294]].forEach(([x, y]) => D.arrow([[x, y], [490 + (x - 490) * 0.3, 340]], { cls: 'v12' }));
};
