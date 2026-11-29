/* pio-toolchain: from the text files to the ESP32 with PlatformIO (VS Code extension, Core, platform espressif32,
 * libraries, firmware.bin, esptool, USB-UART bridge). Lesson 3.1.7. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['pio-toolchain'] = function (D) {
  D.size(980, 420);
  D.minWidth(700);
  const I = (en, fr) => ({ en, fr });

  // row 1: files, editor, Core, internet
  D.box(20, 40, 180, 74, { title: I('Your project', 'Votre projet'), sub: 'platformio.ini · include/ · src/',
    info: I('Plain text files: the settings (platformio.ini) and the C++ code. This is what you write and keep in the team repository.',
      'Des fichiers texte : les réglages (platformio.ini) et le code C++. C’est ce que vous écrivez et gardez dans le dépôt de l’équipe.') });
  D.box(260, 40, 200, 74, { title: 'VS Code', sub: I('+ PlatformIO IDE extension', '+ extension PlatformIO IDE'),
    info: I('Visual Studio Code is the editor. The PlatformIO IDE extension adds the PIO Home page, the Project Tasks list and the blue status-bar buttons (build, upload, monitor).',
      'Visual Studio Code est l’éditeur. L’extension PlatformIO IDE ajoute la page PIO Home, la liste Project Tasks et les boutons bleus de la barre d’état (compiler, téléverser, moniteur).') });
  D.box(520, 40, 200, 74, { title: 'PlatformIO Core', sub: I('the pio tool', 'l’outil pio'),
    info: I('The engine behind the buttons. It reads platformio.ini, downloads what is missing, runs the compiler and the upload tool. It can also be used alone in a terminal: pio run.',
      'Le moteur derrière les boutons. Il lit platformio.ini, télécharge ce qui manque, lance le compilateur et l’outil de téléversement. On peut aussi l’utiliser seul dans un terminal : pio run.') });
  D.box(780, 40, 180, 74, { title: I('PlatformIO registry', 'Registre PlatformIO'), sub: I('internet, first time only', 'internet, la première fois seulement'),
    info: I('Platforms, toolchains and libraries are downloaded once and kept on the computer (in the .platformio folder of your user). After that, building works offline.',
      'Plateformes, chaînes de compilation et bibliothèques sont téléchargées une fois et gardées sur l’ordinateur (dans le dossier .platformio de votre utilisateur). Ensuite, la compilation marche hors ligne.') });
  D.arrow([[200, 77], [260, 77]], { cls: 'gnd' });
  D.arrow([[460, 77], [520, 77]], { cls: 'gnd', info: I('Each button runs a PlatformIO Core command.', 'Chaque bouton lance une commande de PlatformIO Core.') });
  D.arrow([[720, 77], [780, 77]], { cls: 'data', dash: true, info: I('Downloads, only when something is missing.', 'Téléchargements, seulement quand il manque quelque chose.') });
  D.note(750, 64, I('download', 'télécharge'), { anchor: 'middle', size: 12 });

  // row 2: platform and libraries
  D.box(430, 170, 220, 90, { title: 'espressif32@8.0.0', sub: I('compiler · Arduino core · esptool', 'compilateur · cœur Arduino · esptool'),
    info: I('The platform: the Xtensa GCC compiler for the ESP32, the Arduino core 3.x (with ESP-IDF and FreeRTOS inside) and esptool. AquaNode pins version 8.0.0 so every computer builds the same firmware.',
      'La plateforme : le compilateur GCC Xtensa pour l’ESP32, le cœur Arduino 3.x (avec ESP-IDF et FreeRTOS dedans) et esptool. AquaNode fixe la version 8.0.0 pour que chaque ordinateur compile le même firmware.') });
  D.box(690, 170, 230, 90, { title: I('Libraries (lib_deps)', 'Bibliothèques (lib_deps)'), sub: 'ArduinoJson · ADS1X15 · OneWire · Dallas',
    info: I('The four libraries listed in platformio.ini. PlatformIO downloads them into .pio/libdeps on the first build.',
      'Les quatre bibliothèques listées dans platformio.ini. PlatformIO les télécharge dans .pio/libdeps à la première compilation.') });
  D.arrow([[580, 114], [560, 170]], { cls: 'gnd' });
  D.arrow([[660, 114], [780, 170]], { cls: 'gnd' });

  // row 3: firmware, bridge, board
  D.box(430, 320, 200, 70, { title: 'firmware.bin', sub: '.pio/build/esp32dev/',
    info: I('The result of the build: one binary file, written into the flash of the ESP32.', 'Le résultat de la compilation : un fichier binaire, écrit dans la flash de l’ESP32.') });
  D.arrow([[540, 260], [530, 320]], { cls: 'gnd', info: I('Compile and link (3.1.9).', 'Compiler et lier (3.1.9).') });
  D.arrow([[790, 260], [600, 320]], { cls: 'gnd' });
  D.box(690, 320, 150, 70, { title: I('USB-UART bridge', 'Pont USB-UART'), sub: I('CP2102 or CH340 · COMx', 'CP2102 ou CH340 · COMx'),
    info: I('The small chip near the USB socket of the board. Windows shows it as a COM port (for example COM5). It needs its driver; a charge-only cable will not show it at all.',
      'La petite puce près de la prise USB de la carte. Windows la montre comme un port COM (par exemple COM5). Elle a besoin de son pilote ; un câble de charge seule ne la montre pas du tout.') });
  D.box(880, 320, 90, 70, { title: 'ESP32', sub: 'flash',
    info: I('esptool writes firmware.bin into the flash through the bridge (upload, 3.1.10).', 'esptool écrit firmware.bin dans la flash par le pont (téléversement, 3.1.10).') });
  D.arrow([[630, 355], [690, 355]], { cls: 'v5', info: I('esptool sends the file over the USB cable.', 'esptool envoie le fichier par le câble USB.') });
  D.note(660, 342, 'USB', { anchor: 'middle', size: 12 });
  D.arrow([[840, 355], [880, 355]], { cls: 'data' });
  D.note(860, 342, 'UART', { anchor: 'middle', size: 12 });

};
