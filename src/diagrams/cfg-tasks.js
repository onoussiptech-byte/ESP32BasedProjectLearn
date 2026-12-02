/* cfg-tasks: the cfg::tasks and cfg::wdt values of config.h drawn on the two cores of the ESP32 - four periodic tasks,
 * the command queue between comms and control, and the 5 s task watchdog. Lesson 3.2.1. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-tasks'] = function (D) {
  D.size(980, 440);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.box(20, 30, 360, 300, { cls: 'dg-water', r: 14 });
  D.text(200, 56, I('Core 0: protocol core', 'Cœur 0 : cœur protocole'), { anchor: 'middle', weight: 700, size: 15 });
  D.box(420, 30, 540, 300, { cls: 'dg-water', r: 14 });
  D.text(690, 56, I('Core 1: application core', 'Cœur 1 : cœur application'), { anchor: 'middle', weight: 700, size: 15 });

  D.box(50, 80, 300, 70, { title: I('Wi-Fi and Bluetooth stacks', 'Piles Wi-Fi et Bluetooth'), sub: 'ESP-IDF',
    info: I('The radio software of ESP-IDF runs on core 0. Putting the comms task next to it keeps the network work away from the control tasks.',
      'Le logiciel radio d’ESP-IDF tourne sur le cœur 0. Mettre la tâche comms à côté le garde loin des tâches de commande.') });
  D.box(50, 200, 300, 90, { title: 'comms', sub: I('priority 2 · every 10 ms · 8192 B', 'priorité 2 · toutes les 10 ms · 8192 o'),
    info: I('COMMS_PERIOD_MS = 10 keeps HTTP and Bluetooth responsive. Lowest of ours: losing the phone is not dangerous. Biggest stack: WebServer, JSON and Bluetooth. Not watched by the watchdog: the network may wait up to 10 s.',
      'COMMS_PERIOD_MS = 10 garde HTTP et Bluetooth réactifs. La plus basse des nôtres : perdre le téléphone n’est pas dangereux. La plus grande pile : WebServer, JSON et Bluetooth. Non surveillée par le chien de garde : le réseau peut attendre jusqu’à 10 s.') });

  const t1 = [
    [80, 'safety', I('priority 5 · every 100 ms · 4096 B', 'priorité 5 · toutes les 100 ms · 4096 o'),
      I('The highest priority and the shortest period: it protects fish and hardware (float switch, inhibits).', 'La priorité la plus haute et la période la plus courte : elle protège poissons et matériel (flotteur, interdictions).')],
    [160, 'control', I('priority 4 · every 1 s · 6144 B', 'priorité 4 · toutes les 1 s · 6144 o'),
      I('The control loops (pump, heater, dosing). Its stack has room for the flash (NVS) writes.', 'Les boucles de commande (pompe, chauffage, dosage). Sa pile a la place pour les écritures en flash (NVS).')],
    [240, 'sensing', I('priority 3 · every 1 s · 6144 B', 'priorité 3 · toutes les 1 s · 6144 o'),
      I('Reads pH, temperature, flow and level (I2C, 1-Wire, filters).', 'Lit le pH, la température, le débit et le niveau (I2C, 1-Wire, filtres).')],
  ];
  t1.forEach(([y, t, s, info]) => D.box(450, y, 300, 66, { title: t, sub: s, info }));
  D.box(790, 120, 140, 160, { title: I('Idle task', 'Tâche Idle'), sub: I('priority 0 · one per core', 'priorité 0 · une par cœur'),
    info: I('Each core has an Idle task. It runs only when every task of ours is Blocked, waiting for its next period.',
      'Chaque cœur a une tâche Idle. Elle tourne seulement quand toutes nos tâches sont Bloquées, en attente de leur prochaine période.') });

  D.arrow([[350, 245], [400, 245], [400, 193], [450, 193]], { cls: 'data', flow: true,
    info: I('Commands from the phone go through a FreeRTOS queue of COMMAND_QUEUE_LENGTH = 8 places to the control task.',
      'Les commandes du téléphone passent par une file FreeRTOS de COMMAND_QUEUE_LENGTH = 8 places vers la tâche de commande.') });
  D.note(400, 270, I('queue of 8', 'file de 8'), { anchor: 'middle', size: 12 });

  D.box(240, 360, 500, 60, { title: I('Task watchdog: 5000 ms', 'Chien de garde des tâches : 5000 ms'), sub: 'cfg::wdt::TIMEOUT_MS',
    info: I('safety, control and sensing must report every cycle (esp_task_wdt_reset). If one hangs for 5 s, the ESP32 resets and restarts with the safe defaults.',
      'safety, control et sensing doivent se signaler à chaque cycle (esp_task_wdt_reset). Si l’une se bloque 5 s, l’ESP32 redémarre avec les valeurs sûres.') });
  D.arrow([[600, 306], [600, 360]], { cls: 'v12', dash: true });
  D.note(608, 340, I('proof of life', 'preuve de vie'), { size: 12 });
};
