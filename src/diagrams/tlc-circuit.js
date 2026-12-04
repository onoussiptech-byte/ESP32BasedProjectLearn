/* tlc-circuit: the full circuit of the subproject - adapter, fuse, 12 V rail, two low-side MOSFET stages (Q1 with the DC
 * motor and its flyback diode, Q4 with the two 47 Ohm 5 W heater resistors), the gate resistors and pull-downs, and the two
 * sensor inputs (DS18B20 with 4.7 kOhm, float switch). Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-circuit'] = function (D) {
  D.size(980, 560);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  // power entry
  D.box(20, 20, 130, 54, { title: I('adapter', 'adaptateur'), sub: '19 V', size: 13 });
  D.fuse([150, 47], [230, 47], { label: '3 A', info: I('In the + lead, first after the jack (ICD 4.1). It blows on a short.', 'Dans le fil +, juste après la prise (ICD 4.1). Il fond sur un court-circuit.') });
  D.box(230, 20, 140, 54, { title: 'LM2596 #1', sub: '19 V → 12.0 V', size: 13, info: I('Set to 12.0 V with a multimeter BEFORE connecting a load.', 'Réglé à 12,0 V au multimètre AVANT de brancher une charge.') });
  D.wire([[370, 47], [940, 47]], { cls: 'v12', label: [380, 35, I('+12 V rail', 'rail +12 V')] });
  // motor stage
  const mx = 520, hx = 800;
  D.wire([[mx, 47], [mx, 90]], { cls: 'v12' });
  D.motor([mx, 90], [mx, 190], { label: 'M', value: I('12 V DC motor', 'moteur CC 12 V'), info: I('The pump stand-in, between +12 V and the drain of Q1.', 'Le remplaçant de la pompe, entre +12 V et le drain de Q1.') });
  D.wire([[mx, 90], [mx + 120, 90]], { cls: 'v12' });
  D.diode([mx + 120, 190], [mx + 120, 90], { schottky: true, label: 'D1', value: '1N5819', info: I('Flyback diode across the motor, stripe (cathode) to +12 V.', 'Diode de roue libre aux bornes du moteur, bague (cathode) vers +12 V.') });
  D.wire([[mx, 190], [mx + 120, 190]], { cls: 'sig' }); D.dot(mx, 190);
  const q1 = D.nmos(mx - 40, 250, { label: 'Q1', value: 'IRLZ44N' });
  D.wire([[mx, 190], [q1.d[0], q1.d[1]]], { cls: 'sig' });
  D.ground(q1.s[0], q1.s[1]);
  // heater stage
  D.wire([[hx, 47], [hx, 90]], { cls: 'v12' }); D.wire([[hx, 90], [hx + 100, 90]], { cls: 'v12' });
  D.resistor([hx, 90], [hx, 190], { label: 'R1', value: '47 Ω 5 W', info: I('Cement resistor. Two in parallel: 23.5 Ω, 0.51 A, about 6.1 W in all, 3.1 W each (under their 5 W rating).', 'Résistance céramique. Deux en parallèle : 23,5 Ω, 0,51 A, environ 6,1 W en tout, 3,1 W chacune (sous leurs 5 W).') });
  D.resistor([hx + 100, 90], [hx + 100, 190], { label: 'R2', value: '47 Ω 5 W' });
  D.wire([[hx, 190], [hx + 100, 190]], { cls: 'sig' }); D.dot(hx, 190);
  const q4 = D.nmos(hx - 40, 250, { label: 'Q4', value: 'IRLZ44N' });
  D.wire([[hx, 190], [q4.d[0], q4.d[1]]], { cls: 'sig' });
  D.ground(q4.s[0], q4.s[1]);
  // gate networks
  const gate = (q, pin, y0) => {
    D.resistor([q.g[0] - 110, q.g[1]], [q.g[0], q.g[1]], { label: '220 Ω', info: I('Gate resistor: limits the current that charges the gate at each PWM edge.', 'Résistance de grille : limite le courant qui charge la grille à chaque front du PWM.') });
    D.dot(q.g[0] - 30, q.g[1]);
    D.resistor([q.g[0] - 30, q.g[1]], [q.g[0] - 30, q.g[1] + 70], { label: '10 kΩ', info: I('Gate pull-down: keeps the MOSFET OFF while the ESP32 resets and its pins float.', 'Pull-down de grille : garde le MOSFET OFF pendant que l’ESP32 redémarre et que ses broches flottent.') });
    D.ground(q.g[0] - 30, q.g[1] + 70);
    D.wire([[q.g[0] - 110, q.g[1]], [q.g[0] - 110, y0]], { cls: 'data' });
    D.text(q.g[0] - 118, y0 + 16, pin, { size: 12, weight: 700, anchor: 'end' });
  };
  // ESP32
  const esp = D.chip({ x: 40, y: 140, w: 170, name: 'ESP32', sub: 'DevKit V1', pitch: 44,
    pins: { right: [{ n: '3V3', role: 'power' }, { n: 'GPIO4', role: 'used' }, { n: 'GPIO27', role: 'used' }, { n: 'GPIO25', alt: 'D25', role: 'used' }, { n: 'GPIO32', alt: 'D32', role: 'used' }, { n: 'GND', role: 'gnd' }] } });
  const P = esp.pins;
  gate(q1, 'GPIO 25 (PWM)', P['GPIO25'][1]);
  gate(q4, 'GPIO 32', P['GPIO32'][1]);
  D.wire([P['GPIO25'], [q1.g[0] - 110, P['GPIO25'][1]]], { cls: 'data' });
  D.wire([P['GPIO32'], [330, P['GPIO32'][1]], [330, 400], [q4.g[0] - 110, 400], [q4.g[0] - 110, P['GPIO32'][1]]], { cls: 'data' });
  // sensors
  D.resistor([260, P['3V3'][1]], [260, P['GPIO4'][1]], { label: '4.7 kΩ', info: I('1-Wire pull-up to 3.3 V (3.2.8).', 'Pull-up 1-Wire vers 3,3 V (3.2.8).') });
  D.wire([P['3V3'], [260, P['3V3'][1]]], { cls: 'v33' });
  D.wire([P['GPIO4'], [300, P['GPIO4'][1]]], { cls: 'data' }); D.dot(260, P['GPIO4'][1]);
  D.box(300, P['GPIO4'][1] - 18, 90, 36, { title: 'DS18B20', size: 12, info: I('VDD to 3.3 V, GND, DQ to GPIO 4.', 'VDD vers 3,3 V, GND, DQ vers GPIO 4.') });
  D.switch([P['GPIO27'][0], P['GPIO27'][1]], [300, P['GPIO27'][1]], { label: I('float', 'flotteur'), info: I('Float switch to GND, internal pull-up (3.2.5).', 'Flotteur vers GND, pull-up interne (3.2.5).') });
  D.wire([[300, P['GPIO27'][1]], [310, P['GPIO27'][1]]], { cls: 'gnd' }); D.ground(310, P['GPIO27'][1]);
  D.wire([P['GND'], [240, P['GND'][1]]], { cls: 'gnd' }); D.ground(240, P['GND'][1]);
  D.note(490, 520, I('All grounds meet at one star point at the adapter negative (ICD 4.1). Keep the heater resistors in the air, away from plastic.', 'Toutes les masses se rejoignent en un point étoile au négatif de l’adaptateur (ICD 4.1). Gardez les résistances de chauffage à l’air, loin du plastique.'), { anchor: 'middle' });
};
