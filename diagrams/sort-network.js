/* sort-network: the 9 compare-and-swap steps of filt::median5 on five wires, with the example values
 * 26.0 31.5 25.9 26.1 26.0 flowing through; after the steps wire 2 holds the median. Lesson 3.2.7. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['sort-network'] = function (D) {
  D.size(980, 360);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const steps = [[0, 1], [3, 4], [2, 4], [2, 3], [0, 3], [0, 2], [1, 4], [1, 3], [1, 2]];
  const v = [26.0, 31.5, 25.9, 26.1, 26.0];
  const X0 = 150, X1 = 880, Y = (w) => 60 + w * 55, X = (k) => X0 + 40 + k * 72;
  for (let w = 0; w < 5; w++) {
    D.wire([[X0, Y(w)], [X1, Y(w)]], { cls: 'gnd' });
    D.text(X0 - 12, Y(w), 'v' + w + ' = ' + v[w].toFixed(1), { anchor: 'end', size: 13, cls: 'dg-mono' });
  }
  const cur = v.slice();
  steps.forEach(([a, b], k) => {
    const swap = cur[b] < cur[a];
    if (swap) { const t = cur[a]; cur[a] = cur[b]; cur[b] = t; }
    D.wire([[X(k), Y(a)], [X(k), Y(b)]], { cls: swap ? 'v12' : 'data',
      info: I('Step ' + (k + 1) + ': compareSwap(v' + a + ', v' + b + ')' + (swap ? ' swaps them' : ': already in order') + '. After it: ' + cur.map((x) => x.toFixed(1)).join(' '),
        'Étape ' + (k + 1) + ' : compareSwap(v' + a + ', v' + b + ')' + (swap ? ' les échange' : ' : déjà dans l’ordre') + '. Après : ' + cur.map((x) => x.toFixed(1)).join(' ')) });
    D.dot(X(k), Y(a)); D.dot(X(k), Y(b));
    D.text(X(k), 32, String(k + 1), { anchor: 'middle', size: 12, weight: 700 });
  });
  for (let w = 0; w < 5; w++) D.text(X1 + 12, Y(w), cur[w].toFixed(1), { size: 13, cls: 'dg-mono' });
  D.text(X1 + 60, Y(2), I('← median', '← médiane'), { size: 13, weight: 700 });
  D.legend(160, 330, [['v12', I('this step swapped the two values', 'cette étape a échangé les deux valeurs')], ['data', I('already in order', 'déjà dans l’ordre')]]);
};
