/* mlb-git-areas: the three areas of a Git project (working tree, staging area, repository) and the commands and
 * GitHub Desktop actions that move changes between them. Lessons 1.8.9 and 1.8.10. Source: Pro Git, "The Three States". */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-git-areas'] = function (D) {
  D.size(980, 400);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const area = (x, t, s, en, fr) => { D.box(x, 120, 210, 130, { title: t, sub: s, size: 16, info: I(en, fr) }); };
  area(40, I('Working tree', 'Répertoire de travail'), I('the files you edit', 'les fichiers que vous modifiez'),
    'The project folder as you see it in VS Code or Explorer: platformio.ini, src/main.cpp… Edits land here first. Git compares it with the last commit to find what is “modified”.',
    'Le dossier du projet tel que vous le voyez dans VS Code ou l’Explorateur : platformio.ini, src/main.cpp… Les modifications arrivent d’abord ici. Git le compare au dernier commit pour trouver ce qui est « modifié ».');
  area(385, I('Staging area (index)', 'Zone de préparation (index)'), I('what the next commit will hold', 'ce que contiendra le prochain commit'),
    'A list kept in .git/index: exactly the versions of the files that the next commit will record. You choose what goes in, file by file or even line by line. GitHub Desktop shows it as the ticked check boxes of the Changes tab.',
    'Une liste gardée dans .git/index : exactement les versions des fichiers que le prochain commit enregistrera. Vous choisissez ce qui y entre, fichier par fichier ou même ligne par ligne. GitHub Desktop la montre comme les cases cochées de l’onglet Changes.');
  area(740, I('Repository (.git)', 'Dépôt (.git)'), I('the history of commits', 'l’historique des commits'),
    'The hidden .git folder: every commit ever made, each a full snapshot of the staged files with author, date and message, identified by a hash such as 480595e. Delete .git and the history is gone; the files stay.',
    'Le dossier caché .git : tous les commits jamais faits, chacun un instantané complet des fichiers préparés avec auteur, date et message, identifié par une empreinte comme 480595e. Supprimez .git et l’historique disparaît ; les fichiers restent.');
  const go = (x1, x2, y, cmd, gd, en, fr, back) => {
    D.arrow(back ? [[x2, y], [x1, y]] : [[x1, y], [x2, y]], { cls: back ? 'sig' : 'data', dash: !!back, info: I(en, fr) });
    D.text((x1 + x2) / 2, y - 10, cmd, { anchor: 'middle', size: cmd.length > 12 ? 10.5 : 12, weight: 700, cls: 'dg-mono' });
    D.note((x1 + x2) / 2, y + 18, gd, { anchor: 'middle', size: 11 });
  };
  go(250, 385, 150, 'git add', I('tick the box', 'cocher la case'), 'Copies the current version of a file into the staging area. GitHub Desktop: tick its check box (or click lines in the diff).', 'Copie la version actuelle d’un fichier dans la zone de préparation. GitHub Desktop : cocher sa case (ou cliquer des lignes du diff).');
  go(595, 740, 150, 'git commit', I('Commit to main', 'Commit to main'), 'Records everything that is staged as one new commit, with your message. GitHub Desktop: Summary box, then the blue Commit button.', 'Enregistre tout ce qui est préparé comme un nouveau commit, avec votre message. GitHub Desktop : zone Summary, puis le bouton bleu Commit.');
  go(250, 385, 225, 'git restore --staged', I('untick the box', 'décocher la case'), 'Takes a file back OUT of the staging area. Your edit is kept in the working tree: nothing is lost.', 'Retire un fichier de la zone de préparation. Votre modification reste dans le répertoire de travail : rien n’est perdu.', true);
  D.arrow([[845, 250], [845, 320], [145, 320], [145, 250]], { cls: 'gnd', dash: true,
    info: I('git restore <file> (GitHub Desktop: right-click > Discard changes) throws your edit away and puts back the committed version. Use it with care: an edit that was never committed cannot be recovered.',
      'git restore <fichier> (GitHub Desktop : clic droit > Discard changes) jette votre modification et remet la version du commit. À utiliser avec prudence : une modification jamais commitée ne se récupère pas.') });
  D.text(490, 312, 'git restore <file>', { anchor: 'middle', size: 13, weight: 700, cls: 'dg-mono' });
  D.note(490, 342, I('Discard changes: the edit is lost', 'Discard changes : la modification est perdue'), { anchor: 'middle', size: 11 });
  D.arrow([[145, 120], [145, 60], [845, 60], [845, 120]], { cls: 'v12',
    info: I('git commit -a stages every already-tracked modified file and commits it in one go: it skips the staging step, but never adds new (untracked) files.',
      'git commit -a prépare tous les fichiers déjà suivis et modifiés et les commite d’un coup : il saute l’étape de préparation, mais n’ajoute jamais de fichiers nouveaux (non suivis).') });
  D.text(490, 50, 'git commit -a', { anchor: 'middle', size: 13, weight: 700, cls: 'dg-mono' });
  D.note(490, 80, I('skips the staging area (tracked files only)', 'saute la zone de préparation (fichiers suivis seulement)'), { anchor: 'middle', size: 11 });
  D.note(490, 385, I('git status and git diff only look: they never move anything.', 'git status et git diff ne font que regarder : ils ne déplacent jamais rien.'), { anchor: 'middle', size: 12 });
};
