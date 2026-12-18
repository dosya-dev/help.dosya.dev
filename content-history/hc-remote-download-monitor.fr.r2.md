---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "fr",
  "revision": 2,
  "title": "Suivez la progression d’un téléchargement à distance",
  "summary": "Lisez les états, la progression en octets, les erreurs et le rythme d’actualisation. Annulez un téléchargement à distance actif ou retirez sa ligne finale sans supprimer son fichier.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts et apps/api/src/lib/remote-download/durable-object.ts. Aucune tâche de production n’a été lancée ni annulée. Révision du 18/12/2026 pour les limites de téléchargement à distance selon le forfait, dans apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "progression téléchargement à distance",
    "état téléchargement côté serveur",
    "annuler transfert distant de fichier",
    "erreurs transfert stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
Le tableau de téléchargement à distance montre les tâches côté serveur de l’espace de travail actif. Les lignes actives passent par `queued`, `downloading` et `finalizing`. Les lignes finales affichent **Terminé**, **Échec** ou **Annulé**. Le fichier n’est créé qu’après finalisation réussie.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Suivi d’un fichier distant : queued, puis downloading et finalizing, jusqu’à Done, Failed ou Cancelled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lisez ensemble l’état et le nombre d’octets transférés. À cent pour cent, la finalisation peut encore précéder l’enregistrement du fichier. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Comprenez chaque état

- `queued` indique que la tâche existe et attend son exécution côté serveur.
- `downloading` affiche `bytes done / bytes total` et un pourcentage arrondi à l’entier inférieur. La progression peut s’arrêter pendant de nouveaux essais après une erreur temporaire de réseau ou de source.
- `finalizing` indique que tous les octets peuvent déjà être reçus, pendant les contrôles de quota et de verrous de destination, l’enregistrement et la création de la ligne du fichier. 100 % ne signifie pas **Terminé**.
- **Terminé** affiche la taille finale et conserve un identifiant de fichier. Seul cet état prouve l’enregistrement dans Fichiers de dosya.
- **Échec** conserve un libellé d’erreur et n’enregistre aucun objet incomplet comme fichier.
- **Annulé** indique l’arrêt du transfert restant, sans fichier incomplet enregistré ni exposé dans Fichiers. Le nettoyage des objets temporaires est tenté sans garantie : cet état ne prouve pas que chaque appel de nettoyage du stockage a réussi.

La page ouverte de téléchargement à distance s’actualise toutes les **3 secondes** tant qu’une ligne est active. L’indicateur latéral s’actualise séparément toutes les **5 secondes**, agrège les tâches de taille connue, affiche au plus quatre noms et ajoute `+N` pour les autres transferts actifs. Ces intervalles n’estiment ni la vitesse source ni le temps restant.

## Étapes

1. Ouvrez **Intégrations → Téléchargement à distance** dans l’espace de travail de la tâche.
2. Repérez le nom source nettoyé dans **Fichier**. Survoler le nom tronqué révèle l’URL envoyée.
3. Suivez **Statut**, **Progression** et **Début**. Comparez les octets transférés au total, sans vous fier seulement à l’anneau de progression.
4. À l’état **Terminé**, ouvrez le dossier choisi dans Fichiers et vérifiez le nom final et la taille en octets. Un conflit de nom peut avoir ajouté un suffixe comme ` (2)` avant l’extension.
5. Si la ligne passe à **Échec**, notez le motif affiché avant de réessayer avec une source ou une destination corrigée.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Tableau Remote Downloads : File pour le fichier, Status, Progress, Started et commandes d’annulation ou de retrait de chaque tâche serveur." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le tableau actualise les transferts actifs. Après l’état final, le X de la ligne sert à retirer la tâche de la liste au lieu de l’annuler. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Annulez ou retirez une ligne

Pour un téléchargement actif, le X porte le titre **Annuler le téléchargement**. Seule la personne qui l’a lancé peut l’utiliser. Un autre membre reçoit **Only the person who started this download can remove it**. La tâche peut se terminer avant l’annulation. Si l’enregistrement final l’emporte, elle reste terminée et le fichier complet est conservé.

Pour **Terminé**, **Échec** ou **Annulé**, le X indique **Retirer de la liste**. Il masque seulement la ligne. Il ne supprime ni le fichier complet, ni l’enregistrement conservé de la tâche, et ne rend pas le lancement que la tâche a pris dans le décompte de téléchargements à distance sur 24 heures. Supprimez séparément un fichier complet indésirable dans Fichiers avec les commandes habituelles.

La liste renvoie les **50** tâches non masquées les plus récentes de cet espace de travail. En retirer une est irréversible dans l’interface actuelle : aucune commande ne restaure les lignes de transfert masquées.

## Erreurs et solutions

- **Adresse non autorisée** ou **Ce n’est pas un lien direct vers un fichier** exige une autre source HTTPS publique.
- **Taille du fichier inconnue** indique que la source n’a pas fourni de taille positive utilisable.
- **Fichier trop volumineux** correspond au plafond de la méthode de transfert choisie.
- **Stockage insuffisant** peut apparaître au départ ou à la finalisation, car la capacité est revérifiée.
- **Fichier modifié sur le serveur source** indique que le validateur ou la taille ne correspond plus au test initial. Obtenez une URL stable et créez une tâche.
- **Impossible de se connecter à la source** survient après épuisement des essais réseau. **La source a renvoyé le code HTTP N** conserve le code HTTP final de la source.
- **La destination est une sauvegarde verrouillée** nécessite une autre destination non supprimée. Réessayer ne contourne pas ce verrou.

Une tâche en erreur ou annulée n’a aucun fichier partiel enregistré ou visible à reprendre. dosya tente d’abandonner le transfert multipart et de supprimer l’objet complet non référencé, mais ces appels ignorent délibérément les erreurs de nettoyage. Corrigez la cause indiquée puis créez une tâche. Une tâche terminée devient indépendante de sa source : la retirer de la liste n’affecte pas le stockage cloud.

## Résultat attendu

La tâche atteint **Terminé** et produit un fichier complet dans le dossier enregistré, ou finit par une erreur précise ou une annulation, sans fichier incomplet. Retirer une ligne n’agit que sur l’affichage de l’historique. Supprimer le fichier reste une action distincte.

## Guides associés

- [Téléchargez un fichier depuis une URL distante](/integrations/remote-download)
- [Comprenez les limites de stockage](/uploading/storage-usage)
