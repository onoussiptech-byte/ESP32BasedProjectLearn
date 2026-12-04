/* ds18b20-register: the 16-bit temperature register of the DS18B20 (two's complement, LSB = 2^-4 = 0.0625 C at 12
 * bits) with the datasheet example 0191h = +25.0625 C, and how the value becomes degrees. Lesson 3.2.8. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ds18b20-register'] = function (D) {
  D.size(980, 330);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const bits = '0000000110010001'.split('');             // 0191h, MSB first
  const w = ['S', 'S', 'S', 'S', 'S', '2⁶', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰', '2⁻¹', '2⁻²', '2⁻³', '2⁻⁴'];
  D.text(20, 26, I('Temperature register (scratchpad bytes 1 and 0): example 0191h', 'Registre de température (octets 1 et 0 du scratchpad) : exemple 0191h'), { weight: 700, size: 15 });
  bits.forEach((b, i) => {
    const x = 40 + i * 57;
    D.text(x + 26, 58, w[i], { anchor: 'middle', size: 12, cls: 'dg-muted' });
    D.box(x, 70, 52, 52, { title: b, size: 20, r: 4, cls: i < 8 ? '' : 'dg-water',
      info: i < 5 ? I('Sign bits S: 0 for positive, 1 for negative (two’s complement).', 'Bits de signe S : 0 pour positif, 1 pour négatif (complément à deux).')
        : i >= 12 ? I('Fraction bits: 1/2, 1/4, 1/8, 1/16 °C. At 12 bits all four are valid: steps of 0.0625 °C.', 'Bits de fraction : 1/2, 1/4, 1/8, 1/16 °C. En 12 bits, les quatre sont valides : pas de 0,0625 °C.')
        : I('Integer bits: 64, 32, 16, 8, 4, 2, 1 °C.', 'Bits entiers : 64, 32, 16, 8, 4, 2, 1 °C.') });
  });
  D.text(40 + 4 * 57, 140, 'MS byte = 01h', { anchor: 'middle', size: 12 }); D.text(40 + 12 * 57, 140, 'LS byte = 91h', { anchor: 'middle', size: 12 });
  D.note(40, 185, I('0191h = 401 (decimal).   401 × 0.0625 = 25.0625 °C   (16 + 8 + 1 + 0.0625)', '0191h = 401 (décimal).   401 × 0,0625 = 25,0625 °C   (16 + 8 + 1 + 0,0625)'), { size: 15, cls: 'dg-mono' });
  const rows = [['+85 °C', '0550h', I('power-on value: the register before the first conversion. AquaNode rejects it (VALID_MAX 60).', 'valeur de mise sous tension : le registre avant la première conversion. AquaNode la rejette (VALID_MAX 60).')],
    ['-0.5 °C', 'FFF8h', I('negative: two’s complement, all sign bits are 1.', 'négatif : complément à deux, tous les bits de signe à 1.')],
    ['-127 °C', I('library value', 'valeur de la bibliothèque'), I('DEVICE_DISCONNECTED_C: no answer or bad CRC, not a register value.', 'DEVICE_DISCONNECTED_C : pas de réponse ou mauvais CRC, pas une valeur du registre.')]];
  rows.forEach(([t, h, info], i) => {
    D.box(40 + i * 310, 220, 290, 70, { title: typeof h === 'string' ? t + '  =  ' + h : I(t + '  =  ' + h.en, t + '  =  ' + h.fr), size: 14, info });
  });
};
