/* safe-rig: a side view of a safe AquaNode rig (CLAUDE.md section 9 and P3 enclosure; FAO 2014 sections 4.1 and 8.6):
 * RCD socket, adapter off the floor, closed junction box above the highest water level with a power zone and a
 * signal zone, cable glands at the bottom and a drip loop on every cable. Lesson 3.1.6. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['safe-rig'] = function (D) {
  D.size(900, 470);
  D.minWidth(680);
  const I = (en, fr) => ({ en, fr });
  const note = (x, y, s, info, o = {}) => D.tip(D.note(x, y, s, { size: 13, ...o }), info, s);

  // ground, wall, highest water level
  D.wire([[20, 440], [880, 440]], { cls: 'gnd' });
  D.wire([[40, 30], [40, 440]], { cls: 'gnd' });
  D.wire([[20, 330], [880, 330]], { cls: 'v33', dash: true,
    info: I('The highest the water can ever reach (a full tank, a blocked drain, a splash). Everything electrical stays above it.',
      'Le plus haut que l’eau peut atteindre (bac plein, drain bouché, éclaboussure). Tout ce qui est électrique reste au-dessus.'), title: I('Highest water level', 'Niveau d’eau le plus haut') });
  D.note(50, 320, I('highest water level', 'niveau d’eau le plus haut'), { size: 13 });

  // mains side: RCD socket and adapter on a shelf
  D.box(55, 50, 140, 64, { title: I('Wall socket', 'Prise murale'), sub: I('with RCD · 230 V', 'avec DDR · 230 V'),
    info: I('Mains 230 V is the only dangerous voltage of the rig. The FAO manual says: always use a residual-current device (RCD); it cuts the power if current leaks into the water. An RCD adaptor is cheap.',
      'Le secteur 230 V est la seule tension dangereuse du montage. Le manuel de la FAO dit : toujours utiliser un dispositif différentiel (DDR) ; il coupe le courant si du courant fuit dans l’eau. Un adaptateur DDR coûte peu.') });
  D.wire([[125, 114], [125, 190]], { cls: 'gnd', label: [133, 152, '230 V AC'],
    info: I('The adapter mains cable: plugged in last, unplugged first.', 'Le câble secteur de l’adaptateur : branché en dernier, débranché en premier.') });
  D.box(55, 190, 140, 50, { title: I('Laptop adapter', 'Adaptateur PC'), sub: '19 V DC',
    info: I('Keeps the mains away from the water: only 19 V DC goes to the rig. On a shelf, never on the wet floor.',
      'Garde le secteur loin de l’eau : seulement 19 V continu va vers le montage. Sur une étagère, jamais sur le sol mouillé.') });
  D.wire([[40, 240], [215, 240]], { cls: 'gnd' });
  D.note(60, 256, I('shelf, off the floor', 'étagère, hors du sol'), { size: 12 });

  // the junction box above the water
  D.text(420, 44, I('Closed junction box, above the water', 'Boîtier de raccordement fermé, au-dessus de l’eau'), { anchor: 'middle', weight: 700, size: 15 });
  D.box(300, 60, 240, 140, { info: I('A closed plastic junction box with cable glands. Its bottom is above the highest water level, out of the sun and of splashes.',
    'Un boîtier plastique fermé avec presse-étoupes. Son fond est au-dessus du niveau d’eau le plus haut, à l’abri du soleil et des éclaboussures.') });
  D.wire([[420, 66], [420, 194]], { cls: 'gnd', dash: true });
  note(360, 110, I('Power zone', 'Zone puissance'), I('Fuse, the two LM2596 converters and the four MOSFETs: the strong currents.', 'Fusible, les deux convertisseurs LM2596 et les quatre MOSFET : les forts courants.'), { anchor: 'middle', weight: 700, cls: '' });
  D.note(360, 128, I('fuse · LM2596', 'fusible · LM2596'), { anchor: 'middle', size: 12 });
  D.note(360, 144, 'MOSFET', { anchor: 'middle', size: 12 });
  note(480, 110, I('Signal zone', 'Zone signal'), I('ESP32, ADS1115 and the sensor wiring: small signals, kept apart from the PWM wires so the pH stays steady.', 'ESP32, ADS1115 et le câblage des capteurs : petits signaux, séparés des fils MLI pour que le pH reste stable.'), { anchor: 'middle', weight: 700, cls: '' });
  D.note(480, 128, 'ESP32', { anchor: 'middle', size: 12 });
  D.note(480, 144, 'ADS1115', { anchor: 'middle', size: 12 });
  D.box(330, 160, 60, 26, { title: 'S2', size: 12, info: I('Air pump bypass toggle (ALWAYS ON / ESP32), reachable without opening the box.', 'Interrupteur de secours de la pompe à air (TOUJOURS / ESP32), accessible sans ouvrir le boîtier.') });
  [340, 430, 500].forEach((x) => D.box(x - 7, 200, 14, 10, { r: 2,
    info: I('Cable gland: the cable enters through a tight seal, from below, so water cannot run inside.', 'Presse-étoupe : le câble entre par un joint serré, par le dessous, pour que l’eau ne puisse pas entrer.') }));

  // cables with drip loops (the lowest point of each cable is below its gland)
  const loop = I('Drip loop: the cable dips below the gland before it rises into the box. Water running along the cable drips off at the lowest point instead of entering the box.',
    'Boucle d’égouttement : le câble descend sous le presse-étoupe avant de remonter dans le boîtier. L’eau qui coule le long du câble tombe au point bas au lieu d’entrer dans le boîtier.');
  D.wire([[195, 215], [280, 215], [300, 268], [325, 268], [340, 222], [340, 210]], { cls: 'v19', info: loop, title: I('19 V cable with its drip loop', 'Câble 19 V avec sa boucle') });
  D.wire([[430, 210], [418, 262], [445, 272], [640, 272], [640, 395]], { cls: 'v12', info: loop, title: I('Pump and heater cables', 'Câbles de la pompe et du chauffage') });
  D.wire([[500, 210], [490, 246], [515, 254], [760, 254], [760, 372]], { cls: 'sig', info: loop, title: I('Sensor cables (twisted pH cable)', 'Câbles des capteurs (câble pH torsadé)') });
  note(300, 290, I('drip loops', 'boucles d’égouttement'), loop, { anchor: 'middle', weight: 700, cls: '' });

  // the tank
  D.box(600, 300, 260, 140, { r: 4, info: I('The fish tank or the test bucket. In this phase: plain water, no fish.', 'Le bac à poissons ou le seau d’essai. Dans cette phase : de l’eau seule, sans poissons.') });
  D.box(605, 332, 250, 104, { r: 2, cls: 'dg-water' });
  D.box(605, 395, 70, 36, { title: I('pump', 'pompe'), size: 12, info: I('12 V pump under water: only low voltage, behind a fuse.', 'Pompe 12 V sous l’eau : seulement de la basse tension, derrière un fusible.') });
  D.box(725, 372, 70, 36, { title: I('probes', 'sondes'), size: 12, info: I('pH probe and DS18B20: keep the pH probe wet, never let it dry.', 'Sonde pH et DS18B20 : garder la sonde pH mouillée, ne jamais la laisser sécher.') });
  D.text(730, 460, I('test tank (plain water)', 'bac d’essai (eau seule)'), { anchor: 'middle', size: 13 });
};
