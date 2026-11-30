/* bp-run: the same main.cpp taken two ways - PlatformIO builds and flashes the real ESP32, Velxio compiles and simulates it. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-run'] = function (D) {
  D.size(980, 330);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  D.box(20, 125, 160, 80, { title: I('Same code', 'Même code'), sub: I('main.cpp + modules', 'main.cpp + modules'),
    info: I('The files are identical in both places. Only the name of the main file changes: src/main.cpp in PlatformIO, sketch.ino in Velxio.',
      'Les fichiers sont identiques aux deux endroits. Seul le nom du fichier principal change : src/main.cpp dans PlatformIO, sketch.ino dans Velxio.') });
  D.text(560, 30, I('PlatformIO + the real board', 'PlatformIO + la vraie carte'), { anchor: 'middle', weight: 700 });
  D.text(560, 230, I('Velxio in the browser', 'Velxio dans le navigateur'), { anchor: 'middle', weight: 700 });
  const lane = (y, items, cls) => items.forEach(([t, s, info], i) => {
    const bx = 250 + i * 185;
    D.box(bx, y, 160, 64, { title: t, sub: s, info });
    if (i) D.arrow([[bx - 25, y + 32], [bx, y + 32]], { cls });
  });
  lane(50, [
    [I('Build', 'Compiler'), I('✓ · Ctrl+Alt+B', '✓ · Ctrl+Alt+B'), I('Compiles and links: RAM and Flash use are printed, then SUCCESS.', 'Compile et lie : l’usage RAM et Flash s’affiche, puis SUCCESS.')],
    [I('Upload', 'Téléverser'), I('→ · Ctrl+Alt+U', '→ · Ctrl+Alt+U'), I('esptool writes firmware.bin through the USB cable. If it stays on “Connecting…”, hold BOOT.', 'esptool écrit firmware.bin par le câble USB. S’il reste sur « Connecting… », maintenez BOOT.')],
    [I('Monitor', 'Moniteur'), I('plug icon · 115200', 'icône prise · 115200'), I('Shows what the report task prints once a second.', 'Affiche ce que la tâche rapport imprime chaque seconde.')],
    [I('Real test', 'Test réel'), I('button · knob · motor', 'bouton · potentiomètre · moteur'), I('Press, turn, watch, and note the results in the test sheet.', 'Appuyer, tourner, observer, et noter les résultats dans la fiche de test.')],
  ], 'v5');
  lane(250, [
    [I('Compile', 'Compiler'), 'Ctrl+B', I('Velxio builds the sketch with arduino-cli and arduino-esp32 3.3.10 on its server.', 'Velxio compile le sketch avec arduino-cli et arduino-esp32 3.3.10 sur son serveur.')],
    [I('Run', 'Lancer'), '▶', I('The compiled firmware runs on an emulated ESP32 (QEMU).', 'Le firmware compilé tourne sur un ESP32 émulé (QEMU).')],
    [I('Serial', 'Série'), '115200', I('The same report lines appear in the Serial monitor at the bottom.', 'Les mêmes lignes de rapport apparaissent dans le moniteur série en bas.')],
    [I('Virtual test', 'Test virtuel'), I('click · drag · Scope', 'cliquer · glisser · Scope'), I('Click the Pushbutton, drag the Potentiometer, optionally watch D26 on the Oscilloscope.', 'Cliquer sur le Pushbutton, faire glisser le Potentiometer, éventuellement observer D26 à l’oscilloscope.')],
  ], 'data');
  D.arrow([[180, 150], [215, 150], [215, 82], [250, 82]], { cls: 'gnd' });
  D.arrow([[180, 180], [215, 180], [215, 282], [250, 282]], { cls: 'gnd' });
};
