/* velxio-standins: the Velxio bench for lessons 3.2.6 to 3.2.9 - Velxio has no float switch and no DS18B20, so a
 * Slide Switch plays the float on D27, an NTC Temperature Sensor plays the probe on D35, and a second Slide Switch on
 * D14 "unplugs" it. Lesson 3.2.9. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['velxio-standins'] = function (D) {
  D.size(980, 430);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const esp = D.chip({ x: 40, y: 60, w: 170, name: 'ESP32 DevKit V1', sub: 'Velxio', pitch: 60,
    pins: { right: [{ n: '3V3', role: 'power' }, { n: 'D27', role: 'used', info: I('cfg::pins::FLOAT_SWITCH: INPUT_PULLUP.', 'cfg::pins::FLOAT_SWITCH : INPUT_PULLUP.') }, { n: 'D35', role: 'input', info: I('ADC1 input for the NTC stand-in (bench only: in AquaNode GPIO 35 is the pH fallback).', 'Entrée ADC1 pour le remplaçant NTC (banc seulement : dans AquaNode le GPIO 35 est le secours du pH).') }, { n: 'D14', role: 'spare', info: I('A spare pin of the ICD, used as the "probe unplugged" switch.', 'Une broche libre de l’ICD, utilisée comme interrupteur « sonde débranchée ».') }, { n: 'GND', role: 'gnd' }] } });
  const p = esp.pins;
  D.box(560, 40, 380, 80, { title: I('Slide Switch  →  float switch', 'Slide Switch  →  flotteur'), sub: I('middle pin 2 to D27, pin 1 to GND', 'broche du milieu 2 vers D27, broche 1 vers GND'),
    info: I('It stays where you put it, like a float. One side = contact closed = LOW WATER. If sliding changes nothing, use pin 3 instead of pin 1. A Pushbutton (held) also works for short tests of the bounce counter.', 'Il reste là où on le met, comme un flotteur. Un côté = contact fermé = EAU BASSE. Si glisser ne change rien, utilisez la broche 3 au lieu de la 1. Un Pushbutton (maintenu) marche aussi pour de courts essais du compteur d’anti-rebond.') });
  D.box(560, 160, 380, 80, { title: I('NTC Temperature Sensor  →  DS18B20', 'NTC Temperature Sensor  →  DS18B20'), sub: 'VCC 3V3 · GND · OUT → D35',
    info: I('An analog part: OUT is a voltage that changes with the temperature you set on the part. The Beta equation turns the 12-bit reading into °C. It replaces the 1-Wire probe only for the filter and validity logic, not the protocol.', 'Un composant analogique : OUT est une tension qui varie avec la température réglée sur le composant. L’équation Beta transforme la lecture 12 bits en °C. Il remplace la sonde 1-Wire seulement pour la logique de filtre et de validité, pas pour le protocole.') });
  D.box(560, 280, 380, 80, { title: I('Slide Switch  →  "probe unplugged"', 'Slide Switch  →  « sonde débranchée »'), sub: I('middle pin 2 to D14, pin 1 to GND', 'broche du milieu 2 vers D14, broche 1 vers GND'),
    info: I('Slide it to GND: readTempC() returns {last, false}, exactly what the real module does when the DS18B20 stops answering.', 'Glissez-le vers GND : readTempC() renvoie {last, false}, exactement ce que fait le vrai module quand le DS18B20 ne répond plus.') });
  D.wire([p['D27'], [520, p['D27'][1]], [520, 80], [560, 80]], { cls: 'sig' });
  D.wire([p['D35'], [500, p['D35'][1]], [500, 200], [560, 200]], { cls: 'data' });
  D.wire([p['D14'], [520, p['D14'][1]], [520, 320], [560, 320]], { cls: 'sig' });
  D.wire([p['3V3'], [480, p['3V3'][1]], [480, 215], [560, 215]], { cls: 'v33' });
  D.wire([p['GND'], [460, p['GND'][1]], [460, 380], [950, 380], [950, 100], [940, 100]], { cls: 'gnd' });
  D.wire([[950, 225], [940, 225]], { cls: 'gnd' }); D.wire([[950, 340], [940, 340]], { cls: 'gnd' });
  D.note(490, 415, I('The real DS18B20 module also compiles in Velxio (add OneWire and DallasTemperature in Libraries): with no part on D4 it shows its "no DS18B20" path.', 'Le vrai module DS18B20 compile aussi dans Velxio (ajoutez OneWire et DallasTemperature dans Libraries) : sans composant sur D4, il montre son chemin « no DS18B20 ».'), { anchor: 'middle', size: 12 });
};
