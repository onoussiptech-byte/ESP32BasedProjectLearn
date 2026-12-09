/* mlb-history: the commit history of the tutorial - five commits on main, the branch split-modules, the fast-forward merge
 * and the tag v1.0. The hashes are the real ones of src/subprojects/multi_led_blink/git. Lesson 1.8.10. */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-history'] = function (D) {
  D.size(980, 330);
  D.minWidth(740);
  const I = (en, fr) => ({ en, fr });
  const c = [['be086c8', I('Create the PlatformIO project', 'Créer le projet PlatformIO'), 'step0'],
             ['480595e', I('Blink LED 1 with delay()', 'LED 1 avec delay()'), 'step1'],
             ['800765f', I('… without blocking: millis()', '… sans bloquer : millis()'), 'step2'],
             ['0ab7b3a', I('Add LED 2', 'Ajouter la LED 2'), 'step3']];
  c.forEach(([h, m, s], i) => {
    const x = 20 + i * 190;
    D.box(x, 170, 160, 64, { title: h, sub: m, size: 14, cls: 'dg-mono',
      info: I('Commit ' + h + ' (' + s + '): a full snapshot of the project. Each commit points back to its parent, so the arrows go from new to old.',
        'Commit ' + h + ' (' + s + ') : un instantané complet du projet. Chaque commit pointe vers son parent : les flèches vont du récent vers l’ancien.') });
    if (i) D.arrow([[x, 202], [x - 30, 202]], { cls: 'gnd' });
  });
  D.box(780, 60, 180, 64, { title: '60b6601', sub: I('one module per LED', 'un module par LED'), size: 14, cls: 'dg-mono',
    info: I('The refactor (step4), made on the branch split-modules so that main stayed working while it was in progress.',
      'Le remaniement (step4), fait sur la branche split-modules pour que main reste fonctionnelle pendant le travail.') });
  D.arrow([[780, 92], [720, 92], [690, 170]], { cls: 'gnd' });
  D.box(810, 10, 120, 30, { title: 'split-modules', size: 12, info: I('git switch -c split-modules created this branch at 0ab7b3a. After the merge it is deleted with git branch -d: the commit stays.',
    'git switch -c split-modules a créé cette branche sur 0ab7b3a. Après la fusion on la supprime avec git branch -d : le commit reste.') });
  D.arrow([[870, 40], [870, 60]], { cls: 'sig' });
  D.box(600, 270, 110, 32, { title: I('main (before)', 'main (avant)'), size: 12, info: I('Before the merge main points at 0ab7b3a.', 'Avant la fusion, main pointe sur 0ab7b3a.') });
  D.arrow([[655, 270], [655, 234]], { cls: 'sig', dash: true });
  D.box(800, 150, 150, 32, { title: I('main · HEAD', 'main · HEAD'), size: 12, info: I('git merge split-modules on main: main is an ancestor of 60b6601, so Git only moves the label forward. This is a fast-forward: no new commit. HEAD = the commit you have checked out.',
    'git merge split-modules sur main : main est un ancêtre de 60b6601, Git avance donc seulement l’étiquette. C’est une avance rapide (fast-forward) : aucun nouveau commit. HEAD = le commit sorti.') });
  D.arrow([[875, 150], [875, 124]], { cls: 'v12' });
  D.box(620, 14, 110, 32, { title: 'tag v1.0', size: 12, info: I('git tag -a v1.0 -m "…": an annotated tag, a permanent name for this commit (the first working version). Branches move, tags do not.',
    'git tag -a v1.0 -m "…" : une étiquette annotée, un nom permanent pour ce commit (la première version qui marche). Les branches avancent, les étiquettes non.') });
  D.arrow([[730, 30], [800, 60]], { cls: 'data' });
  D.note(20, 300, I('git log --oneline --graph shows the same picture as text; GitHub Desktop shows it in the History tab.', 'git log --oneline --graph montre la même image en texte ; GitHub Desktop la montre dans l’onglet History.'), { size: 12 });
};
