/* float-circuit: the float switch circuit of AquaNode - GPIO 27 with the internal pull-up (about 45 kOhm to 3.3 V),
 * the SPST reed contact to GND, and what the pin reads; plus the Velxio stand-in (a pushbutton). Lesson 3.2.5. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['float-circuit'] = function (D) {
  D.size(980, 410);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.box(20, 40, 360, 330, { cls: 'dg-water', r: 14 });
  D.text(200, 62, I('inside the ESP32', 'dans l’ESP32'), { anchor: 'middle', weight: 700, size: 14 });
  D.rail(240, 100, '3.3 V', 'v33');
  D.resistor([240, 100], [240, 200], { label: 'R_PU', value: '≈ 45 kΩ', info: I('The internal pull-up switched on by pinMode(…, INPUT_PULLUP). The ESP32 datasheet gives 45 kΩ typical. No external resistor is needed.', 'Le pull-up interne activé par pinMode(…, INPUT_PULLUP). La fiche technique de l’ESP32 donne 45 kΩ typique. Aucune résistance externe n’est nécessaire.') });
  D.dot(240, 200);
  D.wire([[240, 200], [100, 200], [100, 250]], { cls: 'sig' });
  D.box(50, 250, 110, 50, { title: I('input', 'entrée'), sub: 'digitalRead', size: 13, info: I('The input buffer reads HIGH (above about 2.5 V) or LOW (below about 0.8 V).', 'Le tampon d’entrée lit HIGH (au-dessus d’environ 2,5 V) ou LOW (en dessous d’environ 0,8 V).') });
  D.wire([[240, 200], [380, 200]], { cls: 'sig' });
  D.dot(380, 200);
  D.text(380, 176, 'GPIO27 (D27)', { anchor: 'middle', weight: 700, size: 13 });
  D.wire([[380, 200], [560, 200]], { cls: 'sig', label: [400, 218, I('twisted pair, 61 cm', 'paire torsadée, 61 cm')],
    info: I('Twist the two wires together and keep them away from the pump PWM wires: a long single wire picks up noise.', 'Torsadez les deux fils ensemble et éloignez-les des fils PWM de la pompe : un long fil seul capte du bruit.') });
  D.switch([560, 200], [660, 200], { label: I('float switch', 'flotteur'), value: 'SPST reed, N.O.',
    info: I('FLS-VS-300: a normally open reed contact (no current, no polarity). Mounted so it closes when the water is low.', 'FLS-VS-300 : un contact reed normalement ouvert (pas de courant, pas de polarité). Monté pour se fermer quand l’eau est basse.') });
  D.wire([[660, 200], [720, 200], [720, 300]], { cls: 'gnd' });
  D.ground(720, 300);
  D.text(730, 290, 'GND', { size: 12, weight: 700 });

  D.box(780, 60, 180, 90, { title: I('open: HIGH', 'ouvert : HIGH'), sub: I('3.3 V through R_PU → level OK', '3,3 V par R_PU → niveau OK'),
    info: I('No current flows; the pull-up holds the pin at 3.3 V. readRaw() returns true.', 'Aucun courant ne circule ; le pull-up tient la broche à 3,3 V. readRaw() renvoie true.') });
  D.box(780, 170, 180, 90, { title: I('closed: LOW', 'fermé : LOW'), sub: I('pin tied to GND → LOW_WATER', 'broche reliée à GND → LOW_WATER'),
    info: I('About 3.3 V / 45 kΩ ≈ 73 µA flows to ground: tiny, safe for the contact. readRaw() returns false.', 'Environ 3,3 V / 45 kΩ ≈ 73 µA vont à la masse : minuscule, sans danger pour le contact. readRaw() renvoie false.') });
  D.box(780, 290, 180, 80, { title: I('broken wire: HIGH', 'fil coupé : HIGH'), sub: I('looks like level OK!', 'ressemble à niveau OK !'),
    info: I('An open circuit reads like an open switch. This wiring cannot see a cut cable: check the switch on every inspection (the upgrade list adds a second float switch).', 'Un circuit ouvert se lit comme un contact ouvert. Ce câblage ne peut pas voir un câble coupé : vérifiez le flotteur à chaque inspection (la liste des améliorations ajoute un second flotteur).') });
  D.note(400, 392, I('Velxio: a Pushbutton between D27 and GND plays the float (pressed = closed = low water).', 'Velxio : un Pushbutton entre D27 et GND joue le flotteur (appuyé = fermé = eau basse).'), { anchor: 'middle', size: 12 });
};
