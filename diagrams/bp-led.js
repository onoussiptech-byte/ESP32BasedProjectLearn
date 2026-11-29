/* bp-led: output 1 of the basic project in Velxio - GPIO4, a 220 ohm resistor, the LED, GND. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-led'] = function (D) {
  D.size(820, 170);
  D.minWidth(560);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });
  D.chip({ x: 290, y: 30, w: 180, pitch: 40, name: 'ESP32', sub: 'DevKit V1',
    pins: { right: [pin('GPIO4', 'used', 'Output: HIGH = 3.3 V, the LED lights.', 'Sortie : HIGH = 3,3 V, la LED s’allume.'), pin('GND', 'gnd', 'Ground.', 'Masse.')] } });
  D.resistor([500, 70], [600, 70], { label: 'R1', value: '220 Ω',
    info: I('Limits the current: (3.3 V − about 2 V for a red LED) / 220 Ω ≈ 6 mA, safe for the pin and the LED. Velxio part “Resistor 220 Ω”, pins 1 and 2.',
      'Limite le courant : (3,3 V − environ 2 V pour une LED rouge) / 220 Ω ≈ 6 mA, sans danger pour la broche et la LED. Composant Velxio « Resistor 220 Ω », broches 1 et 2.') });
  D.diode([600, 70], [670, 70], { led: true, info: I('Velxio part “LED”: pin A (anode, the long leg) towards the resistor, pin C (cathode) to GND.',
    'Composant Velxio « LED » : broche A (anode, la longue patte) vers la résistance, broche C (cathode) vers GND.') });
  D.note(606, 96, 'A', { weight: 700 }); D.note(660, 96, 'C', { weight: 700 });
  D.wire([[670, 70], [720, 70], [720, 110], [500, 110]], { cls: 'gnd', info: I('LED cathode back to GND.', 'Cathode de la LED vers GND.') });
  D.note(40, 82, I('GPIO4 HIGH: about 6 mA flows, the LED lights', 'GPIO4 HIGH : environ 6 mA, la LED s’allume'), { size: 13 });
};
