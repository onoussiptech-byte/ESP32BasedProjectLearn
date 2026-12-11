/* mlb-tools: the tools of MultiLED Blink and what flows between them - the project folder edited in VS Code,
 * built by PlatformIO and uploaded over USB, run in the Velxio simulator, recorded by Git (terminal or GitHub Desktop),
 * optionally copied to GitHub. Lesson 1.8.7. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-tools'] = function (D) {
  D.size(980, 440);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  D.box(330, 20, 320, 80, { title: I('Project folder MultiLedBlink/', 'Dossier du projet MultiLedBlink/'), sub: I('platformio.ini, src/*.cpp, src/*.h', 'platformio.ini, src/*.cpp, src/*.h'), size: 14,
    info: I('The heart of everything: ordinary files on your disk. Every tool below reads or writes this same folder.', 'Le cœur de tout : des fichiers ordinaires sur votre disque. Chaque outil ci-dessous lit ou écrit ce même dossier.') });
  D.box(20, 20, 230, 80, { title: 'VS Code', sub: I('editor: you type the code', 'éditeur : vous tapez le code'), size: 14,
    info: I('Visual Studio Code: a free code editor. It shows the files, colours the C++, and hosts the PlatformIO extension and a terminal.', 'Visual Studio Code : un éditeur de code gratuit. Il montre les fichiers, colore le C++ et accueille l’extension PlatformIO et un terminal.') });
  D.arrow([[250, 60], [330, 60]], { cls: 'data' });
  D.box(20, 170, 230, 80, { title: 'PlatformIO', sub: I('build: .cpp → firmware.bin', 'compiler : .cpp → firmware.bin'), size: 14,
    info: I('Reads platformio.ini, downloads once the ESP32 platform, the Arduino framework and the compiler, then compiles (✓ Build) and uploads (→ Upload).', 'Lit platformio.ini, télécharge une fois la plateforme ESP32, le framework Arduino et le compilateur, puis compile (✓ Build) et téléverse (→ Upload).') });
  D.arrow([[400, 100], [135, 170]], { cls: 'data' });
  D.box(20, 330, 230, 80, { title: I('ESP32 board', 'Carte ESP32'), sub: I('USB cable · LEDs on GPIO 4 and 5', 'câble USB · LED sur GPIO 4 et 5'), size: 14,
    info: I('The real board. Upload writes firmware.bin into its flash memory over USB; after a reset it runs setup() once and loop() forever. The Serial Monitor reads what it prints.', 'La vraie carte. Upload écrit firmware.bin dans sa mémoire flash par USB ; après un reset elle exécute setup() une fois et loop() sans fin. Le moniteur série lit ce qu’elle affiche.') });
  D.arrow([[135, 250], [135, 330]], { cls: 'v12' });
  D.note(145, 295, I('Upload (USB)', 'Upload (USB)'), { size: 12, weight: 700 });
  D.box(330, 170, 320, 80, { title: 'Velxio', sub: I('simulator: virtual ESP32 + LEDs', 'simulateur : ESP32 + LED virtuels'), size: 14,
    info: I('Builds the same code with its own compiler and runs the real firmware on an emulated ESP32, with LEDs, wires, a Serial monitor and an oscilloscope. No board needed. velxio.dev, or a copy on your PC (Docker, http://localhost:3080).', 'Compile le même code avec son propre compilateur et exécute le vrai firmware sur un ESP32 émulé, avec LED, fils, moniteur série et oscilloscope. Pas besoin de carte. velxio.dev, ou une copie sur votre PC (Docker, http://localhost:3080).') });
  D.arrow([[490, 100], [490, 170]], { cls: 'data' });
  D.note(500, 140, I('copy the code', 'copier le code'), { size: 12 });
  D.box(730, 20, 230, 80, { title: I('Git (.git folder)', 'Git (dossier .git)'), sub: I('history of the folder', 'historique du dossier'), size: 14,
    info: I('Records snapshots (commits) of the project folder in a hidden .git folder inside it. Fully offline.', 'Enregistre des instantanés (commits) du dossier du projet dans un dossier caché .git à l’intérieur. Entièrement hors ligne.') });
  D.arrow([[650, 60], [730, 60]], { cls: 'gnd' });
  D.note(690, 50, 'commit', { anchor: 'middle', size: 12, weight: 700 });
  D.box(730, 170, 230, 80, { title: I('Terminal or GitHub Desktop', 'Terminal ou GitHub Desktop'), sub: I('two ways to drive Git', 'deux façons de piloter Git'), size: 14,
    info: I('git add, git commit… typed in the VS Code terminal, or the same actions with check boxes and buttons in GitHub Desktop. Both act on the same .git folder.', 'git add, git commit… tapés dans le terminal de VS Code, ou les mêmes actions avec cases et boutons dans GitHub Desktop. Les deux agissent sur le même dossier .git.') });
  D.arrow([[845, 170], [845, 100]], { cls: 'gnd' });
  D.box(730, 330, 230, 80, { title: I('GitHub (website)', 'GitHub (site web)'), sub: I('optional online copy', 'copie en ligne facultative'), size: 14,
    info: I('A website that can keep a copy of the repository. push sends your commits there; it is the only step that needs the internet.', 'Un site qui peut garder une copie du dépôt. push y envoie vos commits ; c’est la seule étape qui demande internet.') });
  D.arrow([[845, 250], [845, 330]], { cls: 'sig' });
  D.note(855, 295, I('push (internet)', 'push (internet)'), { size: 12, weight: 700 });
  D.note(330, 330, I('Everything except push and the first downloads works offline.', 'Tout sauf push et les premiers téléchargements marche hors ligne.'), { size: 13 });
};
