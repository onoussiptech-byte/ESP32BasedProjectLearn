/* cfg-flags: how the build switches travel - platformio.ini environments give -D flags, the #ifndef blocks of
 * config.h fill the missing ones, and #if picks one value or another. Lesson 3.2.2. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-flags'] = function (D) {
  D.size(980, 430);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.text(130, 22, 'platformio.ini', { anchor: 'middle', weight: 700, size: 14 });
  D.text(470, 22, I('config.h: the four switches', 'config.h : les quatre options'), { anchor: 'middle', weight: 700, size: 14 });
  D.text(830, 22, I('What changes', 'Ce qui change'), { anchor: 'middle', weight: 700, size: 14 });

  D.box(20, 50, 220, 80, { title: '[env:esp32dev]', sub: '-DSIM_MODE=0 -DBENCH_MODE=1',
    info: I('The real board: the access point AQUA-NODE, Bluetooth and the real sensor drivers. This is the default environment.',
      'La vraie carte : le point d’accès AQUA-NODE, le Bluetooth et les vrais pilotes de capteurs. C’est l’environnement par défaut.') });
  D.box(20, 170, 220, 80, { title: '[env:esp32dev_sim]', sub: '-DSIM_MODE=1 -DBENCH_MODE=1',
    info: I('A simulation build: station Wi-Fi, JSON status on the USB serial and the simulated sensors (plant model).',
      'Une compilation de simulation : Wi-Fi station, état JSON sur le port série USB et les capteurs simulés (modèle de bassin).') });
  D.box(20, 300, 220, 80, { title: I('Velxio sketch', 'Croquis Velxio'), sub: '#define SIM_MODE 1 (before #include)',
    info: I('Velxio has no platformio.ini: a #define written above #include "config.h" plays the same role, because config.h only fills a switch that is not defined yet.',
      'Velxio n’a pas de platformio.ini : un #define écrit au-dessus de #include "config.h" joue le même rôle, car config.h ne remplit qu’une option pas encore définie.') });

  const sw = [
    [50, 'SIM_MODE', I('default 0', 'défaut 0'), I('#ifndef SIM_MODE → #define SIM_MODE 0: without a flag the build is for real hardware.', '#ifndef SIM_MODE → #define SIM_MODE 0 : sans option, la compilation vise le vrai matériel.')],
    [130, 'SIM_SENSORS', I('follows SIM_MODE', 'suit SIM_MODE'), I('1 = the plant model gives fake pH, temperature and flow. It copies SIM_MODE unless a flag sets it.', '1 = le modèle de bassin donne de faux pH, température et débit. Il copie SIM_MODE sauf si une option le fixe.')],
    [210, 'PH_ADC_FALLBACK', I('follows SIM_MODE', 'suit SIM_MODE'), I('1 = read pH on GPIO 35 when the ADS1115 is missing. Only simulations do it: on hardware a floating pin could look like a pH.', '1 = lire le pH sur le GPIO 35 si l’ADS1115 manque. Seules les simulations le font : sur le matériel, une broche flottante pourrait ressembler à un pH.')],
    [290, 'BENCH_MODE', I('default 1', 'défaut 1'), I('1 = short pH mixing wait for a small bench container; set 0 on the water rig.', '1 = attente de mélange courte pour un petit récipient de banc ; mettre 0 sur le banc d’eau.')],
  ];
  D.box(330, 40, 280, 350, { cls: 'dg-water', r: 14 });
  sw.forEach(([y, t, s, info]) => D.box(350, y + 10, 240, 64, { title: t, sub: s, size: 14, info }));
  D.arrow([[240, 90], [350, 90]], { cls: 'data', flow: true, info: I('-D NAME=value defines the macro for every file of the build.', '-D NOM=valeur définit la macro pour chaque fichier de la compilation.') });
  D.arrow([[240, 210], [290, 210], [290, 100], [350, 100]], { cls: 'data', flow: true });
  D.arrow([[240, 340], [300, 340], [300, 110], [350, 110]], { cls: 'data', dash: true });
  D.arrow([[470, 124], [470, 140]], { cls: 'gnd' });
  D.arrow([[470, 204], [470, 220]], { cls: 'gnd' });

  const fx = [
    [50, I('Dosing boot hold', 'Attente de dosage au boot'), I('SIM 10 s · hardware = mixing wait', 'SIM 10 s · matériel = attente de mélange'), I('#if SIM_MODE inside cfg::dosing: simulations dose after 10 s; on hardware a reset loop must not become continuous dosing.', '#if SIM_MODE dans cfg::dosing : les simulations dosent après 10 s ; sur le matériel, une boucle de resets ne doit pas devenir un dosage continu.')],
    [150, I('Network', 'Réseau'), I('SIM: station + serial JSON · hardware: AP', 'SIM : station + JSON série · matériel : PA'), I('SERIAL_STATUS_STREAM = (SIM_MODE != 0), and the comms code starts the access point only on hardware.', 'SERIAL_STATUS_STREAM = (SIM_MODE != 0), et le code comms ne démarre le point d’accès que sur le matériel.')],
    [250, I('pH mixing wait', 'Attente de mélange du pH'), I('bench 90 s · rig 10 min', 'banc 90 s · bassin 10 min'), I('#if BENCH_MODE inside cfg::dosing picks MIX_WAIT_MS.', '#if BENCH_MODE dans cfg::dosing choisit MIX_WAIT_MS.')],
  ];
  fx.forEach(([y, t, s, info]) => D.box(700, y, 260, 74, { title: t, sub: s, info }));
  D.arrow([[590, 87], [700, 87]], { cls: 'sig' });
  D.arrow([[590, 167], [640, 167], [640, 187], [700, 187]], { cls: 'sig' });
  D.arrow([[590, 327], [640, 327], [640, 287], [700, 287]], { cls: 'sig' });
  D.note(830, 350, I('#if chooses while compiling:', '#if choisit à la compilation :'), { anchor: 'middle' });
  D.note(830, 368, I('the other value is not in the firmware.', 'l’autre valeur n’est pas dans le firmware.'), { anchor: 'middle' });
};
