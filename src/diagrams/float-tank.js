/* float-tank: the FLS-VS-300 float switch in the tank, water high and water low - a magnet in the float, a reed contact
 * in the stem, mounted so the contact CLOSES when the water drops (ICD: LOW = low water). Lesson 3.2.5. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['float-tank'] = function (D) {
  D.size(980, 400);
  D.minWidth(700);
  const I = (en, fr) => ({ en, fr });

  function tank(x0, level, low) {
    const top = 70, bot = 330, w = 360;
    D.text(x0 + w / 2, 30, low ? I('Water too low', 'Eau trop basse') : I('Water level OK', 'Niveau d’eau correct'), { anchor: 'middle', weight: 700, size: 15 });
    D.box(x0, level, w, bot - level, { cls: 'dg-water', r: 0,
      info: low ? I('The water dropped below the float: the pump would run dry and the heater would heat air.', 'L’eau est descendue sous le flotteur : la pompe tournerait à sec et le chauffage chaufferait l’air.')
                : I('The water covers the float, which floats at the top of its travel.', 'L’eau couvre le flotteur, qui flotte en haut de sa course.') });
    D.wire([[x0, top], [x0, bot], [x0 + w, bot], [x0 + w, top]], { cls: 'gnd' });
    const sx = x0 + 230;
    D.wire([[sx - 30, top - 6], [sx + 30, top - 6]], { cls: 'gnd' });
    D.wire([[sx, top - 6], [sx, 220]], { cls: 'gnd', info: I('The stem holds a reed contact: two thin metal blades in a glass tube that touch when a magnet comes near.', 'La tige contient un contact reed : deux fines lames métalliques dans un tube de verre qui se touchent quand un aimant approche.') });
    const fy = low ? 196 : 130;
    D.box(sx - 22, fy, 44, 26, { title: 'N S', size: 11, r: 10,
      info: low ? I('The float rests at the bottom stop: its magnet is next to the reed, the contact is CLOSED, the pin reads LOW → LOW_WATER.', 'Le flotteur repose sur la butée basse : son aimant est près du reed, le contact est FERMÉ, la broche lit LOW → LOW_WATER.')
                : I('The float is lifted by the water: its magnet is away from the reed, the contact is OPEN, the pin reads HIGH → level OK.', 'Le flotteur est soulevé par l’eau : son aimant est loin du reed, le contact est OUVERT, la broche lit HIGH → niveau correct.') });
    D.wire([[sx, top - 6], [sx, top - 30], [x0 + w + 30, top - 30]], { cls: 'sig', label: [x0 + w - 60, top - 42, I('2 wires to ESP32', '2 fils vers l’ESP32')] });
    D.box(x0 + 20, 345, w - 40, 40, { title: low ? I('contact closed → GPIO27 LOW', 'contact fermé → GPIO27 LOW') : I('contact open → GPIO27 HIGH', 'contact ouvert → GPIO27 HIGH'), size: 13,
      info: I('With the internal pull-up of GPIO 27: open = HIGH, closed to GND = LOW (next drawing).', 'Avec le pull-up interne du GPIO 27 : ouvert = HIGH, fermé vers GND = LOW (dessin suivant).') });
    D.box(x0 + 30, 260, 90, 50, { title: I('pump', 'pompe'), size: 12, info: I('The circulation pump inlet sits low: it must always be under water.', 'L’entrée de la pompe de circulation est en bas : elle doit toujours être sous l’eau.') });
  }
  tank(40, 100, false);
  tank(560, 230, true);
  D.note(490, 200, '→', { anchor: 'middle', size: 30 });
};
