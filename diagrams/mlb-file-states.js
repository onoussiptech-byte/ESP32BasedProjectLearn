/* mlb-file-states: the life of a file in Git - untracked, staged, unmodified (committed), modified - and the command
 * that moves it, with what git status --short prints. Lesson 1.8.9. Source: Pro Git, "Recording Changes to the Repository". */
window.ESP32TOUR_DIAGRAMS = window.ESP32TOUR_DIAGRAMS || {};
ESP32TOUR_DIAGRAMS['mlb-file-states'] = function (D) {
  D.size(980, 300);
  D.minWidth(720);
  const I = (en, fr) => ({ en, fr });
  const st = (x, t, s, en, fr) => D.box(x, 110, 150, 80, { title: t, sub: s, size: 15, info: I(en, fr) });
  st(30, I('Untracked', 'Non suivi'), '??  src/TaskLed1.h', 'A new file Git has never recorded. git status lists it under “Untracked files”. It is in no commit until you add it.', 'Un fichier nouveau que Git n’a jamais enregistré. git status le liste sous « Untracked files ». Il n’est dans aucun commit tant que vous ne l’ajoutez pas.');
  st(285, I('Staged', 'Préparé'), 'A / M  (green)', 'In the staging area: it WILL be in the next commit, in the version it had when you ran git add. Edit it again and you must add it again.', 'Dans la zone de préparation : il SERA dans le prochain commit, dans la version qu’il avait au moment du git add. Modifiez-le encore et il faut l’ajouter de nouveau.');
  st(540, I('Unmodified', 'Non modifié'), I('(nothing shown)', '(rien d’affiché)'), 'Tracked and identical to the last commit. git status says “nothing to commit, working tree clean”.', 'Suivi et identique au dernier commit. git status dit « nothing to commit, working tree clean ».');
  st(795, I('Modified', 'Modifié'), ' M  (red)', 'Tracked, but different from the last commit and not staged yet. git diff shows the lines that changed.', 'Suivi, mais différent du dernier commit et pas encore préparé. git diff montre les lignes qui ont changé.');
  const a = (pts, cmd, x, y, en, fr, o = {}) => { D.arrow(pts, { cls: 'data', info: I(en, fr), ...o }); D.text(x, y, cmd, { anchor: 'middle', size: 13, weight: 700, cls: 'dg-mono' }); };
  a([[180, 150], [285, 150]], 'git add', 232, 140, 'git add <file> starts tracking a new file and stages it.', 'git add <fichier> commence à suivre un fichier nouveau et le prépare.');
  a([[435, 150], [540, 150]], 'git commit', 487, 140, 'The commit records the staged version; the file is now unmodified.', 'Le commit enregistre la version préparée ; le fichier est maintenant non modifié.');
  a([[690, 150], [795, 150]], I('edit', 'modifier'), 742, 140, 'You save a change in the editor: the file becomes modified.', 'Vous enregistrez une modification dans l’éditeur : le fichier devient modifié.');
  a([[870, 190], [870, 250], [360, 250], [360, 190]], 'git add', 615, 242, 'git add stages the modified file again; the next commit will record the new version.', 'git add prépare de nouveau le fichier modifié ; le prochain commit enregistrera la nouvelle version.');
  a([[360, 110], [360, 60], [870, 60], [870, 110]], 'git restore --staged', 615, 52, 'Unstage: the file goes back to “modified”, the edit is kept.', 'Retirer de la préparation : le fichier redevient « modifié », la modification est gardée.', { dash: true, cls: 'sig' });
  D.note(490, 290, I('GitHub Desktop: untracked and modified files both appear in the Changes tab; a ticked box = staged.', 'GitHub Desktop : les fichiers non suivis et modifiés apparaissent tous dans l’onglet Changes ; une case cochée = préparé.'), { anchor: 'middle', size: 12 });
};
