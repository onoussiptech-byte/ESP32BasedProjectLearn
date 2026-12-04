/* onewire-circuit: the DS18B20 waterproof probe on the AquaNode 1-Wire bus - GPIO 4 as bus master, 4.7 kOhm pull-up
 * to 3.3 V, external power (VDD to 3.3 V), the 100 nF decoupling of the ICD, and a possible second probe. Lesson 3.2.8. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['onewire-circuit'] = function (D) {
  D.size(980, 420);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const esp = D.chip({ x: 30, y: 90, w: 160, name: 'ESP32', sub: I('bus master', 'maître du bus'), pitch: 60,
    pins: { right: [{ n: '3V3', role: 'power' }, { n: 'GPIO4', alt: 'D4', role: 'used', info: I('cfg::pins::DS18B20 = 4. The OneWire library drives it as an open-drain line: it only pulls LOW or lets go.', 'cfg::pins::DS18B20 = 4. La bibliothèque OneWire la pilote comme une ligne à drain ouvert : elle tire seulement à LOW ou relâche.') }, { n: 'GND', role: 'gnd' }] } });
  const v = esp.pins['3V3'], d = esp.pins['GPIO4'], g = esp.pins['GND'];
  D.wire([v, [560, v[1]]], { cls: 'v33' });
  D.wire([g, [560, g[1]]], { cls: 'gnd' });
  D.resistor([320, v[1]], [320, d[1]], { label: 'R_PU', value: '4.7 kΩ', info: I('The bus pull-up (ICD: 4.7 kΩ to 3.3 V). When nobody pulls, the line rests HIGH. Without it the bus never rises: no device is found and the reading is -127 °C.', 'Le pull-up du bus (ICD : 4,7 kΩ vers 3,3 V). Quand personne ne tire, la ligne repose à HIGH. Sans lui, le bus ne remonte jamais : aucun capteur n’est trouvé et la lecture vaut -127 °C.') });
  D.dot(320, v[1]); D.dot(320, d[1]);
  D.wire([d, [560, d[1]]], { cls: 'data', label: [340, d[1] - 12, 'DQ'] });
  D.capacitor([420, v[1]], [420, g[1]], { label: 'C', value: '100 nF', info: I('Decoupling at the sensor power entry (ICD noise rule), close to the terminal block.', 'Découplage à l’entrée d’alimentation du capteur (règle de bruit de l’ICD), près du bornier.') });
  D.dot(420, v[1]); D.dot(420, g[1]);
  // probe 1
  D.box(600, 60, 330, 160, { cls: 'dg-water', r: 12 });
  D.text(765, 82, I('waterproof probe (stainless tube, 3 wires)', 'sonde étanche (tube inox, 3 fils)'), { anchor: 'middle', weight: 700, size: 13 });
  D.wire([[560, v[1]], [600, v[1]], [600, 120], [640, 120]], { cls: 'v33' });
  D.wire([[560, d[1]], [600, d[1]], [600, 150], [640, 150]], { cls: 'data' });
  D.wire([[560, g[1]], [610, g[1]], [610, 180], [640, 180]], { cls: 'gnd' });
  D.chip({ x: 640, y: 100, w: 150, name: 'DS18B20', sub: I('ROM 28-…', 'ROM 28-…'), pitch: 30,
    pins: { left: [{ n: 'VDD', role: 'power', info: I('External power, 3.0 to 5.5 V: AquaNode uses 3.3 V (not parasite power).', 'Alimentation externe, 3,0 à 5,5 V : AquaNode utilise 3,3 V (pas l’alimentation parasite).') }, { n: 'DQ', role: 'used', info: I('Data in/out: the only signal wire.', 'Données entrée/sortie : le seul fil de signal.') }, { n: 'GND', role: 'gnd' }] },
    info: I('Each DS18B20 has a unique 64-bit ROM code: family 28h, a 48-bit serial number and a CRC byte. Several probes can share the same 3 wires.', 'Chaque DS18B20 a un code ROM unique de 64 bits : famille 28h, un numéro de série de 48 bits et un octet de CRC. Plusieurs sondes peuvent partager les 3 mêmes fils.') });
  D.note(860, 120, I('often red', 'souvent rouge'), { size: 11 }); D.note(860, 150, I('often yellow', 'souvent jaune'), { size: 11 }); D.note(860, 180, I('often black', 'souvent noir'), { size: 11 });
  D.box(640, 270, 290, 70, { title: I('second probe (upgrade)', 'seconde sonde (amélioration)'), sub: I('same 3 wires, its own ROM code', 'les 3 mêmes fils, son propre code ROM'),
    info: I('The upgrade list has a second DS18B20 (2,500 FCFA). It joins the same bus; the driver addresses each one by its ROM code (getTempCByIndex(1) or by address).', 'La liste des améliorations prévoit un second DS18B20 (2 500 FCFA). Il rejoint le même bus ; le pilote adresse chacun par son code ROM (getTempCByIndex(1) ou par adresse).') });
  D.wire([[600, 150], [600, 305], [640, 305]], { cls: 'data', dash: true });
  D.note(330, 380, I('Wire colours vary between makers: check the probe’s sheet or measure before connecting.', 'Les couleurs des fils varient selon les fabricants : vérifiez la fiche de la sonde ou mesurez avant de brancher.'), { anchor: 'middle' });
};
