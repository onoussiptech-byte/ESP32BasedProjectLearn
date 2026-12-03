/* types-flow: the shared types of types.h travelling between the tasks of AquaNode - SensorSnapshot, ActuatorSnapshot,
 * StatusSnapshot, Command, Setpoints and PhCalibration. Lesson 3.2.3. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['types-flow'] = function (D) {
  D.size(980, 440);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.box(20, 40, 200, 70, { title: I('sensing task', 'tâche mesure'), sub: 'SensorManager',
    info: I('Reads pH, temperature, flow and level, then publishes one SensorSnapshot every second.', 'Lit pH, température, débit et niveau, puis publie un SensorSnapshot chaque seconde.') });
  D.box(20, 180, 200, 70, { title: I('safety task', 'tâche sécurité'), sub: 'SafetyManager · OutputManager',
    info: I('Applies the outputs every 100 ms and publishes their real state as an ActuatorSnapshot; sets alarm bits.', 'Applique les sorties toutes les 100 ms et publie leur état réel en ActuatorSnapshot ; positionne les bits d’alarme.') });
  D.box(20, 320, 200, 70, { title: I('control task', 'tâche commande'), sub: 'ControlManager',
    info: I('Reads the snapshots, takes Commands from the queue, keeps the Setpoints and the Mode.', 'Lit les instantanés, prend les Command dans la file, garde les Setpoints et le Mode.') });

  D.box(370, 120, 240, 200, { cls: 'dg-water', r: 14 });
  D.box(390, 140, 200, 70, { title: 'SystemState', sub: I('mutex · copies', 'mutex · copies'),
    info: I('The shared state (lesson 4.1). Tasks never share pointers: they give and take whole copies of these structs under one lock.', 'L’état partagé (leçon 4.1). Les tâches ne partagent jamais de pointeurs : elles donnent et prennent des copies entières de ces structures sous un seul verrou.') });
  D.box(390, 230, 200, 70, { title: I('command queue', 'file de commandes'), sub: I('8 × Command (24 B)', '8 × Command (24 o)'),
    info: I('A FreeRTOS queue copies each Command (24 bytes) from comms to control.', 'Une file FreeRTOS copie chaque Command (24 octets) de comms vers control.') });

  D.arrow([[220, 75], [300, 75], [300, 165], [390, 165]], { cls: 'data', flow: true, info: I('SensorSnapshot: ph, tempC, flowLpm (SensorReading) + levelOk (LevelReading) + timestampMs.', 'SensorSnapshot : ph, tempC, flowLpm (SensorReading) + levelOk (LevelReading) + timestampMs.') });
  D.note(230, 62, 'SensorSnapshot', { size: 12 });
  D.arrow([[220, 205], [390, 185]], { cls: 'data', flow: true, info: I('ActuatorSnapshot: pumpDuty, aerator, dosing, heater; plus the alarm bits (uint8_t).', 'ActuatorSnapshot : pumpDuty, aerator, dosing, heater ; plus les bits d’alarme (uint8_t).') });
  D.note(232, 186, I('ActuatorSnapshot + alarms', 'ActuatorSnapshot + alarmes'), { size: 12 });
  D.arrow([[390, 265], [300, 265], [300, 345], [220, 345]], { cls: 'data', flow: true });
  D.note(232, 332, 'Command', { size: 12 });

  D.box(760, 40, 200, 70, { title: I('comms task', 'tâche comms'), sub: 'JsonProtocol',
    info: I('Takes one StatusSnapshot, turns it into the JSON status line of ICD 4.4, and turns JSON commands into Command structs.', 'Prend un StatusSnapshot, le transforme en ligne JSON d’état de l’ICD 4.4, et transforme les commandes JSON en structures Command.') });
  D.arrow([[590, 160], [680, 160], [680, 75], [760, 75]], { cls: 'data', flow: true, info: I('StatusSnapshot: uptimeS + SensorSnapshot + ActuatorSnapshot + Mode + alarms, taken under one lock so they match.', 'StatusSnapshot : uptimeS + SensorSnapshot + ActuatorSnapshot + Mode + alarms, pris sous un seul verrou pour qu’ils concordent.') });
  D.note(690, 120, 'StatusSnapshot', { size: 12 });
  D.arrow([[780, 110], [780, 265], [590, 265]], { cls: 'data', flow: true });
  D.note(788, 190, 'Command', { size: 12 });
  D.wire([[890, 110], [890, 200]], { cls: 'v5', dash: true, info: I('Wi-Fi (HTTP) or Bluetooth: JSON lines both ways.', 'Wi-Fi (HTTP) ou Bluetooth : des lignes JSON dans les deux sens.') });
  D.box(760, 340, 200, 70, { title: I('flash (NVS)', 'flash (NVS)'), sub: 'Setpoints · PhCalibration',
    info: I('StorageManager keeps the setpoints and the pH calibration across resets (lesson 4.1).', 'StorageManager garde les consignes et l’étalonnage du pH à travers les resets (leçon 4.1).') });
  D.arrow([[220, 375], [760, 375]], { cls: 'v12', dash: true });
  D.note(490, 362, I('save / load', 'enregistrer / charger'), { anchor: 'middle', size: 12 });
  D.box(820, 200, 140, 50, { title: I('phone', 'téléphone'), size: 13, info: I('Sees the JSON, never the structs.', 'Voit le JSON, jamais les structures.') });
};
