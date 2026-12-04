/* tlc-velxio: the Velxio bench of the subproject - no DC motor, DS18B20 or float switch in Velxio, so LEDs show the pump
 * duty (D25) and the heater (D32), the NTC part plays the probe (D35), Slide Switches play the float (D27) and the "unplug"
 * (D14), and the oscilloscope watches the PWM. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-velxio'] = function (D) {
  D.size(980, 460);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  const esp = D.chip({ x: 300, y: 60, w: 250, name: 'ESP32 DevKit V1', sub: 'Velxio', pitch: 52,
    pins: { left: [{ n: 'D27', role: 'used' }, { n: 'D14', role: 'spare' }, { n: 'D35', role: 'input' }, { n: '3V3', role: 'power' }, { n: 'GND', role: 'gnd' }],
            right: [{ n: 'D25', role: 'used' }, { n: 'D32', role: 'used' }, { n: 'GND', role: 'gnd' }] } });
  const P = esp.pins;
  const box = (x, y, t, s, info) => D.box(x, y, 210, 60, { title: t, sub: s, size: 13, info });
  box(20, 40, I('Slide Switch → float', 'Slide Switch → flotteur'), 'pin 2 → D27, pin 1 → GND', I('Slide to GND = LOW WATER. LevelSwitch needs 3 samples (0.2 s) to accept it, 30 (2.9 s) to come back.', 'Glisser vers GND = EAU BASSE. LevelSwitch a besoin de 3 échantillons (0,2 s) pour l’accepter, 30 (2,9 s) pour revenir.'));
  box(20, 130, I('Slide Switch → "unplug"', 'Slide Switch → « débrancher »'), 'pin 2 → D14, pin 1 → GND', I('Makes the NTC stand-in answer {last, false}: the heater must go OFF, and after 3 cycles SENSOR_FAULT shows.', 'Fait répondre {last, false} au remplaçant NTC : le chauffage doit passer à OFF, et après 3 cycles SENSOR_FAULT apparaît.'));
  box(20, 220, I('NTC Temperature Sensor', 'NTC Temperature Sensor'), 'OUT → D35 · VCC 3V3 · GND', I('Set its temperature on the part: below 26.5 °C the heater LED lights, above 27.5 °C it goes out.', 'Réglez sa température sur le composant : sous 26,5 °C la LED du chauffage s’allume, au-dessus de 27,5 °C elle s’éteint.'));
  D.wire([[230, 70], [260, 70], [260, P['D27'][1]], P['D27']], { cls: 'sig' });
  D.wire([[230, 160], [270, 160], [270, P['D14'][1]], P['D14']], { cls: 'sig' });
  D.wire([[230, 250], [280, 250], [280, P['D35'][1]], P['D35']], { cls: 'data' });
  const led = (y, pin, t, info) => {
    D.resistor([P[pin][0], P[pin][1]], [P[pin][0] + 120, P[pin][1]], { label: '220 Ω' });
    D.diode([P[pin][0] + 120, P[pin][1]], [P[pin][0] + 200, P[pin][1]], { led: true, info });
    D.text(P[pin][0] + 160, P[pin][1] + 26, t, { anchor: 'middle', size: 12, weight: 700 });
    D.wire([[P[pin][0] + 200, P[pin][1]], [P[pin][0] + 240, P[pin][1]], [P[pin][0] + 240, 330]], { cls: 'gnd' });
  };
  led(0, 'D25', I('pump LED', 'LED pompe'), I('Stands in for the DC motor: its brightness follows the PWM duty (0 → 60 % in 0.6 s, 0 at once on low water).', 'Remplace le moteur CC : sa luminosité suit le rapport PWM (0 → 60 % en 0,6 s, 0 tout de suite sur eau basse).'));
  led(0, 'D32', I('heater LED', 'LED chauffage'), I('ON = the heater demo resistors would be heating.', 'ON = les résistances de démonstration chaufferaient.'));
  D.ground(P['D25'][0] + 240, 330);
  D.box(560, 360, 360, 70, { title: I('Instruments → Oscilloscope → D25', 'Instruments → Oscilloscope → D25'), sub: I('watch the duty ramp and the instant stop', 'observer la rampe du rapport et l’arrêt immédiat'),
    info: I('Add a channel on D25 (3.1.8): the pulses widen during the soft start and vanish at once on low water.', 'Ajoutez une voie sur D25 (3.1.8) : les impulsions s’élargissent pendant le démarrage progressif et disparaissent tout de suite sur eau basse.') });
  D.note(490, 445, I('Velxio has no DC motor, DS18B20 or float switch: these stand-ins exercise the same code paths.', 'Velxio n’a ni moteur CC, ni DS18B20, ni flotteur : ces remplaçants font suivre les mêmes chemins de code.'), { anchor: 'middle', size: 12 });
};
