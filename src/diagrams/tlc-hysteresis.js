/* tlc-hysteresis: the heater rule of TempLevelLogic over time - ON below 26.5 C, OFF above 27.5 C, unchanged inside the band,
 * forced OFF when the temperature is invalid or the water is low. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-hysteresis'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 90, PX = 7, Y0 = 250, lo = 25.8, hi = 28.2;
  const x = (m) => X0 + m * PX, y = (c) => Y0 - (c - lo) / (hi - lo) * 190;
  D.wire([[X0, 50], [X0, Y0], [x(122), Y0]], { cls: 'gnd' });
  [26, 26.5, 27, 27.5, 28].forEach((c) => { D.wire([[X0 - 5, y(c)], [X0, y(c)]], { cls: 'gnd' }); D.text(X0 - 10, y(c), c.toFixed(1) + ' °C', { anchor: 'end', size: 12 }); });
  D.box(X0, y(27.5), x(122) - X0, y(26.5) - y(27.5), { cls: 'dg-water', r: 0, info: I('The band 27 ± 0.5 °C: inside it the heater keeps its previous state, so it never clicks on and off around one value.', 'La bande 27 ± 0,5 °C : dedans, le chauffage garde son état précédent, si bien qu’il ne claque jamais autour d’une valeur.') });
  // temperature curve (minutes)
  const T = [[0, 26.1], [10, 26.4], [20, 26.8], [30, 27.2], [40, 27.55], [48, 27.4], [60, 27.0], [72, 26.6], [80, 26.45], [90, 26.8], [100, 27.2], [110, 27.55], [120, 27.4]];
  D.wire(T.map(([m, c]) => [x(m), y(c)]), { cls: 'data', info: I('Water temperature (example): the heater warms it slowly, the room cools it slowly.', 'Température de l’eau (exemple) : le chauffage la réchauffe lentement, la pièce la refroidit lentement.') });
  // heater state
  const H = [[0, 1], [41, 0], [81, 1], [111, 0], [122, 0]];
  const hp = []; H.forEach(([m, on], i) => { const yy = on ? 300 : 330; if (i) hp.push([x(m), hp[hp.length - 1][1]]); hp.push([x(m), yy]); });
  D.wire(hp, { cls: 'v12', info: I('Heater: ON from the start (below 26.5 °C), OFF when it passes 27.5 °C, ON again only below 26.5 °C.', 'Chauffage : ON dès le départ (sous 26,5 °C), OFF quand elle dépasse 27,5 °C, de nouveau ON seulement sous 26,5 °C.') });
  D.text(20, 300, I('heater ON', 'chauffage ON'), { size: 12 }); D.text(20, 330, 'OFF', { size: 12 });
  [0, 30, 60, 90, 120].forEach((m) => D.text(x(m), 355, m + ' min', { anchor: 'middle', size: 11 }));
  D.note(X0, 385, I('Forced OFF at any moment if the temperature is invalid (no probe, -127, 85 °C) or the water is low.', 'Forcé à OFF à tout moment si la température est invalide (pas de sonde, -127, 85 °C) ou si l’eau est basse.'), { size: 12 });
};
