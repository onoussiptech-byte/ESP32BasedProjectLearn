/* bp-pot: input 2 of the basic project in Velxio - the Potentiometer between 3V3 and GND, wiper on GPIO34. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-pot'] = function (D) {
  D.size(820, 200);
  D.minWidth(560);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });
  D.chip({ x: 290, y: 30, w: 180, pitch: 40, name: 'ESP32', sub: 'DevKit V1',
    pins: { right: [pin('3V3', 'power', '3.3 V for the potentiometer: never 5 V on an ESP32 pin.', '3,3 V pour le potentiomètre : jamais 5 V sur une broche de l’ESP32.'),
      pin('GPIO34', 'used', 'ADC1 input (input only): 0 to 3.3 V gives 0 to 4095.', 'Entrée ADC1 (entrée seule) : 0 à 3,3 V donnent 0 à 4095.'),
      pin('GND', 'gnd', 'Ground.', 'Masse.')] } });
  D.chip({ x: 600, y: 30, w: 150, pitch: 40, name: I('Potentiometer', 'Potentiomètre'), sub: 'Velxio',
    info: I('Velxio “Potentiometer”: pins VCC, SIG (the wiper) and GND. Drag its knob while the simulation runs.',
      '« Potentiometer » de Velxio : broches VCC, SIG (le curseur) et GND. Tournez son bouton pendant la simulation.'),
    pins: { left: [pin('VCC', 'power', 'One end of the track, to 3V3.', 'Un bout de la piste, vers 3V3.'), pin('SIG', 'used', 'The wiper: a voltage between 0 and 3.3 V.', 'Le curseur : une tension entre 0 et 3,3 V.'),
      pin('GND', 'gnd', 'The other end, to GND.', 'L’autre bout, vers GND.')] } });
  D.wire([[500, 70], [570, 70]], { cls: 'v33' });
  D.wire([[500, 110], [570, 110]], { cls: 'sig' });
  D.wire([[500, 150], [570, 150]], { cls: 'gnd' });
  D.note(40, 100, I('knob turned: SIG goes from 0 V to 3.3 V', 'bouton tourné : SIG va de 0 V à 3,3 V'), { size: 13 });
  D.note(40, 125, I('analogRead(34): 0 … 4095', 'analogRead(34) : 0 … 4095'), { size: 13 });
};
