/* mlb-circuit: the MultiLED Blink circuit - GPIO4 and GPIO5 of the ESP32, each through a 220 ohm resistor to an LED, both
 * cathodes to GND. The same circuit is built in Velxio and on a breadboard. Lessons 1.8.9 and 1.8.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-circuit'] = function (D) {
  D.size(860, 300);
  D.minWidth(580);
  const I = (en, fr) => ({ en, fr });
  const pin = (n, role, en, fr) => ({ n, role, info: I(en, fr) });
  D.chip({ x: 290, y: 30, w: 180, pitch: 40, name: 'ESP32', sub: 'NodeMCU-32S / DevKit',
    pins: { right: [
      pin('GPIO4', 'used', 'LED 1. Output set by digitalWrite(): HIGH = 3.3 V (LED on), LOW = 0 V (LED off). 1.2 s on, 0.8 s off.',
        'LED 1. Sortie réglée par digitalWrite() : HIGH = 3,3 V (LED allumée), LOW = 0 V (LED éteinte). 1,2 s allumée, 0,8 s éteinte.'),
      pin('GPIO5', 'used', 'LED 2: 0.5 s on, 0.5 s off. GPIO5 is a strapping pin (it is read once at reset): an LED with its resistor does not disturb it.',
        'LED 2 : 0,5 s allumée, 0,5 s éteinte. GPIO5 est une broche de configuration (lue une fois au reset) : une LED avec sa résistance ne la dérange pas.'),
      pin('GND', 'gnd', 'Common ground: both LED cathodes return here.', 'Masse commune : les deux cathodes reviennent ici.')] } });
  const led = (y, r, n, en, fr) => {
    D.resistor([530, y], [630, y], { label: r, value: '220 Ω',
      info: I('Limits the current: (3.3 V − about 2 V for a red LED) / 220 Ω ≈ 6 mA, safe for the pin (an ESP32 pin should stay well under 20 mA) and for the LED. 220 to 330 Ω all work. Velxio: “Resistor 220 Ω”.',
        'Limite le courant : (3,3 V − environ 2 V pour une LED rouge) / 220 Ω ≈ 6 mA, sans danger pour la broche (une broche d’ESP32 doit rester bien sous 20 mA) et pour la LED. 220 à 330 Ω conviennent. Velxio : « Resistor 220 Ω ».') });
    D.diode([630, y], [700, y], { led: true, info: I(en, fr) });
    D.note(636, y + 26, 'A', { weight: 700 }); D.note(690, y + 26, 'C', { weight: 700 });
    D.wire([[700, y], [760, y]], { cls: 'gnd' });
    D.note(720, y - 12, n, { weight: 700 });
  };
  led(70, 'R1', 'LED 1', 'LED 1: anode (long leg, A) towards R1, cathode (short leg, flat side, C) to GND. Velxio part “LED”, pins A and C.',
    'LED 1 : anode (longue patte, A) vers R1, cathode (patte courte, côté plat, C) vers GND. Composant Velxio « LED », broches A et C.');
  D.wire([[500, 70], [530, 70]], { cls: 'sig' });
  D.wire([[500, 110], [515, 110], [515, 180], [530, 180]], { cls: 'sig' });
  led(180, 'R2', 'LED 2', 'LED 2, wired like LED 1, on GPIO5. Another colour makes the two rhythms easy to tell apart.',
    'LED 2, câblée comme la LED 1, sur GPIO5. Une autre couleur aide à distinguer les deux rythmes.');
  D.wire([[760, 70], [760, 240], [505, 240], [505, 150], [500, 150]], { cls: 'gnd', info: I('Both cathodes go to the GND pin of the board.', 'Les deux cathodes vont à la broche GND de la carte.') });
  D.dot(760, 180, 'gnd');
  D.note(40, 70, I('HIGH: ≈ 6 mA flows, the LED lights', 'HIGH : ≈ 6 mA circulent, la LED s’allume'), { size: 13 });
  D.note(40, 285, I('Velxio: board “ESP32 DevKit V1”, parts LED × 2 and Resistor 220 Ω × 2. Breadboard: the same, with the long LED leg towards the resistor.',
    'Velxio : carte « ESP32 DevKit V1 », composants LED × 2 et Resistor 220 Ω × 2. Plaque d’essai : la même chose, longue patte de la LED vers la résistance.'), { size: 12 });
};
