/* types-bits: the alarm byte of types.h (namespace alarmbit) - one bit per alarm code, the example value 0x05, and the
 * three bit operations set, clear and test. Lesson 3.2.3. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['types-bits'] = function (D) {
  D.size(980, 360);
  D.minWidth(700);
  const I = (en, fr) => ({ en, fr });
  const names = [null, null, null, 'PH_RANGE', 'TEMP_RANGE', 'SENSOR_FAULT', 'NO_FLOW', 'LOW_WATER'];
  const value = [0, 0, 0, 0, 0, 1, 0, 1];                       // 0x05 = LOW_WATER + SENSOR_FAULT
  const why = {
    LOW_WATER: I('bit 0 = 1u << 0 = 0x01: the float switch reports low water.', 'bit 0 = 1u << 0 = 0x01 : le flotteur signale l’eau basse.'),
    NO_FLOW: I('bit 1 = 1u << 1 = 0x02: the pump runs but no flow is measured.', 'bit 1 = 1u << 1 = 0x02 : la pompe tourne mais aucun débit n’est mesuré.'),
    SENSOR_FAULT: I('bit 2 = 1u << 2 = 0x04: the pH or temperature sensor is invalid.', 'bit 2 = 1u << 2 = 0x04 : le capteur de pH ou de température est invalide.'),
    TEMP_RANGE: I('bit 3 = 1u << 3 = 0x08: water temperature outside 20 to 32 °C.', 'bit 3 = 1u << 3 = 0x08 : température de l’eau hors de 20 à 32 °C.'),
    PH_RANGE: I('bit 4 = 1u << 4 = 0x10: pH outside 6.0 to 7.5.', 'bit 4 = 1u << 4 = 0x10 : pH hors de 6,0 à 7,5.'),
  };
  D.text(20, 26, I('uint8_t alarms: one bit per alarm, several at once', 'uint8_t alarms : un bit par alarme, plusieurs à la fois'), { weight: 700, size: 15 });
  for (let i = 0; i < 8; i++) {
    const x = 120 + i * 95, bit = 7 - i, n = names[i];
    D.text(x + 42, 62, 'bit ' + bit, { anchor: 'middle', size: 12, cls: 'dg-muted' });
    D.box(x, 74, 84, 60, { title: String(value[i]), size: 22,
      info: n ? why[n] : I('bit ' + bit + ': free, for a future alarm code.', 'bit ' + bit + ' : libre, pour un futur code d’alarme.') });
    D.text(x + 42, 152, n || I('free', 'libre'), { anchor: 'middle', size: 11, weight: n ? 700 : 400, cls: n ? '' : 'dg-muted' });
  }
  D.note(80, 104, '0x05 =', { anchor: 'end', size: 14 });
  const ops = [
    [190, I('set', 'lever'), 'alarms |= alarmbit::NO_FLOW;', I('OR with the mask: bit 1 becomes 1, the others stay as they are.', 'OU avec le masque : le bit 1 passe à 1, les autres restent comme ils sont.')],
    [245, I('clear', 'effacer'), 'alarms &= ~alarmbit::LOW_WATER;', I('AND with the inverted mask: bit 0 becomes 0, the others stay. (In the sketch: static_cast<uint8_t>(~mask).)', 'ET avec le masque inversé : le bit 0 passe à 0, les autres restent. (Dans le croquis : static_cast<uint8_t>(~masque).)')],
    [300, I('test', 'tester'), 'if (alarms & alarmbit::SENSOR_FAULT) { … }', I('AND with the mask: not zero means the bit is set. SafetyManager stops dosing this way.', 'ET avec le masque : différent de zéro veut dire que le bit est levé. SafetyManager arrête ainsi le dosage.')],
  ];
  ops.forEach(([y, t, code, info]) => {
    D.box(120, y - 22, 110, 44, { title: t, size: 13, info });
    D.text(250, y, code, { size: 14, cls: 'dg-mono' });
  });
  D.note(940, 345, I('The status JSON shows the highest-priority active code as text: "alarm":"LOW_WATER".', 'Le JSON d’état montre en texte le code actif le plus prioritaire : "alarm":"LOW_WATER".'), { anchor: 'end' });
};
