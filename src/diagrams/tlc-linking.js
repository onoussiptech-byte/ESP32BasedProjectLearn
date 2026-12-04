/* tlc-linking: how PlatformIO turns the subproject into one firmware - each .cpp compiled alone into a .o (headers pasted
 * in), libraries compiled into archives, the linker matching every used symbol with exactly one definition. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-linking'] = function (D) {
  D.size(980, 470);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  D.text(110, 22, I('source files', 'fichiers source'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(420, 22, I('compiler: one unit at a time', 'compilateur : une unité à la fois'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(800, 22, I('linker', 'éditeur de liens'), { anchor: 'middle', weight: 700, size: 14 });
  const files = [['main.cpp', I('uses pump.setTarget(), logic.step()', 'utilise pump.setTarget(), logic.step()')], ['PumpDriver.cpp', I('defines PumpDriver::setTarget()', 'définit PumpDriver::setTarget()')],
    ['TempLevelLogic.cpp', I('defines tlc::TempLevelLogic::step()', 'définit tlc::TempLevelLogic::step()')], [I('… 4 more .cpp', '… 4 autres .cpp'), I('Level, Temp, LowSide, Heater drivers', 'pilotes Level, Temp, LowSide, Heater')]];
  files.forEach(([t, s], i) => {
    const y = 40 + i * 80;
    D.box(20, y, 180, 60, { title: t, size: 13 });
    D.box(290, y, 260, 60, { title: typeof t === 'string' ? t.replace('.cpp', '.o') : I('… .o files', '… fichiers .o'), sub: s, size: 13,
      info: I('An object file: machine code plus a list of symbols it DEFINES and symbols it NEEDS from elsewhere. Headers were pasted in first, so each .cpp knows the declarations it uses.', 'Un fichier objet : du code machine plus la liste des symboles qu’il DÉFINIT et de ceux dont il a BESOIN ailleurs. Les en-têtes y ont été collés d’abord, chaque .cpp connaît donc les déclarations qu’il utilise.') });
    D.arrow([[200, y + 30], [290, y + 30]], { cls: 'gnd' });
  });
  D.box(290, 370, 260, 60, { title: I('library archives (.a)', 'archives de bibliothèques (.a)'), sub: 'OneWire · Dallas · Arduino · ESP-IDF',
    info: I('lib_deps are downloaded once, compiled and packed in archives; the linker takes from them only the functions the firmware uses.', 'Les lib_deps sont téléchargées une fois, compilées et rangées dans des archives ; l’éditeur de liens n’y prend que les fonctions que le firmware utilise.') });
  D.box(660, 150, 300, 120, { title: 'firmware.elf → firmware.bin', sub: I('every NEED matched with exactly ONE definition', 'chaque BESOIN associé à exactement UNE définition'),
    info: I('Missing definition → "undefined reference to …" (a .cpp was not compiled, or a name is misspelled). Two definitions → "multiple definition of …" (a variable defined in a header without inline/constexpr).', 'Définition absente → « undefined reference to … » (un .cpp n’a pas été compilé, ou un nom est mal écrit). Deux définitions → « multiple definition of … » (une variable définie dans un en-tête sans inline/constexpr).') });
  [70, 150, 230, 310, 400].forEach((y) => D.arrow([[550, y], [610, y], [610, 210], [660, 210]], { cls: 'data' }));
  D.note(810, 300, I('Names inside namespace { } of a .cpp', 'Les noms dans namespace { } d’un .cpp'), { anchor: 'middle', size: 12 });
  D.note(810, 318, I('stay private to that file: no clash.', 'restent privés à ce fichier : aucun conflit.'), { anchor: 'middle', size: 12 });
  D.note(810, 350, I('Header-only code (SignalFilter.h, inline)', 'Le code en en-tête seul (SignalFilter.h, inline)'), { anchor: 'middle', size: 12 });
  D.note(810, 368, I('is compiled inside each user.', 'est compilé dans chaque utilisateur.'), { anchor: 'middle', size: 12 });
};
