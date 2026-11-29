/* bp-stepper: output 2 of the basic project in Velxio - ESP32 -> A4988 Stepper Driver -> Stepper Motor (Velxio pin names). */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-stepper'] = function (D) {
  D.size(1060, 400);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });
  D.chip({ x: 120, y: 30, w: 180, pitch: 40, name: 'ESP32', sub: 'DevKit V1',
    pins: { right: [pin('GPIO26', 'used', 'STEP: one pulse = one step.', 'STEP : une impulsion = un pas.'), pin('GPIO27', 'used', 'DIR: the direction.', 'DIR : le sens.'),
      pin('3V3', 'power', 'Logic supply of the A4988 (VDD accepts 3 to 5.5 V).', 'Alimentation logique de l’A4988 (VDD accepte 3 à 5,5 V).'), pin('GND', 'gnd', 'Common ground.', 'Masse commune.')] } });
  const a = D.chip({ x: 450, y: 30, w: 190, pitch: 40, name: 'A4988', sub: I('stepper driver', 'pilote pas à pas'),
    info: I('Velxio “A4988 Stepper Driver”. It turns STEP pulses into coil currents. Real board: motor supply VMOT 8 to 35 V with a 100 µF capacitor, and set its current limit before use.',
      '« A4988 Stepper Driver » de Velxio. Il transforme les impulsions STEP en courants dans les bobines. Vraie carte : alimentation moteur VMOT de 8 à 35 V avec un condensateur de 100 µF, et régler sa limite de courant avant usage.'),
    pins: { left: [pin('STEP', 'used', 'From GPIO26.', 'Depuis GPIO26.'), pin('DIR', 'used', 'From GPIO27.', 'Depuis GPIO27.'), pin('VDD', 'power', 'Logic supply, 3.3 V.', 'Alimentation logique, 3,3 V.'),
      pin('GND', 'gnd', 'Logic ground.', 'Masse logique.'), pin('ENABLE', 'gnd', 'LOW = outputs on: tied to GND.', 'LOW = sorties actives : reliée à GND.')],
      right: [pin('1A', 'used', 'Coil A, to A+.', 'Bobine A, vers A+.'), pin('1B', 'used', 'Coil A, to A−.', 'Bobine A, vers A−.'), pin('2A', 'used', 'Coil B, to B+.', 'Bobine B, vers B+.'),
        pin('2B', 'used', 'Coil B, to B−.', 'Bobine B, vers B−.'), pin('VMOT', 'power', 'Motor supply (8 to 35 V on the real board).', 'Alimentation du moteur (8 à 35 V sur la vraie carte).'),
        pin('GND.2', 'gnd', 'Motor-supply ground.', 'Masse de l’alimentation moteur.')],
      bottom: [null, pin('RESET', 'power', 'Tied to SLEEP: both stay HIGH, the driver is awake.', 'Reliée à SLEEP : les deux restent HIGH, le pilote est éveillé.'),
        pin('SLEEP', 'power', 'Tied to RESET.', 'Reliée à RESET.')] } });
  D.wire([[330, 70], [420, 70]], { cls: 'sig', label: [345, 58, 'STEP'] });
  D.wire([[330, 110], [420, 110]], { cls: 'sig', label: [345, 98, 'DIR'] });
  D.wire([[330, 150], [420, 150]], { cls: 'v33' });
  D.wire([[330, 190], [420, 190]], { cls: 'gnd' });
  D.wire([[420, 230], [400, 230]], { cls: 'gnd' }); D.ground(400, 230);
  const bx = a.box.x, by = a.box.y + a.box.h + 40;
  D.wire([[bx + 80, by], [bx + 80, by + 14], [bx + 120, by + 14], [bx + 120, by]], { cls: 'v33', info: I('RESET and SLEEP joined.', 'RESET et SLEEP reliées.') });
  D.chip({ x: 840, y: 30, w: 150, pitch: 40, name: I('Stepper', 'Moteur'), sub: I('Stepper Motor', 'Stepper Motor'),
    info: I('Velxio “Stepper Motor”, a bipolar motor: coil A between A+ and A−, coil B between B+ and B−. Its shaft turns on the canvas while it steps.',
      '« Stepper Motor » de Velxio, un moteur bipolaire : bobine A entre A+ et A−, bobine B entre B+ et B−. Son axe tourne sur le schéma quand il avance.'),
    pins: { left: [pin('A+', 'used', 'Coil A.', 'Bobine A.'), pin('A-', 'used', 'Coil A.', 'Bobine A.'), pin('B+', 'used', 'Coil B.', 'Bobine B.'), pin('B-', 'used', 'Coil B.', 'Bobine B.')] } });
  [70, 110, 150, 190].forEach((y) => D.wire([[670, y], [810, y]], { cls: 'data' }));
  D.wire([[670, 230], [780, 230], [780, 330]], { cls: 'v12' }); D.note(790, 330, I('+12 V motor supply (real board)', '+12 V alimentation moteur (vraie carte)'), { size: 13 });
  D.wire([[670, 270], [710, 270]], { cls: 'gnd' }); D.ground(710, 270);
};
