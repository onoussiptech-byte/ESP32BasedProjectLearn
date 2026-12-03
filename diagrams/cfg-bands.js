/* cfg-bands: the pH and temperature thresholds of config.h on two scales - what the bacteria tolerate (FAO 2014),
 * the alarm band, the setpoints accepted from the phone, the dosing limit and the heater hysteresis. Lesson 3.2.2. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['cfg-bands'] = function (D) {
  D.size(980, 470);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const X0 = 90, X1 = 940;

  function scale(y, lo, hi, step, unit, title) {
    const xs = (v) => X0 + (v - lo) / (hi - lo) * (X1 - X0);
    D.text(20, y - 92, title, { weight: 700, size: 15 });
    D.wire([[X0, y], [X1, y]], { cls: 'gnd' });
    for (let v = lo; v <= hi + 1e-9; v += step) {
      D.wire([[xs(v), y - 5], [xs(v), y + 5]], { cls: 'gnd' });
      D.text(xs(v), y + 18, String(Math.round(v * 10) / 10), { anchor: 'middle', size: 12 });
    }
    D.text(X1, y + 36, unit, { anchor: 'end', size: 12, cls: 'dg-muted' });
    return xs;
  }
  function band(xs, a, b, y, h, t, info) {
    D.box(xs(a), y, xs(b) - xs(a), h, { title: t, size: 12, r: 4, info });
  }

  // pH
  const p = scale(190, 4.5, 9, 0.5, 'pH', I('pH (cfg::ph)', 'pH (cfg::ph)'));
  band(p, 6.0, 8.5, 108, 22, I('bacteria 6 to 8.5 (FAO)', 'bactéries 6 à 8,5 (FAO)'),
    I('FAO 2014, table 2.1: nitrifying bacteria tolerate pH 6 to 8.5. A static_assert keeps the alarm band inside it.', 'FAO 2014, tableau 2.1 : les bactéries nitrifiantes tolèrent un pH de 6 à 8,5. Un static_assert garde la bande d’alarme dedans.'));
  band(p, 6.0, 7.5, 136, 22, I('no alarm: 6.0 to 7.5', 'pas d’alarme : 6,0 à 7,5'),
    I('ALARM_LOW 6.0 and ALARM_HIGH 7.5: outside, PH_RANGE is raised. The phone may only choose a setpoint inside this band (SETPOINT_MIN/MAX).', 'ALARM_LOW 6,0 et ALARM_HIGH 7,5 : en dehors, PH_RANGE est levée. Le téléphone ne peut choisir une consigne que dans cette bande (SETPOINT_MIN/MAX).'));
  D.wire([[p(6.8), 102], [p(6.8), 190]], { cls: 'data', info: I('SETPOINT_DEFAULT 6.8: the pH target after a fresh install.', 'SETPOINT_DEFAULT 6,8 : la cible de pH après une installation neuve.') });
  D.note(p(6.8) + 4, 96, I('setpoint 6.8', 'consigne 6,8'));
  D.box(p(5.0), 162, p(6.6) - p(5.0), 22, { title: I('dosing allowed: 5.0 to 6.6', 'dosage permis : 5,0 à 6,6'), size: 12, r: 4,
    info: I('The base is dosed only below setpoint - DOSE_DEADBAND (6.8 - 0.2 = 6.6), and never below DOSE_MIN_PH 5.0 (probe in a buffer or faulty).', 'La base n’est dosée qu’en dessous de consigne - DOSE_DEADBAND (6,8 - 0,2 = 6,6), et jamais sous DOSE_MIN_PH 5,0 (sonde dans un tampon ou en panne).') });

  // temperature
  const t = scale(430, 15, 36, 1, '°C', I('Water temperature (cfg::temp)', 'Température de l’eau (cfg::temp)'));
  band(t, 17, 34, 348, 22, I('bacteria 17 to 34 °C (FAO)', 'bactéries 17 à 34 °C (FAO)'),
    I('FAO 2014, table 2.1: the bacteria live between 17 and 34 °C. A static_assert keeps the alarm band inside.', 'FAO 2014, tableau 2.1 : les bactéries vivent entre 17 et 34 °C. Un static_assert garde la bande d’alarme dedans.'));
  band(t, 20, 32, 376, 22, I('no alarm: 20 to 32 °C', 'pas d’alarme : 20 à 32 °C'),
    I('ALARM_LOW 20 and ALARM_HIGH 32: outside, TEMP_RANGE is raised; the phone setpoint must stay inside.', 'ALARM_LOW 20 et ALARM_HIGH 32 : en dehors, TEMP_RANGE est levée ; la consigne du téléphone doit rester dedans.'));
  band(t, 26.5, 27.5, 404, 20, '±0.5',
    I('HYSTERESIS 0.5: with the setpoint 27 °C the heater turns ON below 26.5 °C and OFF above 27.5 °C, so it does not click on and off every second.', 'HYSTERESIS 0,5 : avec la consigne 27 °C, le chauffage s’allume sous 26,5 °C et s’éteint au-dessus de 27,5 °C : il ne claque pas toutes les secondes.'));
  D.note(t(27), 340, I('setpoint 27 °C', 'consigne 27 °C'), { anchor: 'middle' });
};
