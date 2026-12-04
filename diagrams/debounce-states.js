/* debounce-states: the asymmetric debounce of LevelSwitch as a two-state machine - OK to LOW WATER after 3 identical
 * samples (0.2 to 0.3 s), back to OK after 30 (2.9 to 3 s). Lesson 3.2.6. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['debounce-states'] = function (D) {
  D.size(980, 330);
  D.minWidth(700);
  const I = (en, fr) => ({ en, fr });
  D.box(80, 110, 230, 110, { title: I('level OK', 'niveau OK'), sub: 'stableOk_ = true',
    info: I('Pump, dosing and heater are allowed. Boot starts here if the contact is open, with no waiting.', 'Pompe, dosage et chauffage sont permis. Le démarrage commence ici si le contact est ouvert, sans attente.') });
  D.box(670, 110, 230, 110, { title: I('LOW WATER', 'EAU BASSE'), sub: 'stableOk_ = false',
    info: I('SafetyManager forces the pump, the dosing and the heater OFF and raises LOW_WATER.', 'SafetyManager force la pompe, le dosage et le chauffage à OFF et lève LOW_WATER.') });
  D.arrow([[310, 140], [670, 140]], { cls: 'v12', info: I('raw LOW for 3 samples in a row (DEBOUNCE_SAMPLES): 0.2 to 0.3 s. Fast, because a dry pump is the danger.', 'brut LOW pendant 3 échantillons de suite (DEBOUNCE_SAMPLES) : 0,2 à 0,3 s. Rapide, car une pompe à sec est le danger.') });
  D.text(490, 124, I('3 × LOW  (0.2 – 0.3 s)', '3 × LOW  (0,2 – 0,3 s)'), { anchor: 'middle', size: 14, weight: 700 });
  D.arrow([[670, 190], [310, 190]], { cls: 'data', info: I('raw HIGH for 30 samples in a row (RECOVER_SAMPLES): 2.9 to 3 s. Slow, so waves and a float bobbing at the limit cannot switch the pump on and off.', 'brut HIGH pendant 30 échantillons de suite (RECOVER_SAMPLES) : 2,9 à 3 s. Lent, pour que les vagues et un flotteur qui oscille à la limite ne fassent pas marcher et arrêter la pompe.') });
  D.text(490, 210, I('30 × HIGH  (2.9 – 3 s)', '30 × HIGH  (2,9 – 3 s)'), { anchor: 'middle', size: 14, weight: 700 });
  D.note(490, 270, I('Any different sample restarts the counter at 1. A state is accepted only when the counter reaches the number for its direction.', 'Tout échantillon différent remet le compteur à 1. Un état n’est accepté que si le compteur atteint le nombre de sa direction.'), { anchor: 'middle' });
  D.note(490, 296, I('Why 0.2 to 0.3 s and not exactly 0.3 s: the first LOW sample already counts as 1, and the contact can change anywhere between two samples.', 'Pourquoi 0,2 à 0,3 s et pas exactement 0,3 s : le premier échantillon LOW compte déjà 1, et le contact peut changer n’importe où entre deux échantillons.'), { anchor: 'middle' });
};
