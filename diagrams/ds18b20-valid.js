/* ds18b20-valid: a small circuit showing where a Reading becomes invalid - the DS18B20 on GPIO 4 with its 4.7 kOhm
 * pull-up; unplugged, it gives no answer, so the reading is {value, valid = false}. Lesson 3.2.3. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ds18b20-valid'] = function (D) {
  D.size(860, 330);
  D.minWidth(640);
  const I = (en, fr) => ({ en, fr });

  const esp = D.chip({ x: 30, y: 70, w: 150, name: 'ESP32', sub: 'DevKit V1',
    pins: { right: [{ n: '3V3', role: 'power' }, { n: 'GPIO4', alt: 'D4', role: 'used', info: I('cfg::pins::DS18B20 = 4: the 1-Wire data line.', 'cfg::pins::DS18B20 = 4 : la ligne de données 1-Wire.') }, { n: 'GND', role: 'gnd' }] } });
  const v = esp.pins['3V3'], d = esp.pins['GPIO4'], g = esp.pins['GND'];
  D.wire([v, [330, v[1]]], { cls: 'v33' });
  D.resistor([330, v[1]], [330, d[1]], { label: 'R', value: '4.7 kΩ', info: I('Pull-up of the 1-Wire bus: the line rests HIGH, the sensor pulls it LOW to talk.', 'Pull-up du bus 1-Wire : la ligne repose à HIGH, le capteur la tire à LOW pour parler.') });
  D.wire([d, [330, d[1]], [470, d[1]]], { cls: 'data' }); D.dot(330, d[1]);
  D.wire([[330, v[1]], [430, v[1]], [430, d[1] - 40], [470, d[1] - 40]], { cls: 'v33' });
  D.wire([g, [450, g[1]], [450, d[1] + 40], [470, d[1] + 40]], { cls: 'gnd' });
  D.chip({ x: 470, y: d[1] - 70, w: 130, name: 'DS18B20', sub: I('in the water', 'dans l’eau'),
    pins: { left: [{ n: 'VDD', role: 'power' }, { n: 'DQ', role: 'used' }, { n: 'GND', role: 'gnd' }] }, pitch: 40,
    info: I('Digital thermometer, ±0.5 °C. It answers a reset with a presence pulse; no answer = unplugged.', 'Thermomètre numérique, ±0,5 °C. Il répond à un reset par une impulsion de présence ; pas de réponse = débranché.') });
  D.box(660, 60, 180, 80, { title: '{ 26.4, true }', sub: I('sensor answers', 'le capteur répond'),
    info: I('Reading<float>: value 26.4 °C, valid = true. The control code may use it.', 'Reading<float> : valeur 26,4 °C, valid = true. Le code de commande peut l’utiliser.') });
  D.box(660, 190, 180, 80, { title: '{ ?, false }', sub: I('unplugged or 85 °C', 'débranché ou 85 °C'),
    info: I('No presence pulse, a bad CRC, or the 85 °C power-on value (above VALID_MAX 60): valid = false. The value must not be used; after 3 bad cycles SENSOR_FAULT is raised.', 'Pas d’impulsion de présence, un mauvais CRC, ou la valeur de mise sous tension 85 °C (au-dessus de VALID_MAX 60) : valid = false. La valeur ne doit pas être utilisée ; après 3 mauvais cycles, SENSOR_FAULT est levée.') });
  D.arrow([[600, d[1] - 20], [660, 100]], { cls: 'data' });
  D.arrow([[600, d[1] + 20], [660, 230]], { cls: 'data', dash: true });
};
