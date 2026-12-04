/* tlc-motor-vs-pump: the 12 V water pump is a DC motor plus a pump head; the subproject keeps the motor and the whole
 * electrical chain, and replaces the head by a small mechanical load. What is the same and what is not. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-motor-vs-pump'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  D.text(250, 24, I('Later: the real 12 V pump', 'Plus tard : la vraie pompe 12 V'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(730, 24, I('Now: the stand-in', 'Maintenant : le remplaçant'), { anchor: 'middle', weight: 700, size: 15 });
  // pump
  D.box(40, 60, 150, 110, { title: I('pump head', 'tête de pompe'), sub: I('water in / out', 'eau entrée / sortie'),
    info: I('Membrane or impeller that moves the water: 1.6 L/min, 3 m lift (pump datasheet). This is the part the stand-in does not have.', 'Membrane ou turbine qui déplace l’eau : 1,6 L/min, 3 m de hauteur (fiche de la pompe). C’est la partie que n’a pas le remplaçant.') });
  D.box(190, 75, 220, 80, { title: I('12 V DC motor', 'moteur CC 12 V'), sub: '≤ 0.5 A · 6 W',
    info: I('Inside every small 12 V pump is a brushed DC motor like the stand-in. The pump datasheet gives 12 V, at most 0.5 A, 6 W.', 'Dans chaque petite pompe 12 V se trouve un moteur CC à balais comme le remplaçant. La fiche de la pompe donne 12 V, au plus 0,5 A, 6 W.') });
  D.wire([[100, 60], [100, 40]], { cls: 'data' }); D.wire([[100, 170], [100, 190]], { cls: 'data' });
  // stand-in
  D.box(560, 75, 220, 80, { title: I('12 V DC motor', 'moteur CC 12 V'), sub: I('370 / 385 size', 'taille 370 / 385'),
    info: I('The same kind of motor alone. Check it with a multimeter: about 0.1 to 0.5 A at 12 V with its light load, a few amperes at most when blocked.', 'Le même genre de moteur seul. Vérifiez-le au multimètre : environ 0,1 à 0,5 A sous 12 V avec sa charge légère, quelques ampères au plus quand il est bloqué.') });
  D.box(780, 85, 110, 60, { title: I('light load', 'charge légère'), sub: I('small fan or disc', 'petite hélice ou disque'),
    info: I('Optional: a small propeller, fan blade or cardboard disc on the shaft gives the motor some work, like the water does, so its current and start duty look like the pump’s.', 'Facultatif : une petite hélice, une pale de ventilateur ou un disque de carton sur l’arbre donne du travail au moteur, comme l’eau, pour que son courant et son rapport de démarrage ressemblent à ceux de la pompe.') });
  const rows = [
    [I('same: 12 V rail, IRLZ44N Q1, 220 Ω + 10 kΩ, flyback diode', 'pareil : rail 12 V, IRLZ44N Q1, 220 Ω + 10 kΩ, diode de roue libre'), 'v12'],
    [I('same: 20 kHz PWM on GPIO 25, soft start, minimum duty', 'pareil : PWM 20 kHz sur GPIO 25, démarrage progressif, rapport minimal'), 'v12'],
    [I('same: stop at once on low water, safe default at boot', 'pareil : arrêt immédiat sur eau basse, état sûr au démarrage'), 'v12'],
    [I('not the same: no water moves, so no flow to measure', 'pas pareil : aucune eau ne bouge, donc pas de débit à mesurer'), 'gnd'],
  ];
  rows.forEach(([t, cls], i) => { D.wire([[60, 230 + i * 38], [90, 230 + i * 38]], { cls }); D.text(100, 230 + i * 38, t, { size: 14 }); });
  D.note(490, 385, I('Swapping the stand-in for the pump later changes no code and no wiring: only the load on the two motor wires.', 'Remplacer plus tard le remplaçant par la pompe ne change ni le code ni le câblage : seulement la charge sur les deux fils du moteur.'), { anchor: 'middle' });
};
