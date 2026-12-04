/* ds-states: the decisions inside TemperatureSensor::readTempC() - re-scan when absent, wait when the conversion is
 * not finished, reject impossible values, count failures (3 = probe lost), filter good values. Lesson 3.2.9. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ds-states'] = function (D) {
  D.size(980, 470);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const q = (x, y, t, info) => D.box(x, y, 230, 56, { title: t, size: 13, r: 20, info });
  const r = (x, y, t, s, info, cls) => D.box(x, y, 220, 56, { title: t, sub: s, size: 13, info, cls });
  D.box(20, 20, 200, 44, { title: 'readTempC()', size: 14, info: I('Called once a second by the sensing task.', 'Appelée une fois par seconde par la tâche de mesure.') });
  D.arrow([[120, 64], [120, 90]], { cls: 'gnd' });
  q(20, 90, I('probe present?', 'sonde présente ?'), I('present_ is false at boot without a probe, or after 3 failures.', 'present_ est faux au démarrage sans sonde, ou après 3 échecs.'));
  D.arrow([[250, 118], [330, 118]], { cls: 'gnd' }); D.note(262, 106, I('no', 'non'));
  q(330, 90, I('discover(): found now?', 'discover() : trouvée maintenant ?'), I('Re-scans the bus every cycle: a probe plugged in later is found within 1 s (hot-plug).', 'Re-scanne le bus à chaque cycle : une sonde branchée plus tard est trouvée en moins de 1 s (branchement à chaud).'));
  D.arrow([[560, 118], [700, 118]], { cls: 'gnd' }); D.note(572, 106, I('no', 'non'));
  r(700, 90, '{ last, false }', I('nothing on the bus', 'rien sur le bus'), I('Invalid: the caller must not use the value.', 'Invalide : l’appelant ne doit pas utiliser la valeur.'), 'dg-water');
  D.arrow([[120, 146], [120, 180]], { cls: 'gnd' }); D.note(128, 164, I('yes', 'oui'));
  D.arrow([[445, 146], [445, 166], [120, 166]], { cls: 'gnd' });
  q(20, 180, I('conversion complete?', 'conversion finie ?'), I('One read time slot: 1 = finished. At a 1 s period it nearly always is.', 'Un créneau de lecture : 1 = fini. Avec une période de 1 s, c’est presque toujours le cas.'));
  D.arrow([[250, 208], [700, 208]], { cls: 'gnd' }); D.note(262, 196, I('no (rare)', 'non (rare)'));
  r(700, 180, I('keep previous state', 'garder l’état précédent'), I('valid only if good before', 'valide seulement si bon avant'), I('{lastValue_, hasValue_ && failCount_ == 0}: no new information, so the last verdict stands.', '{lastValue_, hasValue_ && failCount_ == 0} : pas d’information nouvelle, le dernier verdict reste.'), 'dg-water');
  D.arrow([[120, 236], [120, 270]], { cls: 'gnd' });
  r(20, 270, I('read T, start next', 'lire T, lancer la suivante'), 'getTempCByIndex(0) · requestTemperatures()', I('Collect the finished value and immediately start the next conversion.', 'Récupérer la valeur finie et lancer aussitôt la conversion suivante.'));
  D.arrow([[120, 326], [120, 360]], { cls: 'gnd' });
  q(20, 360, I('−127? outside −10…60 °C?', '−127 ? hors de −10…60 °C ?'), I('-127 = no answer or bad CRC; 85 °C power-on value and other impossible readings are outside VALID_MIN/MAX.', '-127 = pas de réponse ou mauvais CRC ; la valeur de mise sous tension 85 °C et les autres lectures impossibles sont hors de VALID_MIN/MAX.'));
  D.arrow([[250, 388], [330, 388]], { cls: 'gnd' }); D.note(262, 376, I('bad', 'mauvaise'));
  r(330, 360, I('failCount_ + 1', 'failCount_ + 1'), I('3 in a row → present_ = false, "probe lost"', '3 de suite → present_ = false, « probe lost »'), I('MAX_FAILS = 3. The next cycle re-scans the bus. The reading is returned invalid.', 'MAX_FAILS = 3. Le cycle suivant re-scanne le bus. La lecture est renvoyée invalide.'));
  D.arrow([[120, 416], [120, 440], [600, 440], [600, 416]], { cls: 'gnd' }); D.note(330, 450, I('good', 'bonne'));
  r(600, 360, I('filter, then { T̃, true }', 'filtrer, puis { T̃, true }'), I('failCount_ = 0, hasValue_ = true', 'failCount_ = 0, hasValue_ = true'), I('lastValue_ = filter_.update(t): median of 5 + EMA (3.2.7).', 'lastValue_ = filter_.update(t) : médiane de 5 + EMA (3.2.7).'), 'dg-water');
};
