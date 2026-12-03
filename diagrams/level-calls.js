/* level-calls: who calls the LevelSwitch class - SensorManager owns it, the safety task calls update() every 100 ms,
 * levelOK() is read lock-free, SafetyManager reacts (alarm LOW_WATER, pump/dosing/heater inhibits), the status
 * JSON shows "level". Lesson 3.2.5. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['level-calls'] = function (D) {
  D.size(980, 420);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.box(360, 150, 260, 130, { cls: 'dg-water', r: 14 });
  D.text(490, 172, 'class LevelSwitch', { anchor: 'middle', weight: 700, size: 15, cls: 'dg-mono' });
  D.box(380, 186, 70, 40, { title: 'begin()', size: 12, info: I('Pull-up on, first sample, state accepted at once (no debounce wait at boot), one LOGI line.', 'Pull-up activé, premier échantillon, état accepté tout de suite (pas d’attente d’anti-rebond au boot), une ligne LOGI.') });
  D.box(455, 186, 75, 40, { title: 'update()', size: 12, info: I('One sample and one debounce step (lesson 3.2.6). Called by one task only.', 'Un échantillon et un pas d’anti-rebond (leçon 3.2.6). Appelée par une seule tâche.') });
  D.box(535, 186, 75, 40, { title: 'levelOK()', size: 12, info: I('Returns LevelReading {stable state, true}. const: it changes nothing, any task may call it.', 'Renvoie LevelReading {état stable, true}. const : ne change rien, toute tâche peut l’appeler.') });
  D.box(380, 232, 230, 36, { title: 'std::atomic<bool> stableOk_', size: 12, info: I('Written by update(), read by levelOK() from other tasks: atomic, so never half-written, with no mutex.', 'Écrit par update(), lu par levelOK() depuis d’autres tâches : atomique, donc jamais à moitié écrit, sans mutex.') });

  D.box(20, 40, 230, 70, { title: 'SensorManager::begin()', sub: I('at boot', 'au démarrage'), info: I('Owns one LevelSwitch g_level and calls g_level.begin() once.', 'Possède un LevelSwitch g_level et appelle g_level.begin() une fois.') });
  D.box(20, 180, 230, 70, { title: I('safety task, 100 ms', 'tâche sécurité, 100 ms'), sub: 'pollFastInputs() → update()', info: I('SafetyManager::runCycle() first calls SensorManager::pollFastInputs(), which calls g_level.update().', 'SafetyManager::runCycle() appelle d’abord SensorManager::pollFastInputs(), qui appelle g_level.update().') });
  D.box(20, 320, 230, 70, { title: I('sensing task, 1 s', 'tâche mesure, 1 s'), sub: 's.levelOk = levelOK()', info: I('Copies the level into the SensorSnapshot for the phone.', 'Copie le niveau dans le SensorSnapshot pour le téléphone.') });
  D.arrow([[250, 75], [415, 75], [415, 186]], { cls: 'data' });
  D.arrow([[250, 215], [330, 215], [330, 170], [492, 170], [492, 186]], { cls: 'data', flow: true });
  D.arrow([[250, 355], [570, 355], [570, 268]], { cls: 'data', dash: true });

  D.box(720, 40, 240, 90, { title: 'SafetyManager', sub: I('lowWater = valid && !value', 'lowWater = valid && !value'),
    info: I('Reads levelNow() every 100 ms. On a change it logs one line (LOGW on low water, LOGI when the water is back).', 'Lit levelNow() toutes les 100 ms. À chaque changement il écrit une ligne (LOGW sur eau basse, LOGI au retour de l’eau).') });
  D.arrow([[610, 206], [660, 206], [660, 85], [720, 85]], { cls: 'data', flow: true });
  D.box(720, 170, 240, 110, { title: I('reactions', 'réactions'), sub: I('LOW_WATER · pump, dosing, heater OFF', 'LOW_WATER · pompe, dosage, chauffage OFF'),
    info: I('ICD 4.6: low water → pump OFF, dosing OFF, alarm LOW_WATER; the heater is inhibited too (never heat a dry element). The aerator keeps running.', 'ICD 4.6 : eau basse → pompe OFF, dosage OFF, alarme LOW_WATER ; le chauffage est aussi interdit (ne jamais chauffer un élément à sec). L’aérateur continue.') });
  D.arrow([[840, 130], [840, 170]], { cls: 'v12' });
  D.box(720, 320, 240, 70, { title: I('status JSON', 'JSON d’état'), sub: '"level":1  or  "level":0', info: I('JsonProtocol writes levelOk.value as 1 (OK) or 0 (low water).', 'JsonProtocol écrit levelOk.value en 1 (OK) ou 0 (eau basse).') });
  D.arrow([[570, 380], [700, 380], [700, 355], [720, 355]], { cls: 'data', dash: true });
};
