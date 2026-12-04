/* debounce-rc: hardware debounce compared with software debounce, as two small circuits - an RC filter on the float
 * switch line (NOT fitted in AquaNode) and the plain contact AquaNode uses, debounced by LevelSwitch. Lesson 3.2.6. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['debounce-rc'] = function (D) {
  D.size(980, 380);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  D.text(240, 26, I('A. Hardware debounce (not fitted)', 'A. Anti-rebond matériel (non monté)'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(735, 26, I('B. AquaNode: software debounce', 'B. AquaNode : anti-rebond logiciel'), { anchor: 'middle', weight: 700, size: 15 });
  // A
  D.rail(80, 70, '3.3 V', 'v33');
  D.resistor([80, 70], [80, 160], { label: 'R1', value: '10 kΩ', info: I('External pull-up.', 'Pull-up externe.') });
  D.dot(80, 160);
  D.resistor([80, 160], [250, 160], { label: 'R2', value: '1 kΩ', info: I('Series resistor: limits the capacitor current when the contact closes.', 'Résistance série : limite le courant du condensateur quand le contact se ferme.') });
  D.dot(250, 160);
  D.capacitor([250, 160], [250, 260], { label: 'C', value: '100 nF', info: I('With R1 it slows every edge (time constant about 1 ms): a bounce of a few ms is smoothed out. It adds parts, solder joints and a fixed delay.', 'Avec R1, il ralentit chaque front (constante de temps d’environ 1 ms) : un rebond de quelques ms est lissé. Il ajoute des composants, des soudures et un retard fixe.') });
  D.ground(250, 260);
  D.wire([[250, 160], [400, 160]], { cls: 'sig', label: [330, 148, 'GPIO27'] });
  D.switch([80, 160], [80, 270], { label: I('float', 'flotteur'), info: I('The contact to ground.', 'Le contact vers la masse.') });
  D.ground(80, 270);
  D.note(240, 320, I('Smooths ms-long bounce only: a wave lasting 0.5 s still passes.', 'Ne lisse que les rebonds de quelques ms : une vague de 0,5 s passe toujours.'), { anchor: 'middle' });
  // B
  D.box(560, 60, 160, 200, { cls: 'dg-water', r: 12 });
  D.text(640, 80, 'ESP32', { anchor: 'middle', weight: 700, size: 14 });
  D.rail(640, 110, '3.3 V', 'v33');
  D.resistor([640, 110], [640, 190], { label: 'R_PU', value: '≈ 45 kΩ', info: I('The internal pull-up: no external part.', 'Le pull-up interne : aucun composant externe.') });
  D.dot(640, 190);
  D.wire([[640, 190], [840, 190]], { cls: 'sig', label: [730, 178, 'GPIO27'] });
  D.switch([840, 190], [840, 290], { label: I('float', 'flotteur'), info: I('The same contact, wired straight to ground.', 'Le même contact, câblé directement à la masse.') });
  D.ground(840, 290);
  D.box(590, 215, 100, 36, { title: 'update()', size: 12, info: I('LevelSwitch::update() every 100 ms: 3 or 30 identical samples. It rejects bounce AND waves, and the numbers can be changed in config.h.', 'LevelSwitch::update() toutes les 100 ms : 3 ou 30 échantillons identiques. Il rejette les rebonds ET les vagues, et les nombres se changent dans config.h.') });
  D.note(735, 340, I('Fewer parts, and it also ignores waves; the cost is 0.2 – 0.3 s of reaction time.', 'Moins de composants, et il ignore aussi les vagues ; le prix est 0,2 – 0,3 s de temps de réaction.'), { anchor: 'middle' });
};
