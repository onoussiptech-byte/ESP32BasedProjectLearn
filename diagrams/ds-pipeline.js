/* ds-pipeline: blocking versus non-blocking DS18B20 reads over three sensing cycles of 1 s - the blocking call waits
 * 750 ms inside the task; the AquaNode way collects the previous conversion and starts the next one in a few ms. Lesson 3.2.9. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ds-pipeline'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 120, PX = 0.26;                 // 1 ms = 0.26 px, 3000 ms shown
  const x = (ms) => X0 + ms * PX;
  for (let s = 0; s <= 3; s++) { D.wire([[x(s * 1000), 50], [x(s * 1000), 330]], { cls: 'gnd', dash: true }); D.text(x(s * 1000), 350, s + ' s', { anchor: 'middle', size: 12 }); }
  D.text(20, 24, I('Three sensing cycles (one per second)', 'Trois cycles de mesure (un par seconde)'), { weight: 700, size: 15 });
  D.text(20, 90, I('A. blocking', 'A. bloquant'), { weight: 700, size: 13 });
  D.text(20, 108, 'requestTemperatures()', { size: 11, cls: 'dg-mono' });
  for (let s = 0; s < 3; s++) {
    D.box(x(s * 1000), 70, 750 * PX, 44, { title: I('task waits 750 ms', 'la tâche attend 750 ms'), size: 11, r: 3, cls: 'dg-water',
      info: I('The sensing task is stuck in the library for the whole conversion. pH and flow wait too, and with several probes or 2 calls the cycle no longer fits in 1 s.', 'La tâche de mesure est bloquée dans la bibliothèque pendant toute la conversion. Le pH et le débit attendent aussi, et avec plusieurs sondes ou 2 appels le cycle ne tient plus en 1 s.') });
    D.box(x(s * 1000 + 755), 70, 40, 44, { title: 'T', size: 12, r: 3, info: I('The value, read only after the wait.', 'La valeur, lue seulement après l’attente.') });
  }
  D.text(20, 190, I('B. AquaNode', 'B. AquaNode'), { weight: 700, size: 13 });
  D.text(20, 208, I('collect, then start', 'récupérer, puis lancer'), { size: 11 });
  for (let s = 0; s < 3; s++) {
    D.box(x(s * 1000), 172, 32, 44, { title: '', r: 3, info: I('readTempC(): isConversionComplete()? yes → read the finished value, then requestTemperatures() starts the next conversion and returns at once. A few milliseconds in all.', 'readTempC() : isConversionComplete() ? oui → lire la valeur finie, puis requestTemperatures() lance la conversion suivante et rend la main tout de suite. Quelques millisecondes en tout.') });
    D.box(x(s * 1000 + 40), 232, 750 * PX, 30, { title: I('DS18B20 converts on its own', 'le DS18B20 convertit seul'), size: 11, r: 3, cls: 'dg-water',
      info: I('The conversion runs inside the sensor while the task sleeps until its next cycle; the CPU does other work (comms, control).', 'La conversion se fait dans le capteur pendant que la tâche dort jusqu’au cycle suivant ; le CPU fait autre chose (comms, commande).') });
    if (s > 0) D.arrow([[x(s * 1000 - 210), 262], [x(s * 1000 + 8), 216]], { cls: 'data' });
  }
  D.note(x(0) + 40, 160, I('read T(n−1), start n', 'lire T(n−1), lancer n'), { size: 12 });
  D.note(20, 300, I('Price: each value is one cycle old (1 s). For water that changes by less than 0.1 °C a minute, that does not matter.', 'Le prix : chaque valeur a un cycle de retard (1 s). Pour une eau qui change de moins de 0,1 °C par minute, cela ne compte pas.'), { size: 13 });
  D.note(20, 380, I('time →', 'temps →'), { size: 12 });
};
