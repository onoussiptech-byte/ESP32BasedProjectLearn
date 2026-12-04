/* onewire-timing: the 1-Wire signals on DQ with the DS18B20 datasheet timings - reset pulse and presence pulse,
 * write 1, write 0 and read slots (master pulls low, then the line is released or held). Lesson 3.2.8. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['onewire-timing'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const H = (y) => y, hi = 70, lo = 130;
  D.text(20, 26, I('Initialisation: reset and presence', 'Initialisation : reset et présence'), { weight: 700, size: 14 });
  // reset / presence  (x scale: 1 px = 2 us)
  D.wire([[30, hi], [80, hi], [80, lo], [320, lo], [320, hi], [360, hi], [360, lo], [440, lo], [440, hi], [560, hi]], { cls: 'data',
    info: I('Master pulls DQ low for at least 480 µs (reset), then releases it; the pull-up raises the line. The DS18B20 waits 15 to 60 µs and pulls low for 60 to 240 µs: the presence pulse, "I am here".', 'Le maître tire DQ à LOW au moins 480 µs (reset), puis la relâche ; le pull-up remonte la ligne. Le DS18B20 attend 15 à 60 µs et tire à LOW pendant 60 à 240 µs : l’impulsion de présence, « je suis là ».') });
  D.text(200, lo + 18, I('master: reset ≥ 480 µs', 'maître : reset ≥ 480 µs'), { anchor: 'middle', size: 12 });
  D.text(400, lo + 18, I('DS18B20: presence 60–240 µs', 'DS18B20 : présence 60–240 µs'), { anchor: 'middle', size: 12 });
  D.text(340, hi - 12, '15–60 µs', { anchor: 'middle', size: 11, cls: 'dg-muted' });
  D.note(600, 100, I('No presence pulse = no sensor on the bus.', 'Pas d’impulsion de présence = aucun capteur sur le bus.'));
  // slots
  D.text(20, 196, I('Time slots: one bit each, at least 60 µs, 1 µs recovery between slots', 'Créneaux : un bit chacun, au moins 60 µs, 1 µs de récupération entre créneaux'), { weight: 700, size: 14 });
  const slot = (x0, title, pts, info) => {
    D.wire(pts.map(([a, b]) => [x0 + a, b]), { cls: 'data', info });
    D.text(x0 + 100, 330, title, { anchor: 'middle', size: 13, weight: 700 });
  };
  const sh = 240, sl = 300;
  slot(20, I('write 1', 'écrire 1'), [[0, sh], [20, sh], [20, sl], [40, sl], [40, sh], [200, sh]],
    I('Master pulls low, releases within 15 µs: the line is HIGH when the DS18B20 samples it (15 to 60 µs) → 1.', 'Le maître tire à LOW, relâche en moins de 15 µs : la ligne est HIGH quand le DS18B20 l’échantillonne (15 à 60 µs) → 1.'));
  slot(260, I('write 0', 'écrire 0'), [[0, sh], [20, sh], [20, sl], [160, sl], [160, sh], [200, sh]],
    I('Master holds low for the whole slot (at least 60 µs): the DS18B20 samples LOW → 0.', 'Le maître tient LOW pendant tout le créneau (au moins 60 µs) : le DS18B20 échantillonne LOW → 0.'));
  slot(500, I('read', 'lire'), [[0, sh], [20, sh], [20, sl], [26, sl], [26, sh], [200, sh]],
    I('Master pulls low for at least 1 µs and lets go; the DS18B20 leaves the line HIGH for a 1 or pulls it LOW for a 0. The master samples within 15 µs of the start.', 'Le maître tire à LOW au moins 1 µs et relâche ; le DS18B20 laisse la ligne HIGH pour un 1 ou la tire à LOW pour un 0. Le maître échantillonne dans les 15 µs après le début.'));
  D.wire([[540, sh], [540, sl - 20]], { cls: 'v12', dash: true });
  D.text(548, sl - 30, I('sample ≤ 15 µs', 'échantillon ≤ 15 µs'), { size: 11 });
  D.note(760, 270, I('After Convert T, read slots return 0', 'Après Convert T, les créneaux de lecture'), { size: 12 });
  D.note(760, 288, I('while converting and 1 when done.', 'renvoient 0 pendant la conversion, 1 à la fin.'), { size: 12 });
  D.legend(30, 370, [['data', I('DQ line (HIGH = released, pull-up; LOW = someone pulls)', 'ligne DQ (HIGH = relâchée, pull-up ; LOW = quelqu’un tire)')]]);
};
