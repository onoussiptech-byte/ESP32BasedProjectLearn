/* types-layout: the 32 bytes of SensorSnapshot in memory on the ESP32 - three SensorReading of 8 bytes (float, bool,
 * 3 padding bytes), one LevelReading of 2 bytes, 2 padding bytes and the uint32_t time stamp. Lesson 3.2.3. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['types-layout'] = function (D) {
  D.size(980, 300);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const W = 28, X = 42;                                  // one byte = 28 px
  D.text(20, 24, I('SensorSnapshot in RAM: 32 bytes (checked by the compiler)', 'SensorSnapshot en RAM : 32 octets (vérifié par le compilateur)'), { weight: 700, size: 15 });
  for (let b = 0; b <= 32; b += 4) D.text(X + b * W, 150, String(b), { anchor: 'middle', size: 11, cls: 'dg-muted' });
  const pad = I('padding: unused bytes the compiler adds so the next float or uint32_t starts on a multiple of 4.', 'remplissage : octets inutilisés que le compilateur ajoute pour que le float ou le uint32_t suivant commence sur un multiple de 4.');
  const parts = [
    [0, 4, 'value', I('ph.value: float, 4 bytes.', 'ph.value : float, 4 octets.')], [4, 1, 'v', I('ph.valid: bool, 1 byte.', 'ph.valid : bool, 1 octet.')], [5, 3, '', pad],
    [8, 4, 'value', I('tempC.value: float.', 'tempC.value : float.')], [12, 1, 'v', I('tempC.valid: bool.', 'tempC.valid : bool.')], [13, 3, '', pad],
    [16, 4, 'value', I('flowLpm.value: float.', 'flowLpm.value : float.')], [20, 1, 'v', I('flowLpm.valid: bool.', 'flowLpm.valid : bool.')], [21, 3, '', pad],
    [24, 1, 'ok', I('levelOk.value: bool.', 'levelOk.value : bool.')], [25, 1, 'v', I('levelOk.valid: bool (LevelReading = 2 bytes).', 'levelOk.valid : bool (LevelReading = 2 octets).')], [26, 2, '', pad],
    [28, 4, 'ms', I('timestampMs: uint32_t, millis() when the snapshot was taken.', 'timestampMs : uint32_t, millis() au moment de l’instantané.')],
  ];
  parts.forEach(([at, n, t, info]) => D.box(X + at * W + 1, 70, n * W - 2, 56, { title: t || '·', size: t ? 12 : 16, r: 3, cls: t ? '' : 'dg-water', info }));
  const groups = [[0, 8, 'ph'], [8, 8, 'tempC'], [16, 8, 'flowLpm'], [24, 2, 'levelOk'], [28, 4, 'timestampMs']];
  groups.forEach(([at, n, t]) => {
    D.wire([[X + at * W + 2, 60], [X + (at + n) * W - 2, 60]], { cls: 'data' });
    D.text(X + (at + n / 2) * W, 48, t, { anchor: 'middle', size: 12, weight: 700, cls: 'dg-mono' });
  });
  D.note(X, 190, I('Blue cells = padding (8 of the 32 bytes). SensorReading = 8 B, LevelReading = 2 B, StatusSnapshot = 44 B, Command = 24 B.',
    'Cases bleues = remplissage (8 des 32 octets). SensorReading = 8 o, LevelReading = 2 o, StatusSnapshot = 44 o, Command = 24 o.'), { size: 13 });
  D.note(X, 220, I('Copying 32 bytes under a mutex takes a few microseconds: cheap enough to copy whole snapshots between tasks.',
    'Copier 32 octets sous un mutex prend quelques microsecondes : assez peu pour copier des instantanés entiers entre tâches.'), { size: 13 });
};
