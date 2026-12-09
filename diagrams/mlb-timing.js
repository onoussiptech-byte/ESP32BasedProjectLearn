/* mlb-timing: four seconds of MultiLED Blink - LED 1 (1.2 s on / 0.8 s off), LED 2 (0.5 s / 0.5 s), and loop() passing
 * thousands of times a second, each pass asking "is it time to flip?". Lessons 1.8.9 and 1.8.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-timing'] = function (D) {
  D.size(980, 360);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 180, PX = 190, x = (s) => X0 + s * PX;
  const wave = (y, edges, cls, en, fr) => {          // edges: times where the level flips, starting HIGH at 0
    const hi = y, lo = y + 40; let lvl = 1, pts = [[x(0), hi]];
    edges.forEach((t) => { pts.push([x(t), lvl ? hi : lo]); lvl = 1 - lvl; pts.push([x(t), lvl ? hi : lo]); });
    pts.push([x(4), lvl ? hi : lo]);
    D.wire(pts, { cls, info: I(en, fr) });
  };
  D.text(X0 - 14, 75, I('LED 1 (GPIO4)', 'LED 1 (GPIO4)'), { anchor: 'end', size: 13, weight: 700 });
  wave(60, [1.2, 2.0, 3.2], 'v12', 'HIGH_TIME_1 = 1200 ms, LOW_TIME_1 = 800 ms: one period of 2 s. Flips at 1.2 s, 2.0 s, 3.2 s, 4.0 s…',
    'HIGH_TIME_1 = 1200 ms, LOW_TIME_1 = 800 ms : une période de 2 s. Bascules à 1,2 s, 2,0 s, 3,2 s, 4,0 s…');
  D.text(X0 - 14, 155, I('LED 2 (GPIO5)', 'LED 2 (GPIO5)'), { anchor: 'end', size: 13, weight: 700 });
  wave(140, [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5], 'v33', 'HIGH_TIME_2 = LOW_TIME_2 = 500 ms: one period of 1 s, independent of LED 1.',
    'HIGH_TIME_2 = LOW_TIME_2 = 500 ms : une période de 1 s, indépendante de la LED 1.');
  D.text(X0 - 14, 235, I('loop() passes', 'passages de loop()'), { anchor: 'end', size: 13, weight: 700 });
  for (let t = 0; t <= 4.001; t += 0.05) D.wire([[x(t), 220], [x(t), 246]], { cls: 'gnd' });
  D.box(x(0), 214, x(4) - x(0), 38, { cls: 'dg-water', r: 4,
    info: I('Each pass of loop() calls loopTask1() then loopTask2(). Each only compares millis() with its saved time and returns at once: a pass takes a few microseconds, so loop() runs tens of thousands of times a second. (Ticks are drawn far fewer than the real passes.)',
      'Chaque passage de loop() appelle loopTask1() puis loopTask2(). Chacune compare seulement millis() avec son heure mémorisée et rend la main tout de suite : un passage dure quelques microsecondes, loop() tourne donc des dizaines de milliers de fois par seconde. (Les traits sont bien moins nombreux que les vrais passages.)') });
  D.arrow([[X0, 290], [x(4) + 20, 290]], { cls: 'gnd' });
  for (let t = 0; t <= 4; t += 0.5) { D.wire([[x(t), 285], [x(t), 295]], { cls: 'gnd' }); D.note(x(t), 312, I(t + ' s', String(t).replace('.', ',') + ' s'), { anchor: 'middle', size: 11 }); }
  D.arrow([[x(1.2), 30], [x(1.2), 56]], { cls: 'data', info: I('At 1.2 s, currentMillis − previousMillis1 reaches 1200: the test is true once, the LED flips, previousMillis1 takes the current time and waitTime becomes 800.',
    'À 1,2 s, currentMillis − previousMillis1 atteint 1200 : le test est vrai une fois, la LED bascule, previousMillis1 prend l’heure actuelle et waitTime devient 800.') });
  D.note(x(1.2) + 8, 30, I('time to flip', 'il est temps de basculer'));
  D.note(X0, 345, I('With delay() instead, a 1.2 s wait for LED 1 would freeze LED 2: both rhythms at once need millis().', 'Avec delay() à la place, une attente de 1,2 s pour la LED 1 gèlerait la LED 2 : deux rythmes à la fois demandent millis().'), { size: 12 });
};
