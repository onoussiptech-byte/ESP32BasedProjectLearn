/* ph-divider: the small circuit behind cfg::ph::DIVIDER_RATIO - PH-4502C output Po (up to 5 V) through 10 kOhm /
 * 15 kOhm into ADS1115 A0 (at most 3.0 V). Lesson 3.2.2. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ph-divider'] = function (D) {
  D.size(760, 330);
  const I = (en, fr) => ({ en, fr });

  const b = D.chip({ x: 30, y: 60, w: 150, name: 'PH-4502C', sub: I('pH board, 5 V', 'carte pH, 5 V'),
    pins: { right: [{ n: 'Po', role: 'used', info: I('Analog output of the board: about 2.5 V at pH 7, up to 5 V. Never wire it straight to the ESP32 or the ADS1115 (3.3 V).', 'Sortie analogique de la carte : environ 2,5 V à pH 7, jusqu’à 5 V. Ne jamais la câbler directement sur l’ESP32 ou l’ADS1115 (3,3 V).') }, { n: 'GND', role: 'gnd' }] } });
  const po = b.pins['Po'], g = b.pins['GND'];
  D.wire([po, [300, po[1]]], { cls: 'sig' });
  D.resistor([300, po[1]], [300, 170], { label: 'R1', value: '10 kΩ', info: I('Upper resistor of the divider.', 'Résistance haute du diviseur.') });
  D.dot(300, 170);
  D.resistor([300, 170], [300, 270], { label: 'R2', value: '15 kΩ', info: I('Lower resistor: the ADC sees the voltage across it.', 'Résistance basse : le CAN voit la tension à ses bornes.') });
  D.ground(300, 270);
  D.wire([g, [210, g[1]], [210, 270]], { cls: 'gnd' }); D.ground(210, 270);
  D.wire([[300, 170], [470, 170]], { cls: 'sig', label: [320, 150, 'Vadc = 0.6 × Vboard'] });
  D.chip({ x: 470, y: 130, w: 150, name: 'ADS1115', sub: '3.3 V · 0x48', pins: { left: [{ n: 'A0', role: 'used', info: I('cfg::ads::CH_PH = 0. At most 5 × 0.6 = 3.0 V reaches it, under its 3.3 V supply.', 'cfg::ads::CH_PH = 0. Au plus 5 × 0,6 = 3,0 V y arrive, sous son alimentation de 3,3 V.') }] } });
  D.note(380, 300, 'DIVIDER_RATIO = 15 / (10 + 15) = 0.6', { anchor: 'middle', size: 13, cls: 'dg-mono' });
};
