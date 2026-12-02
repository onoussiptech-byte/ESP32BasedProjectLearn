/* log-path: the small circuit a log line travels through - a task calls LOGI, Serial.printf fills the UART0 buffer,
 * TX0 (GPIO1) goes to the USB-UART bridge of the DevKit, USB to the PC, the serial monitor at 115200 baud. Lesson 3.2.4. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['log-path'] = function (D) {
  D.size(980, 360);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.box(20, 30, 500, 270, { cls: 'dg-water', r: 14 });
  D.text(270, 52, I('ESP32 DevKit V1', 'ESP32 DevKit V1'), { anchor: 'middle', weight: 700, size: 14 });
  D.box(40, 80, 170, 64, { title: I('a task', 'une tâche'), sub: 'LOGI(TAG, "…")',
    info: I('Any module calls LOGI, LOGW or LOGE. The macro becomes one Serial.printf() call.', 'N’importe quel module appelle LOGI, LOGW ou LOGE. La macro devient un seul appel Serial.printf().') });
  D.box(40, 200, 170, 64, { title: 'Serial.printf', sub: I('formats one line', 'met en forme une ligne'),
    info: I('Builds the whole line (time, level, tag, text, \\r\\n) and hands it to the UART driver in one write.', 'Construit toute la ligne (temps, niveau, étiquette, texte, \\r\\n) et la donne au pilote UART en une seule écriture.') });
  D.arrow([[125, 144], [125, 200]], { cls: 'data', flow: true });
  const chip = D.chip({ x: 270, y: 120, w: 150, name: 'UART0', sub: I('TX buffer', 'tampon TX'),
    pins: { right: [{ n: 'TX0', alt: 'GPIO1', role: 'used', info: I('Transmit pin of UART0: the bits of the line leave here, LOW = 0, HIGH = 1, at 115200 bits per second.', 'Broche d’émission de l’UART0 : les bits de la ligne sortent ici, LOW = 0, HIGH = 1, à 115200 bits par seconde.') },
                    { n: 'RX0', alt: 'GPIO3', role: 'used', info: I('Receive pin: used by the upload tool and by JSON commands typed in the monitor.', 'Broche de réception : utilisée par l’outil de téléversement et par les commandes JSON tapées dans le moniteur.') }] },
    info: I('The hardware serial port behind Serial. GPIO1 and GPIO3 are reserved for it on the DevKit: never use them for sensors.', 'Le port série matériel derrière Serial. GPIO1 et GPIO3 lui sont réservées sur la DevKit : ne jamais les utiliser pour des capteurs.') });
  D.arrow([[210, 232], [240, 232], [240, 170], [270, 170]], { cls: 'data', flow: true });
  const tx = chip.pins['TX0'], rx = chip.pins['RX0'];
  D.box(610, 110, 150, 90, { title: I('USB-UART bridge', 'pont USB-UART'), sub: 'CP2102 · CH340',
    info: I('The small chip next to the USB socket turns the UART bits into USB packets. Windows shows it as a COM port.', 'La petite puce à côté de la prise USB transforme les bits UART en paquets USB. Windows la montre comme un port COM.') });
  D.wire([tx, [610, tx[1]]], { cls: 'sig', flow: true });
  D.wire([rx, [610, rx[1]]], { cls: 'sig' });
  D.note(565, tx[1] - 10, 'TX → RXD', { anchor: 'middle', size: 11 });
  D.note(565, rx[1] + 14, 'RX ← TXD', { anchor: 'middle', size: 11 });
  D.box(830, 110, 130, 90, { title: I('PC', 'PC'), sub: I('serial monitor 115200', 'moniteur série 115200'),
    info: I('PlatformIO monitor (monitor_speed = 115200) or the Velxio Serial panel. The same speed must be on both sides, or the text is garbage.', 'Le moniteur PlatformIO (monitor_speed = 115200) ou le panneau Serial de Velxio. La même vitesse doit être des deux côtés, sinon le texte est illisible.') });
  D.arrow([[760, 155], [830, 155]], { cls: 'v5', info: I('The USB cable: it must carry data, not only charge.', 'Le câble USB : il doit transporter les données, pas seulement charger.') });
  D.note(795, 142, 'USB', { anchor: 'middle', size: 12 });
  D.note(490, 330, I('115200 baud: about 11 520 characters per second, so a 60-character line takes about 5 ms to leave.',
    '115200 bauds : environ 11 520 caractères par seconde, donc une ligne de 60 caractères met environ 5 ms à sortir.'), { anchor: 'middle', size: 12 });
};
