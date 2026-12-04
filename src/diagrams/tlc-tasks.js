/* tlc-tasks: the four FreeRTOS tasks of the subproject on the two cores, the data between them (one-place mailbox,
 * atomics), who owns which module, and the 5 s watchdog. Lesson 3.2.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['tlc-tasks'] = function (D) {
  D.size(980, 470);
  D.minWidth(760);
  const I = (en, fr) => ({ en, fr });
  D.box(20, 30, 940, 330, { cls: 'dg-water', r: 14 });
  D.text(490, 52, I('Core 1 (application core): all four tasks of the subproject', 'Cœur 1 (cœur application) : les quatre tâches du sous-projet'), { anchor: 'middle', weight: 700, size: 14 });
  D.box(50, 80, 260, 90, { title: I('sensing · prio 3 · 1 s', 'mesure · prio 3 · 1 s'), sub: 'temp.readTempC()',
    info: I('Owns the temperature module. Never waits for the DS18B20 (3.2.9).', 'Possède le module de température. N’attend jamais le DS18B20 (3.2.9).') });
  D.box(380, 80, 260, 90, { title: I('control · prio 4 · 1 s', 'commande · prio 4 · 1 s'), sub: 'logic.step(inputs)',
    info: I('Owns TempLevelLogic. Reads the mailbox without waiting, decides, writes two requests.', 'Possède TempLevelLogic. Lit la boîte aux lettres sans attendre, décide, écrit deux demandes.') });
  D.box(710, 80, 220, 90, { title: I('report · prio 1 · 1 s', 'rapport · prio 1 · 1 s'), sub: 'LOGI(…)',
    info: I('Reads only: atomics and the drivers’ isOn()/duty(). The only task that prints status lines.', 'Lit seulement : les atomiques et isOn()/duty() des pilotes. La seule tâche qui affiche des lignes d’état.') });
  D.box(380, 240, 260, 100, { title: I('safety · prio 5 · 100 ms', 'sécurité · prio 5 · 100 ms'), sub: 'level.update() · pump · heater',
    info: I('Owns LevelSwitch, PumpDriver and HeaterDriver: the only task that writes the outputs. Low water wins over every request, within 0.3 s.', 'Possède LevelSwitch, PumpDriver et HeaterDriver : la seule tâche qui écrit les sorties. L’eau basse l’emporte sur toute demande, en 0,3 s.') });
  D.box(330, 115, 40, 26, { title: 'Q', size: 12, r: 4, info: I('tempMailbox: a FreeRTOS queue of ONE SensorReading, written with xQueueOverwrite(): always the newest value.', 'tempMailbox : une file FreeRTOS d’UN SensorReading, écrite avec xQueueOverwrite() : toujours la valeur la plus récente.') });
  D.arrow([[310, 128], [330, 128]], { cls: 'data', flow: true }); D.arrow([[370, 128], [380, 128]], { cls: 'data', flow: true });
  D.arrow([[510, 170], [510, 240]], { cls: 'data', flow: true, info: I('std::atomic<uint8_t> wantedDuty and std::atomic<bool> wantedHeater: requests, never half-written.', 'std::atomic<uint8_t> wantedDuty et std::atomic<bool> wantedHeater : des demandes, jamais à moitié écrites.') });
  D.note(518, 205, I('requests (atomics)', 'demandes (atomiques)'), { size: 12 });
  D.arrow([[640, 290], [820, 290], [820, 170]], { cls: 'data', dash: true }); D.note(700, 280, I('lowWaterNow', 'lowWaterNow'), { size: 12 });
  D.arrow([[640, 125], [710, 125]], { cls: 'data', dash: true });
  D.box(60, 240, 220, 100, { title: I('the modules', 'les modules'), sub: I('one owner task each', 'une tâche propriétaire chacun'),
    info: I('LevelSwitch → safety; TemperatureSensor → sensing; TempLevelLogic → control; PumpDriver and HeaterDriver → safety. Other tasks only read their atomic state.', 'LevelSwitch → sécurité ; TemperatureSensor → mesure ; TempLevelLogic → commande ; PumpDriver et HeaterDriver → sécurité. Les autres tâches ne lisent que leur état atomique.') });
  D.box(250, 390, 480, 56, { title: I('task watchdog 5 s', 'chien de garde des tâches 5 s'), sub: I('safety, control and sensing reset it every cycle', 'sécurité, commande et mesure le relancent à chaque cycle'),
    info: I('esp_task_wdt_add() in each watched task, esp_task_wdt_reset() every cycle. A task stuck for 5 s restarts the chip, which boots with the pump and the heater OFF.', 'esp_task_wdt_add() dans chaque tâche surveillée, esp_task_wdt_reset() à chaque cycle. Une tâche bloquée 5 s redémarre la puce, qui repart avec la pompe et le chauffage à OFF.') });
  D.arrow([[510, 340], [510, 390]], { cls: 'v12', dash: true });
};
