/* log-line: the anatomy of one line printed by LOGI - time in ms, level letter, tag padded to 8, colon, text, CR LF -
 * and the part of the format string that makes each piece. Lesson 3.2.4. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['log-line'] = function (D) {
  D.size(980, 300);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const parts = [
    [20, 150, '[\u00a0\u00a0\u00a0\u00a01234]', '"[%8lu]"', I('millis() since boot, right-aligned in 8 characters: (unsigned long)millis() with %8lu. Lines of a day stay aligned (up to 99 999 999 ms, about 27 h).', 'millis() depuis le démarrage, aligné à droite sur 8 caractères : (unsigned long)millis() avec %8lu. Les lignes d’une journée restent alignées (jusqu’à 99 999 999 ms, environ 27 h).')],
    [180, 50, 'I', '" I "', I('The level: I = information, W = warning (unexpected, still working), E = error (failed or a safety reaction). One letter is easy to filter.', 'Le niveau : I = information, W = avertissement (inattendu, ça continue), E = erreur (échec ou réaction de sécurité). Une lettre se filtre facilement.')],
    [240, 130, 'LEVEL\u00a0\u00a0\u00a0', '"%-8s"', I('The tag of the module, left-aligned and padded to 8 characters with %-8s, so the texts start in the same column.', 'L’étiquette du module, alignée à gauche et complétée à 8 caractères avec %-8s, pour que les textes commencent dans la même colonne.')],
    [380, 40, ':', '": "', I('A fixed separator.', 'Un séparateur fixe.')],
    [430, 380, 'float switch on GPIO27: OK', 'fmt, ##__VA_ARGS__', I('Your own text and values: the fmt string is glued to the prefix by the compiler (string literal concatenation) and the values follow.', 'Votre propre texte et vos valeurs : la chaîne fmt est collée au préfixe par le compilateur (concaténation de littéraux) et les valeurs suivent.')],
    [820, 140, '\\r\\n', '"\\r\\n"', I('Carriage return + line feed: every terminal starts a new line, on Windows too.', 'Retour chariot + saut de ligne : chaque terminal commence une nouvelle ligne, sous Windows aussi.')],
  ];
  D.text(20, 26, I('One LOGI line, piece by piece', 'Une ligne LOGI, morceau par morceau'), { weight: 700, size: 15 });
  parts.forEach(([x, w, shown, fmt, info]) => {
    D.box(x, 60, w, 56, { title: shown, size: 14, info });
    D.wire([[x + w / 2, 116], [x + w / 2, 150]], { cls: 'data', dash: true });
    D.text(x + w / 2, 170, fmt, { anchor: 'middle', size: 13, cls: 'dg-mono' });
  });
  D.note(20, 220, 'LOGI("LEVEL", "float switch on GPIO%u: %s", cfg::pins::FLOAT_SWITCH, "OK")', { size: 13, cls: 'dg-mono' });
  D.note(20, 250, I('becomes  Serial.printf("[%8lu] I %-8s: " "float switch on GPIO%u: %s" "\\r\\n", (unsigned long)millis(), "LEVEL", 27, "OK")',
    'devient  Serial.printf("[%8lu] I %-8s: " "float switch on GPIO%u: %s" "\\r\\n", (unsigned long)millis(), "LEVEL", 27, "OK")'), { size: 12, cls: 'dg-mono' });
};
