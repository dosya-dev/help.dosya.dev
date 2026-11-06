---
{
  "articleId": "hc-desktop-first-sync",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le plan de première synchronisation",
  "summary": "Choisissez les dossiers, le sens, les règles de conflit et d’exclusion avant la première synchronisation sur ordinateur, puis vérifiez la comparaison immédiate sans écrasement silencieux.",
  "category": "desktop",
  "articleSlug": "desktop-first-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Assistant et première comparaison examinés dans `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/sync/index.ts`, `first-sync.test.ts`, `planner.ts` et `deletion-guard.ts` le 2026-10-14. Aucun essai en production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "première synchronisation sur ordinateur",
    "synchronisation avancée sur ordinateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "cad48088c3b78f5f242ab7bc2114496e6008e96e33b24e2c4f72af26b0ea4c99"
}
---
L’assistant permet de vérifier les dossiers, le sens, les conflits et les exclusions avant le premier lancement. Il ne présente **pas** d’aperçu des opérations fichier par fichier. Sélectionnez **Commencer la synchronisation** pour créer une paire de synchronisation active et lancer immédiatement la comparaison.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" alt="Processus de première synchronisation : choix des dossiers locaux et cloud, vérification du mode et des exclusions, puis lancement de la comparaison." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Les choix de l’assistant constituent le plan de première synchronisation : l’opération démarre dès que vous sélectionnez **Commencer la synchronisation**. <a class="workflow-map-full" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Gardez une copie distincte des fichiers importants et testez d’abord de petits dossiers.
- Comparez les contenus locaux et ceux du cloud. Un même nom pour des contenus différents peut créer un conflit. Un nom et une taille identiques peuvent suffire à identifier le même élément lors de la création de l’état initial.
- Vérifiez que le membre connecté à l’espace de travail peut accéder à la destination cloud et effectuer les importations, téléchargements ou suppressions requis par le mode choisi.
- Déterminez comment traiter les suppressions. **Synchronisation complète** les applique dans les deux sens. **Importer vers le cloud** répercute les suppressions locales dans le cloud. **Télécharger depuis le cloud** répercute les suppressions du cloud en local. **Protéger et importer** conserve les copies cloud et **Enregistrer sur l’appareil** conserve les copies locales.

## Étapes

1. Ouvrez **Synchronisation → Ajouter un dossier à synchroniser**. Dans **Dossiers**, choisissez **Dossier dans le cloud** ou **Racine (tout l’espace de travail)**, puis définissez **Dossier local** avec **Parcourir**. Bureau, Documents, Images et Téléchargements peuvent être proposés comme raccourcis si le système d’exploitation les fournit.
2. Sélectionnez **Continuer**, puis l’un des cinq modes. Par défaut, **Protéger et importer** importe les modifications locales sans jamais supprimer une copie cloud parce que sa source locale a disparu.
3. Avec **Synchronisation complète**, choisissez **Conserver les deux copies** ou **Conserver la dernière modification** sous **Résolution des conflits**. Par défaut, les contenus en conflit sont conservés dans des copies distinctes. Privilégier la dernière modification peut remplacer la version de l’autre côté.
4. Passez à **Avancé** et vérifiez les motifs d’exclusion. Les systèmes de fichiers virtuels `/proc`, `/sys`, `/dev` et `/run` sont toujours ignorés, même si vous modifiez la liste visible.
5. Lisez l’estimation de taille. À **50 000 fichiers**, ou si le comptage est tronqué, l’assistant affiche **This folder contains about … files.** ou **This folder contains more than … files.** Il précise aussi que le traitement des gros dossiers peut prendre de nombreuses heures et consommer beaucoup de mémoire et de bande passante. Sélectionnez **Synchroniser quand même** pour rendre le bouton final disponible.
6. Revérifiez les deux destinations et le mode, puis sélectionnez une seule fois **Commencer la synchronisation**. En cas de réussite, **Dossier de synchronisation ajouté** s’affiche. En cas d’erreur de création, le message correspondant s’affiche, ou à défaut **Impossible d’ajouter la paire de synchronisation**.
7. Surveillez **Overview** et **Activity**. La première synchronisation complète peut passer par **Connexion au serveur…**, **Comparaison avec le serveur…**, **Analyse des fichiers locaux…** et **Vérification des modifications…** avant d’afficher la progression des transferts. Ne considérez pas la comparaison comme bloquée tant qu’**Activity** n’indique pas une absence de progression.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue de synchronisation Activity sur ordinateur affichant les messages de suivi de la comparaison initiale des dossiers." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>**Activity** consigne les phases de comparaison initiale et de transfert. Vérifiez la destination lorsque la paire de synchronisation n’effectue plus d’opération. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

À la première comparaison, sans état préalable, les fichiers présents d’un seul côté sont téléchargés ou importés si le mode le permet. Les tests vérifient qu’un contenu préexistant d’un seul côté n’est pas supprimé sans avertissement et que des contenus différents au même chemin créent un conflit, sans écrasement automatique.

## Résultat attendu

La nouvelle ligne affiche le dossier cloud, le chemin local et le **Mode** choisis. Les fichiers admissibles rejoignent les destinations permises par ce mode. Exclusions et conflits restent visibles pour vérification. L’intervalle d’interrogation initial est de 30 secondes, mais la première comparaison démarre dès la création, sans attendre cet intervalle.

Dans les modes d’importation autorisant les suppressions, une protection suspend les suppressions dans le cloud si une disparition locale suspecte touche plus de 5 fichiers et plus de la moitié d’une paire comptant plus de 10 fichiers suivis. Choisissez **Conserver les copies dans le cloud** pour ne rien changer au serveur, ou autorisez la suppression cloud affichée : les éléments vont dans la corbeille cloud. Pour une suppression locale déclenchée par le cloud, la corbeille du système est utilisée en priorité. Si elle est indisponible, la suppression peut être définitive.

## Dépannage

**Le bouton Commencer la synchronisation est désactivé.** Choisissez les deux dossiers et un mode, achevez les étapes précédentes et sélectionnez **Synchroniser quand même** si un avertissement signale un dossier volumineux.

**La ligne reste en comparaison.** Consultez le compteur dans **Activity**. L’inactivité doit dépasser 30 secondes. Le moteur la vérifie au prochain cycle de reprise, toutes les 30 secondes. L’entrée **Still working:** apparaît donc normalement 30–60 secondes après la dernière progression. Gardez l’application active et connectée. L’analyse des grandes arborescences peut prendre des heures.

**Un conflit apparaît.** Comparez les deux copies avant de le résoudre. Conserver les deux permet un examen manuel. Privilégier la dernière modification peut conduire à conserver une autre version que celle souhaitée.

**La destination est incorrecte.** Mettez immédiatement la ligne en pause. **Retirer** rompt le lien sans supprimer les fichiers locaux ou cloud existants. Recréer la paire relance une comparaison et n’annule pas les transferts déjà terminés.

## Guides associés

- [Diagnostiquer la synchronisation](/desktop/sync-issues)
- [Modes de synchronisation](/desktop/sync-modes)
