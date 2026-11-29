/* bp-button: input 1 of the basic project in Velxio - the Pushbutton part between GPIO18 and GND. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-button'] = function (D) {
  D.size(820, 170);
  D.minWidth(560);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });
  D.chip({ x: 290, y: 30, w: 180, pitch: 40, name: 'ESP32', sub: 'DevKit V1',
    pins: { right: [pin('GPIO18', 'used', 'Input with the internal pull-up: HIGH when released, LOW when pressed.', 'Entrée avec le pull-up interne : HIGH relâché, LOW appuyé.'),
      pin('GND', 'gnd', 'Ground.', 'Masse.')] } });
  D.chip({ x: 600, y: 30, w: 130, pitch: 40, name: I('Pushbutton', 'Bouton'), sub: 'Velxio',
    info: I('Velxio “Pushbutton”: pins 1.l and 2.l (left), 1.r and 2.r (right). Click it while the simulation runs to press it.',
      '« Pushbutton » de Velxio : broches 1.l et 2.l (à gauche), 1.r et 2.r (à droite). Cliquez dessus pendant la simulation pour l’appuyer.'),
    pins: { left: [pin('1.l', 'used', 'One side of the switch, to GPIO18.', 'Un côté du contact, vers GPIO18.'), pin('2.l', 'gnd', 'Other side of the switch, to GND.', 'L’autre côté du contact, vers GND.')] } });
  D.wire([[500, 70], [570, 70]], { cls: 'sig', info: I('GPIO18 to the button.', 'GPIO18 vers le bouton.') });
  D.wire([[500, 110], [570, 110]], { cls: 'gnd', info: I('The button closes to GND: no external resistor, the ESP32 pull-up does the job.', 'Le bouton ferme vers GND : pas de résistance externe, le pull-up de l’ESP32 suffit.') });
  D.note(40, 70, I('released: GPIO18 = HIGH (pull-up)', 'relâché : GPIO18 = HIGH (pull-up)'), { size: 13 });
  D.note(40, 95, I('pressed: GPIO18 = LOW (to GND)', 'appuyé : GPIO18 = LOW (vers GND)'), { size: 13 });
};
