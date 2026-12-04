/* filter-chain: where the filters of SignalFilter.h sit in AquaNode - pH (5-sample burst, median5, EMA 0.30),
 * temperature (one sample per second, sliding median of 5 in a ring buffer, EMA 0.40), flow (EMA 0.40). Lesson 3.2.7. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['filter-chain'] = function (D) {
  D.size(980, 380);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const row = (y, src, srcSub, a, aSub, b, bSub, out, infos) => {
    D.box(20, y, 190, 70, { title: src, sub: srcSub, info: infos[0] });
    D.box(270, y, 220, 70, { title: a, sub: aSub, info: infos[1] });
    if (b) D.box(550, y, 190, 70, { title: b, sub: bSub, info: infos[2] });
    D.box(800, y, 160, 70, { title: out, sub: 'SensorReading', info: infos[3] });
    D.arrow([[210, y + 35], [270, y + 35]], { cls: 'data', flow: true });
    if (b) { D.arrow([[490, y + 35], [550, y + 35]], { cls: 'data', flow: true }); D.arrow([[740, y + 35], [800, y + 35]], { cls: 'data', flow: true }); }
    else D.arrow([[490, y + 35], [800, y + 35]], { cls: 'data', flow: true });
  };
  row(30, 'pH', I('ADS1115 A0, 5 samples at once', 'ADS1115 A0, 5 échantillons d’un coup'), 'filt::median5', I('of the 5 burst samples', 'des 5 échantillons de la rafale'), 'filt::Ema', 'alpha = 0.30', 'readPH()',
    [I('BURST_SAMPLES = 5 conversions taken one after the other in the same cycle.', 'BURST_SAMPLES = 5 conversions prises l’une après l’autre dans le même cycle.'),
     I('PhSensor.cpp: the middle of the five voltages; one bad conversion cannot move it.', 'PhSensor.cpp : le milieu des cinq tensions ; une mauvaise conversion ne peut pas la déplacer.'),
     I('A slow average for the slowly changing pH.', 'Une moyenne lente pour un pH qui change lentement.'), I('value + valid (ICD 4.5).', 'valeur + validité (ICD 4.5).')]);
  row(150, I('temperature', 'température'), I('DS18B20, 1 sample per second', 'DS18B20, 1 échantillon par seconde'), 'MedianEmaFilter', I('sliding median of the last 5', 'médiane glissante des 5 derniers'), null, null, 'readTempC()',
    [I('One conversion per cycle: no burst is possible (750 ms each).', 'Une conversion par cycle : aucune rafale n’est possible (750 ms chacune).'),
     I('A ring buffer of the last 5 samples, median5, then an EMA with alpha 0.40, in one class.', 'Un tampon circulaire des 5 derniers échantillons, median5, puis une EMA d’alpha 0,40, dans une seule classe.'), null,
     I('value + valid (ICD 4.5).', 'valeur + validité (ICD 4.5).')]);
  row(270, I('flow', 'débit'), I('pulses counted over 1 s', 'impulsions comptées sur 1 s'), 'filt::Ema', 'alpha = 0.40', null, null, 'readFlowLpm()',
    [I('At low flow one pulse more or less is 0.13 L/min: the count jitters.', 'À faible débit, une impulsion de plus ou de moins fait 0,13 L/min : le compte tremble.'),
     I('No spikes to reject here, only jitter: an EMA alone is enough.', 'Pas de pics à rejeter ici, seulement des tremblements : une EMA seule suffit.'), null,
     I('value + valid (ICD 4.5).', 'valeur + validité (ICD 4.5).')]);
};
