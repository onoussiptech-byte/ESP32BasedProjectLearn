/* log-tasks: why each LOG macro sends a whole line in one call - two tasks printing piece by piece mix their words,
 * two tasks using one printf per line keep each line whole. Lesson 3.2.4. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['log-tasks'] = function (D) {
  D.size(980, 360);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.text(245, 26, I('Piece by piece (3 calls per line)', 'Morceau par morceau (3 appels par ligne)'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(735, 26, I('LOGI: one call per line', 'LOGI : un appel par ligne'), { anchor: 'middle', weight: 700, size: 14 });

  D.box(20, 50, 200, 60, { title: 'sensing', sub: 'print("pH ") print(6.8) println()',
    info: I('Three separate calls: the scheduler may switch task between them.', 'Trois appels séparés : l’ordonnanceur peut changer de tâche entre eux.') });
  D.box(270, 50, 200, 60, { title: 'safety', sub: 'print("LOW ") print("WATER") println()',
    info: I('A higher-priority task pre-empts the first one in the middle of its line.', 'Une tâche plus prioritaire préempte la première au milieu de sa ligne.') });
  D.box(20, 170, 450, 120, { title: 'pH LOW WATER', sub: I('6.8  (two lines mixed into nonsense)', '6.8  (deux lignes mélangées en non-sens)'), size: 18,
    info: I('What the monitor can show: the words of two tasks interleaved. In a 24 h log this is impossible to read.', 'Ce que le moniteur peut montrer : les mots de deux tâches entremêlés. Dans un journal de 24 h, c’est illisible.') });
  D.arrow([[120, 110], [120, 170]], { cls: 'data' });
  D.arrow([[370, 110], [370, 170]], { cls: 'data' });

  D.box(510, 50, 200, 60, { title: 'sensing', sub: 'LOGI("SENS", "pH %.2f", ph)',
    info: I('One Serial.printf: the whole line is built first, then written at once.', 'Un seul Serial.printf : toute la ligne est construite d’abord, puis écrite d’un coup.') });
  D.box(760, 50, 200, 60, { title: 'safety', sub: 'LOGW("SAFETY", "LOW_WATER…")',
    info: I('Its own single write. If it pre-empts the sensing task, it waits for the serial port or comes before or after the whole line, not inside it.', 'Sa propre écriture unique. Si elle préempte la tâche mesure, elle attend le port série ou passe avant ou après la ligne entière, pas dedans.') });
  D.box(510, 170, 450, 120, { title: '', info: I('Whole lines, in time order. "Thread-safe-enough": lines may change order, they are not cut.', 'Des lignes entières, dans l’ordre du temps. « Assez sûr entre tâches » : les lignes peuvent changer d’ordre, elles ne sont pas coupées.') });
  D.text(530, 210, '[\u00a0\u00a0\u00a0\u00a03100]\u00a0I\u00a0SENS\u00a0\u00a0\u00a0\u00a0:\u00a0pH\u00a06.80', { size: 14, cls: 'dg-mono' });
  D.text(530, 250, '[\u00a0\u00a0\u00a0\u00a03104]\u00a0W\u00a0SAFETY\u00a0\u00a0:\u00a0LOW_WATER:\u00a0pump,\u00a0dosing…', { size: 14, cls: 'dg-mono' });
  D.arrow([[610, 110], [610, 170]], { cls: 'data' });
  D.arrow([[860, 110], [860, 170]], { cls: 'data' });
  D.note(490, 330, I('Rule: never build one line with several print calls in a task; never print inside an interrupt.', 'Règle : ne jamais construire une ligne avec plusieurs appels print dans une tâche ; ne jamais afficher dans une interruption.'), { anchor: 'middle' });
};
