/* cfg-map: include/config.h of AquaNode - the namespaces inside cfg (those of 3.2.1 and those of 3.2.2), the build
 * flags that reach it from platformio.ini, and the modules that include it. Lesson 3.2.1. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-map'] = function (D) {
  D.size(980, 500);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  // platformio.ini on the left
  D.box(20, 60, 190, 74, { title: 'platformio.ini', sub: 'build_flags: -DSIM_MODE…',
    info: I('The build flags of each environment. They reach config.h as macros before any line of it is read (lesson 3.2.2).',
      'Les options de compilation de chaque environnement. Elles arrivent dans config.h comme macros avant qu’une seule de ses lignes soit lue (leçon 3.2.2).') });
  D.arrow([[210, 97], [250, 97]], { cls: 'data', dash: true });
  D.note(115, 160, I('build switches: 3.2.2', 'options de compilation : 3.2.2'), { anchor: 'middle' });

  // config.h in the middle
  D.box(250, 30, 430, 450, { cls: 'dg-water', r: 14 });
  D.text(465, 54, 'include/config.h', { anchor: 'middle', weight: 700, size: 15, cls: 'dg-mono' });
  D.box(270, 70, 390, 50, { title: '#pragma once · #include <stdint.h>', size: 13,
    info: I('The file is read only once per .cpp file, and it gets the fixed-width types uint8_t and uint32_t.',
      'Le fichier n’est lu qu’une fois par fichier .cpp, et il obtient les types de taille fixe uint8_t et uint32_t.') });
  D.text(465, 146, I('namespace cfg { … }: this lesson', 'namespace cfg { … } : cette leçon'), { anchor: 'middle', weight: 700, size: 13 });

  const mine = [
    ['FW_NAME', 'FW_VERSION', I('Directly inside cfg: the name and version printed at boot (cfg::FW_NAME).', 'Directement dans cfg : le nom et la version affichés au démarrage (cfg::FW_NAME).')],
    ['pins', I('11 GPIOs', '11 GPIO'), I('cfg::pins: every GPIO of the ICD pin map, named by its job (cfg::pins::FLOW = 34).', 'cfg::pins : chaque GPIO du plan de broches de l’ICD, nommée par son rôle (cfg::pins::FLOW = 34).')],
    ['ads', 'ADS1115', I('cfg::ads: I2C address 0x48, 400 kHz, the four channels, the conversion and bus timeouts.', 'cfg::ads : adresse I2C 0x48, 400 kHz, les quatre canaux, les délais de conversion et de bus.')],
    ['tasks', 'FreeRTOS', I('cfg::tasks: period, priority, stack and core of the four tasks, and the command queue length.', 'cfg::tasks : période, priorité, pile et cœur des quatre tâches, et la longueur de la file de commandes.')],
    ['wdt', '5000 ms', I('cfg::wdt: the 5 s task watchdog of the plan.', 'cfg::wdt : le chien de garde des tâches de 5 s du plan.')],
  ];
  mine.forEach(([t, s, info], i) => {
    const x = 270 + (i % 3) * 132, y = 160 + Math.floor(i / 3) * 66;
    D.box(x, y, 122, 56, { title: t, sub: s, size: 13, info });
  });

  D.text(465, 312, I('namespace cfg: thresholds, lesson 3.2.2', 'namespace cfg : seuils, leçon 3.2.2'), { anchor: 'middle', weight: 700, size: 13, cls: 'dg-muted' });
  const later = ['ph', 'temp', 'flow', 'water', 'level', 'pump', 'dosing', 'mode', 'fault', 'net', 'rail', 'diag'];
  later.forEach((n, i) => {
    const x = 270 + (i % 4) * 98, y = 324 + Math.floor(i / 4) * 48;
    D.box(x, y, 90, 38, { title: n, size: 12, r: 6,
      info: I('cfg::' + n + ': thresholds and timings, explained in 3.2.2 (config.h: thresholds and build flags).',
        'cfg::' + n + ' : seuils et durées, expliqués en 3.2.2 (config.h : seuils et options de compilation).') });
  });

  // modules on the right
  const mods = [
    [40, 'e1_sensors/', 'Ads1115Bus · FlowSensor · LevelSwitch…', I('The sensor modules: cfg::pins::FLOW, cfg::pins::FLOAT_SWITCH, cfg::ads::I2C_ADDRESS…', 'Les modules capteurs : cfg::pins::FLOW, cfg::pins::FLOAT_SWITCH, cfg::ads::I2C_ADDRESS…')],
    [150, 'p3_outputs/', 'PumpDriver · HeaterDriver · StatusLed…', I('The output modules: cfg::pins::PUMP_PWM, cfg::pins::HEATER, cfg::pins::STATUS_LED…', 'Les modules de sortie : cfg::pins::PUMP_PWM, cfg::pins::HEATER, cfg::pins::STATUS_LED…')],
    [260, 'e2_core/', 'TaskManager · SystemState…', I('The core modules: the task table uses cfg::tasks, the command queue cfg::tasks::COMMAND_QUEUE_LENGTH, the watchdog cfg::wdt.', 'Les modules du cœur : la table des tâches utilise cfg::tasks, la file de commandes cfg::tasks::COMMAND_QUEUE_LENGTH, le chien de garde cfg::wdt.')],
    [370, 'main.cpp', 'cfg::FW_NAME · cfg::FW_VERSION', I('The boot banner prints the firmware name and version.', 'La bannière de démarrage affiche le nom et la version du firmware.')],
  ];
  mods.forEach(([y, t, s, info]) => {
    D.box(740, y, 220, 70, { title: t, sub: s, size: 14, info });
    D.arrow([[680, y + 35], [740, y + 35]], { cls: 'data', flow: true,
      info: I('#include "config.h", then a qualified name such as cfg::pins::FLOW.', '#include "config.h", puis un nom qualifié comme cfg::pins::FLOW.') });
  });
  D.note(850, 470, I('22 files include it', '22 fichiers l’incluent'), { anchor: 'middle' });
};
