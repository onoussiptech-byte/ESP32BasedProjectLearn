/* velxio-bench: the AquaNode stand-ins wired in Velxio on the real AquaNode pins (CLAUDE.md section 8):
 * potentiometer = pH on GPIO35, signal generator = flow pulses on GPIO34, slide switch = float switch on GPIO27,
 * LEDs = the four outputs on GPIO25, 26, 33, 32. Lesson 3.1.8. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['velxio-bench'] = function (D) {
  D.size(900, 330);
  D.minWidth(660);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });

  D.chip({ x: 340, y: 40, w: 200, pitch: 40, name: 'ESP32', sub: 'DevKit V1', nameY: 100,
    info: I('The same board and the same pins as the real AquaNode, so the code needs no change for these tests.',
      'La même carte et les mêmes broches que le vrai AquaNode : le code ne change pas pour ces essais.'),
    pins: {
      left: [pin('3V3', 'power', '3.3 V for the potentiometer.', '3,3 V pour le potentiomètre.'),
        pin('GPIO35', 'input', 'pH input (ADC1), the fallback pin of the firmware.', 'Entrée pH (ADC1), la broche de secours du firmware.'),
        pin('GPIO34', 'used', 'Flow pulses, input only.', 'Impulsions de débit, entrée seule.'),
        pin('GPIO27', 'used', 'Float switch, internal pull-up.', 'Flotteur, pull-up interne.')],
      right: [pin('GPIO25', 'used', 'Pump PWM.', 'MLI pompe.'), pin('GPIO26', 'used', 'Air pump.', 'Pompe à air.'),
        pin('GPIO33', 'used', 'Dosing pump.', 'Pompe doseuse.'), pin('GPIO32', 'used', 'Heater demo.', 'Chauffage démo.')],
    } });

  // potentiometer = pH probe + PH-4502C + divider + ADS1115
  D.chip({ x: 20, y: 60, w: 170, pitch: 30, name: I('Potentiometer', 'Potentiomètre'), sub: I('pH stand-in', 'remplace le pH'),
    info: I('Velxio has no pH probe and no ADS1115. A potentiometer between 3.3 V and GND gives 0 to 3.3 V on GPIO35; the code turns that voltage into a pH value. Turn the knob while the simulation runs.',
      'Velxio n’a ni sonde pH ni ADS1115. Un potentiomètre entre 3,3 V et GND donne 0 à 3,3 V sur GPIO35 ; le code transforme cette tension en pH. Tournez le bouton pendant la simulation.'),
    pins: { right: [pin('VCC', 'power', '3.3 V.', '3,3 V.'), pin('SIG', 'used', 'Wiper: 0 to 3.3 V.', 'Curseur : 0 à 3,3 V.'), pin('GND', 'gnd', 'Ground.', 'Masse.')] } });
  D.wire([[220, 90], [260, 90], [260, 80], [310, 80]], { cls: 'v33' });
  D.wire([[220, 120], [310, 120]], { cls: 'sig' });
  D.wire([[220, 150], [235, 150]], { cls: 'gnd' }); D.ground(235, 150);

  // signal generator = YF-S201 flow sensor
  D.chip({ x: 20, y: 190, w: 170, pitch: 30, name: I('Generator', 'Générateur'), sub: I('flow stand-in', 'remplace le débit'),
    info: I('A square wave stands in for the YF-S201 pulses: about 7.5 Hz for 1 L/min, so 10.5 Hz for the 1.4 L/min target. Keep its amplitude at 3.3 V.',
      'Un signal carré remplace les impulsions du YF-S201 : environ 7,5 Hz pour 1 L/min, donc 10,5 Hz pour la cible de 1,4 L/min. Garder son amplitude à 3,3 V.'),
    pins: { right: [pin('OUT', 'used', 'Square wave, 0 to 3.3 V.', 'Signal carré, 0 à 3,3 V.'), pin('GND', 'gnd', 'Ground.', 'Masse.')] } });
  D.wire([[220, 220], [280, 220], [280, 160], [310, 160]], { cls: 'sig' });
  D.wire([[220, 250], [235, 250]], { cls: 'gnd' }); D.ground(235, 250);

  // slide switch = float switch
  D.wire([[310, 200], [300, 200]], { cls: 'sig' });
  D.switch([300, 200], [300, 290], { info: I('A slide switch to GND stands in for the float switch: closed = LOW = low water. Slide it while the simulation runs and watch the pump LED go out.',
    'Un interrupteur à glissière vers GND remplace le flotteur : fermé = LOW = eau basse. Faites-le glisser pendant la simulation et regardez la LED de la pompe s’éteindre.') });
  D.ground(300, 290);
  D.note(290, 316, I('slide switch: float stand-in', 'interrupteur : remplace le flotteur'), { anchor: 'end', size: 13 });

  // LEDs = the four outputs
  [[80, I('pump (Q1)', 'pompe (Q1)')], [120, I('air pump (Q2)', 'pompe à air (Q2)')], [160, I('dosing (Q3)', 'dosage (Q3)')], [200, I('heater (Q4)', 'chauffage (Q4)')]].forEach(([y, lab]) => {
    D.resistor([570, y], [650, y], { value: '220 Ω', info: I('Current-limiting resistor for the LED.', 'Résistance qui limite le courant de la LED.') });
    D.diode([650, y], [710, y], { led: true, info: I('An LED shows the output: lit = the MOSFET would be ON. PWM on GPIO25 changes its brightness.',
      'Une LED montre la sortie : allumée = le MOSFET serait passant. La MLI sur GPIO25 change sa luminosité.') });
    D.wire([[710, y], [740, y]], { cls: 'gnd' }); D.ground(740, y);
    D.note(770, y, lab, { size: 13, cls: '' });
  });
  D.note(640, 250, I('LEDs: output stand-ins (pumps, heater)', 'LED : remplacent les sorties (pompes, chauffage)'), { anchor: 'middle', size: 13 });
};
