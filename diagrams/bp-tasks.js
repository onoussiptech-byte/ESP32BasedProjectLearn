/* bp-tasks: the basic project of 3.1.10 as FreeRTOS tasks - the timer interrupt, five tasks, one notification,
 * one queue (mailbox) and two shared atomics, between the four parts. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['bp-tasks'] = function (D) {
  D.size(980, 470);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });

  D.text(90, 22, I('Parts', 'Composants'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(490, 22, I('FreeRTOS tasks inside the ESP32 (main.cpp)', 'Tâches FreeRTOS dans l’ESP32 (main.cpp)'), { anchor: 'middle', weight: 700, size: 15 });
  D.text(890, 22, I('Parts', 'Composants'), { anchor: 'middle', weight: 700, size: 15 });
  D.box(200, 40, 580, 410, { cls: 'dg-water', r: 14 });

  // parts on the sides
  D.box(20, 60, 140, 60, { title: I('Push button', 'Bouton poussoir'), sub: 'GPIO18',
    info: I('Read by the button task every 10 ms through buttonIsPressed().', 'Lu par la tâche bouton toutes les 10 ms avec buttonIsPressed().') });
  D.box(20, 220, 140, 60, { title: I('Potentiometer', 'Potentiomètre'), sub: 'GPIO34',
    info: I('Read by the potentiometer task every 50 ms through potToStepsPerSecond().', 'Lu par la tâche potentiomètre toutes les 50 ms avec potToStepsPerSecond().') });
  D.box(820, 60, 140, 60, { title: 'LED', sub: 'GPIO4',
    info: I('Switched by the LED task only, with ledSet().', 'Commandée par la tâche LED seulement, avec ledSet().') });
  D.box(820, 220, 140, 60, { title: 'A4988', sub: 'STEP 26 · DIR 27',
    info: I('Receives one STEP pulse per step from the stepper task (motor.update()).', 'Reçoit une impulsion STEP par pas depuis la tâche moteur (motor.update()).') });
  D.box(820, 370, 140, 60, { title: I('Serial monitor', 'Moniteur série'), sub: '115200',
    info: I('Only the report task prints, so lines never mix.', 'Seule la tâche rapport affiche : les lignes ne se mélangent jamais.') });

  // tasks
  D.box(230, 60, 170, 64, { title: 'buttonTask', sub: I('priority 2 · every 10 ms', 'priorité 2 · toutes les 10 ms'),
    info: I('Periodic task: vTaskDelayUntil() wakes it every 10 ms exactly. It sends news to the LED task only when the state changes.',
      'Tâche périodique : vTaskDelayUntil() la réveille toutes les 10 ms exactement. Elle prévient la tâche LED seulement quand l’état change.') });
  D.box(580, 60, 170, 64, { title: 'ledTask', sub: I('priority 2 · on event', 'priorité 2 · sur événement'),
    info: I('Event task: xTaskNotifyWait() keeps it Blocked, using no CPU, until the button task notifies it.',
      'Tâche sur événement : xTaskNotifyWait() la garde Bloquée, sans utiliser le CPU, jusqu’à ce que la tâche bouton la prévienne.') });
  D.box(230, 220, 170, 64, { title: 'potTask', sub: I('priority 1 · every 50 ms', 'priorité 1 · toutes les 50 ms'),
    info: I('Periodic task: reads the knob and puts the newest speed in a one-place queue with xQueueOverwrite().',
      'Tâche périodique : lit le bouton tourné et met la vitesse la plus récente dans une file d’une place avec xQueueOverwrite().') });
  D.box(580, 220, 170, 64, { title: 'stepperTask', sub: I('priority 3 · every 100 µs', 'priorité 3 · toutes les 100 µs'),
    info: I('The most urgent task. Woken by the timer interrupt, it takes a new speed if there is one, then calls motor.update().',
      'La tâche la plus urgente. Réveillée par l’interruption du timer, elle prend une nouvelle vitesse s’il y en a une, puis appelle motor.update().') });
  D.box(580, 370, 170, 64, { title: 'reportTask', sub: I('priority 1 · every 1 s', 'priorité 1 · toutes les 1 s'),
    info: I('Reads the two std::atomic values and prints speed, position and free heap.', 'Lit les deux valeurs std::atomic et affiche vitesse, position et tas libre.') });
  D.box(230, 370, 170, 64, { title: I('Hardware timer', 'Timer matériel'), sub: I('interrupt every 100 µs', 'interruption toutes les 100 µs'),
    info: I('Not a task: an interrupt (ISR). onStepTimer() only gives a notification to the stepper task, then returns.',
      'Pas une tâche : une interruption (ISR). onStepTimer() donne seulement une notification à la tâche moteur, puis se termine.') });

  // links
  D.arrow([[160, 90], [230, 90]], { cls: 'sig' });
  D.arrow([[160, 250], [230, 250]], { cls: 'sig' });
  D.arrow([[750, 90], [820, 90]], { cls: 'sig' });
  D.arrow([[750, 250], [820, 250]], { cls: 'sig' });
  D.arrow([[750, 402], [820, 402]], { cls: 'data' });
  D.arrow([[400, 92], [580, 92]], { cls: 'data', flow: true,
    info: I('Task notification: xTaskNotify(..., eSetValueWithOverwrite) sends 1 (pressed) or 0 (released).', 'Notification de tâche : xTaskNotify(..., eSetValueWithOverwrite) envoie 1 (appuyé) ou 0 (relâché).') });
  D.note(490, 78, I('notify 1 / 0', 'notifie 1 / 0'), { anchor: 'middle' });
  D.box(445, 230, 90, 40, { title: 'speedQueue', size: 12,
    info: I('A FreeRTOS queue of length 1 used as a mailbox: always the newest speed, never a backlog.', 'Une file FreeRTOS de longueur 1 utilisée comme boîte aux lettres : toujours la vitesse la plus récente, jamais de retard accumulé.') });
  D.arrow([[400, 250], [445, 250]], { cls: 'data', flow: true });
  D.arrow([[535, 250], [580, 250]], { cls: 'data', flow: true });
  D.arrow([[400, 402], [490, 402], [490, 300], [620, 300], [620, 284]], { cls: 'v12', flow: true,
    info: I('vTaskNotifyGiveFromISR() then portYIELD_FROM_ISR(): the stepper task runs right after the interrupt.', 'vTaskNotifyGiveFromISR() puis portYIELD_FROM_ISR() : la tâche moteur tourne juste après l’interruption.') });
  D.note(498, 330, I('notify from ISR', 'notifie depuis l’ISR'), { size: 12 });
  D.arrow([[700, 284], [700, 370]], { cls: 'data', dash: true,
    info: I('std::atomic<int> sharedSpeed and std::atomic<long> sharedPosition: written by one task, read by another, never half-written.',
      'std::atomic<int> sharedSpeed et std::atomic<long> sharedPosition : écrites par une tâche, lues par une autre, jamais à moitié écrites.') });
  D.note(708, 328, 'std::atomic', { size: 12 });
  D.legend(240, 150, [['data', I('FreeRTOS message', 'Message FreeRTOS')], ['v12', I('interrupt → task', 'interruption → tâche')], ['sig', I('pin (module call)', 'broche (appel du module)')]]);
};
