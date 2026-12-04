/* ds18b20-transaction: one temperature reading as the DS18B20 datasheet sequence - initialisation, ROM command,
 * function command - twice (Convert T, then Read Scratchpad), the 9 scratchpad bytes and the CRC; and which
 * DallasTemperature call sends what. Lesson 3.2.8. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['ds18b20-transaction'] = function (D) {
  D.size(980, 450);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const step = (x, y, w, t, s, info, cls) => D.box(x, y, w, 56, { title: t, sub: s, info, cls });
  D.text(20, 24, I('A. Start a conversion  ←  requestTemperatures()', 'A. Lancer une conversion  ←  requestTemperatures()'), { weight: 700, size: 14 });
  step(20, 40, 170, 'Reset', I('+ presence pulse', '+ impulsion de présence'), I('Every transaction starts with an initialisation.', 'Chaque transaction commence par une initialisation.'));
  step(230, 40, 170, 'Skip ROM', 'CCh', I('Address all devices at once (only one probe, or start them all together).', 'S’adresser à tous les capteurs à la fois (une seule sonde, ou les lancer tous ensemble).'));
  step(440, 40, 170, 'Convert T', '44h', I('The DS18B20 measures: 750 ms at 12 bits (93.75 ms at 9 bits).', 'Le DS18B20 mesure : 750 ms en 12 bits (93,75 ms en 9 bits).'));
  step(650, 40, 310, I('converting…  read slots → 0', 'conversion…  créneaux de lecture → 0'), I('isConversionComplete() reads one slot: 1 = done', 'isConversionComplete() lit un créneau : 1 = fini'),
    I('With setWaitForConversion(false) the library returns at once; AquaNode asks again one second later.', 'Avec setWaitForConversion(false), la bibliothèque rend la main tout de suite ; AquaNode redemande une seconde plus tard.'), 'dg-water');
  [190, 400, 610].forEach((x0) => D.arrow([[x0, 68], [x0 + 40, 68]], { cls: 'data' }));
  D.text(20, 140, I('B. Collect the result  ←  getTempCByIndex(0)', 'B. Récupérer le résultat  ←  getTempCByIndex(0)'), { weight: 700, size: 14 });
  step(20, 156, 170, 'Reset', I('+ presence pulse', '+ impulsion de présence'), I('A new transaction.', 'Une nouvelle transaction.'));
  step(230, 156, 170, 'Match ROM', I('55h + 8-byte ROM', '55h + ROM de 8 octets'), I('getTempCByIndex(0) first finds the address of device 0, then talks to that one probe only.', 'getTempCByIndex(0) trouve d’abord l’adresse du capteur 0, puis ne parle qu’à cette sonde.'));
  step(440, 156, 170, 'Read Scratchpad', 'BEh', I('The DS18B20 answers in read time slots, least significant bit first.', 'Le DS18B20 répond dans des créneaux de lecture, bit de poids faible d’abord.'));
  [190, 400].forEach((x0) => D.arrow([[x0, 184], [x0 + 40, 184]], { cls: 'data' }));
  D.arrow([[610, 184], [650, 184], [650, 250]], { cls: 'data' });
  const bytes = [['0', I('temp LSB', 'temp LSB')], ['1', I('temp MSB', 'temp MSB')], ['2', 'TH'], ['3', 'TL'], ['4', 'config'], ['5', '—'], ['6', '—'], ['7', '—'], ['8', 'CRC']];
  D.text(20, 276, I('the 9 scratchpad bytes', 'les 9 octets du scratchpad'), { size: 13, weight: 700 });
  bytes.forEach(([n, t], i) => D.box(200 + i * 85, 250, 80, 56, { title: n, sub: t, size: 13,
    info: i < 2 ? I('Bytes 0 and 1: the 16-bit temperature register (next drawing).', 'Octets 0 et 1 : le registre de température de 16 bits (dessin suivant).')
      : i === 4 ? I('Configuration register: R1 R0 choose 9 to 12 bits (setResolution(12)).', 'Registre de configuration : R1 R0 choisissent 9 à 12 bits (setResolution(12)).')
      : i === 8 ? I('CRC of bytes 0 to 7. The library recomputes it: a wrong CRC means a bad transfer (noise, long cable) and the reading is rejected (-127).', 'CRC des octets 0 à 7. La bibliothèque le recalcule : un mauvais CRC signifie un mauvais transfert (bruit, câble long) et la lecture est rejetée (-127).')
      : I('Alarm registers TH/TL and reserved bytes: not used by AquaNode.', 'Registres d’alarme TH/TL et octets réservés : non utilisés par AquaNode.') }));
  D.note(20, 350, I('requestTemperatures() then sends Skip ROM + Convert T again right after the read: the next conversion runs while the task sleeps.', 'requestTemperatures() renvoie ensuite Skip ROM + Convert T juste après la lecture : la conversion suivante tourne pendant que la tâche dort.'), { size: 13 });
  D.note(20, 380, I('Other ROM commands: Search ROM F0h (find every device), Read ROM 33h (single device only).', 'Autres commandes ROM : Search ROM F0h (trouver chaque capteur), Read ROM 33h (un seul capteur seulement).'), { size: 13 });
};
