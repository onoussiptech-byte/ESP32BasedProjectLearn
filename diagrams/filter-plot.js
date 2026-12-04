/* filter-plot: the twelve samples of the 3.2.7 check sketch (a spike at 6, a real step from 9) and the two outputs,
 * EMA alone and median of 5 + EMA, computed here with the same rules as SignalFilter.h (alpha 0.40). Lesson 3.2.7. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['filter-plot'] = function (D) {
  D.size(980, 420);
  D.minWidth(700);
  const I = (en, fr) => ({ en, fr });
  const S = [26.0, 26.1, 25.9, 26.0, 26.1, 31.5, 26.0, 25.9, 27.0, 27.1, 26.9, 27.0];
  const med5 = (a) => a.slice().sort((p, q) => p - q)[2];
  let e = null; const ema = S.map((x) => (e = e === null ? x : e + 0.4 * (x - e)));
  const win = [], me = []; let e2 = null, idx = 0;
  S.forEach((x, i) => { if (i === 0) for (let k = 0; k < 5; k++) win[k] = x; else win[idx] = x; idx = (idx + 1) % 5; const m = med5(win); e2 = e2 === null ? m : e2 + 0.4 * (m - e2); me.push(e2); });
  const X0 = 90, X1 = 930, Y0 = 360, Y1 = 50, lo = 25.5, hi = 32;
  const px = (i) => X0 + i * (X1 - X0) / 11, py = (v) => Y0 - (v - lo) / (hi - lo) * (Y0 - Y1);
  D.wire([[X0, Y1], [X0, Y0], [X1, Y0]], { cls: 'gnd' });
  for (let v = 26; v <= 32; v += 1) { D.wire([[X0 - 5, py(v)], [X0, py(v)]], { cls: 'gnd' }); D.text(X0 - 10, py(v), v + ' °C', { anchor: 'end', size: 12 }); }
  S.forEach((_, i) => D.text(px(i), Y0 + 18, String(i + 1), { anchor: 'middle', size: 12 }));
  D.text((X0 + X1) / 2, Y0 + 40, I('sample (one per second)', 'échantillon (un par seconde)'), { anchor: 'middle', size: 12, cls: 'dg-muted' });
  D.wire(S.map((v, i) => [px(i), py(v)]), { cls: 'sig', dash: true, info: I('Raw samples. Sample 6 (31.5 °C) is a bad read; from sample 9 the water really warms to about 27 °C.', 'Échantillons bruts. L’échantillon 6 (31,5 °C) est une mauvaise lecture ; à partir de l’échantillon 9, l’eau se réchauffe vraiment vers 27 °C.') });
  S.forEach((v, i) => D.dot(px(i), py(v), 'sig'));
  D.wire(ema.map((v, i) => [px(i), py(v)]), { cls: 'v12', info: I('EMA alone (alpha 0.40): the spike pulls it up to 28.2 °C and it needs several seconds to come back.', 'EMA seule (alpha 0,40) : le pic la tire jusqu’à 28,2 °C et il lui faut plusieurs secondes pour revenir.') });
  D.wire(me.map((v, i) => [px(i), py(v)]), { cls: 'data', info: I('Median of 5, then EMA: the spike is ignored (26.04 °C), and the real step is followed a little later (26.77 °C at sample 12).', 'Médiane de 5, puis EMA : le pic est ignoré (26,04 °C), et la vraie montée est suivie un peu plus tard (26,77 °C à l’échantillon 12).') });
  D.legend(620, 70, [['sig', I('raw samples', 'échantillons bruts')], ['v12', I('EMA alone', 'EMA seule')], ['data', I('median of 5 + EMA', 'médiane de 5 + EMA')]]);
  D.note(px(5) + 8, py(31.5), '31.5 °C: spike', { size: 12 });
};
