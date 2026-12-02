/* cfg-include: what #include "config.h" does - the preprocessor copies the header into each .cpp (one translation
 * unit each), the compiler turns cfg::pins::FLOW into the number 34 inside the instructions, the linker joins the
 * object files into firmware.bin. Lesson 3.2.1. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-include'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.text(110, 24, I('Files you write', 'Fichiers que vous écrivez'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(400, 24, I('1. Preprocessor', '1. Préprocesseur'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(640, 24, I('2. Compiler', '2. Compilateur'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(880, 24, I('3. Linker', '3. Éditeur de liens'), { anchor: 'middle', weight: 700, size: 14 });

  D.box(20, 160, 180, 70, { title: 'config.h', sub: 'cfg::pins::FLOW = 34',
    info: I('Written once. It is never compiled alone: it is copied into every .cpp that includes it.',
      'Écrit une seule fois. Il n’est jamais compilé seul : il est copié dans chaque .cpp qui l’inclut.') });
  D.box(20, 50, 180, 70, { title: 'FlowSensor.cpp', sub: '#include "config.h"',
    info: I('pinMode(cfg::pins::FLOW, INPUT); uses the name, never the number.', 'pinMode(cfg::pins::FLOW, INPUT); utilise le nom, jamais le nombre.') });
  D.box(20, 270, 180, 70, { title: 'LevelSwitch.cpp', sub: '#include "config.h"',
    info: I('pinMode(cfg::pins::FLOAT_SWITCH, INPUT_PULLUP); the same header, another module.', 'pinMode(cfg::pins::FLOAT_SWITCH, INPUT_PULLUP); le même en-tête, un autre module.') });

  D.box(300, 50, 200, 70, { title: I('translation unit 1', 'unité de traduction 1'), sub: 'FlowSensor.cpp + config.h',
    info: I('#include pastes the whole text of config.h where the line was. #pragma once skips a second copy in the same unit.',
      '#include colle tout le texte de config.h à la place de la ligne. #pragma once saute une seconde copie dans la même unité.') });
  D.box(300, 270, 200, 70, { title: I('translation unit 2', 'unité de traduction 2'), sub: 'LevelSwitch.cpp + config.h',
    info: I('Each .cpp is compiled alone, with its own copy of config.h. A constexpr at namespace scope is private to each unit, so the copies never clash at link time.',
      'Chaque .cpp est compilé seul, avec sa propre copie de config.h. Un constexpr de portée d’espace de noms est privé à chaque unité : les copies ne se gênent jamais à l’édition de liens.') });
  D.arrow([[200, 85], [300, 85]], { cls: 'gnd' });
  D.arrow([[200, 305], [300, 305]], { cls: 'gnd' });
  D.arrow([[200, 195], [250, 195], [250, 100], [300, 100]], { cls: 'data', dash: true });
  D.arrow([[250, 195], [250, 290], [300, 290]], { cls: 'data', dash: true });
  D.note(256, 190, I('copied', 'copié'), { size: 12 });

  D.box(560, 50, 160, 70, { title: 'FlowSensor.o', sub: I('pin 34 in the code', 'broche 34 dans le code'),
    info: I('constexpr values are known while compiling: the number 34 is written into the instruction. No RAM, no lookup at run time.',
      'Les valeurs constexpr sont connues à la compilation : le nombre 34 est écrit dans l’instruction. Pas de RAM, pas de recherche à l’exécution.') });
  D.box(560, 270, 160, 70, { title: 'LevelSwitch.o', sub: I('pin 27 in the code', 'broche 27 dans le code'),
    info: I('The same for cfg::pins::FLOAT_SWITCH = 27.', 'Pareil pour cfg::pins::FLOAT_SWITCH = 27.') });
  D.arrow([[500, 85], [560, 85]], { cls: 'gnd' });
  D.arrow([[500, 305], [560, 305]], { cls: 'gnd' });

  D.box(800, 160, 160, 70, { title: 'firmware.bin', sub: I('+ the other .o files', '+ les autres fichiers .o'),
    info: I('The linker joins every object file and the libraries into one program for the flash.', 'L’éditeur de liens réunit chaque fichier objet et les bibliothèques en un seul programme pour la flash.') });
  D.arrow([[720, 85], [760, 85], [760, 185], [800, 185]], { cls: 'gnd' });
  D.arrow([[720, 305], [760, 305], [760, 205], [800, 205]], { cls: 'gnd' });

  D.note(490, 385, I('Change a pin in config.h → every module that includes it is compiled again with the new number.',
    'Changez une broche dans config.h → chaque module qui l’inclut est recompilé avec le nouveau nombre.'), { anchor: 'middle' });
};
