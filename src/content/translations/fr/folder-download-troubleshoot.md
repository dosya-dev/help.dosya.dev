---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Dépannez le téléchargement d’une archive de dossier",
  "summary": "Utilisez l’onglet d’archive et le refus exact pour distinguer contenu vide ou verrouillé, volume excessif, droit, sélection trop grande et autres échecs du navigateur.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts. Contrôle ciblé des sources le 2026-10-23 : apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts et apps/api/src/lib/workspace-do/repo/gates.ts. Le ZIP respecte les autorisations personnelles des dossiers ancêtres, mais exclut toujours un fichier ayant son propre mode view_only/full_lock. Déverrouiller son aperçu ne change pas ce mode enregistré. Date de vérification complète initiale conservée, aucun téléchargement en production.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "dépanner le téléchargement d’un dossier",
    "archives téléchargées par le navigateur",
    "aide dosya",
    "transfert de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
L’action **Télécharger** sur la ligne d’un dossier ou **Télécharger en ZIP** sur une sélection envoie `dosya-download.zip` en flux direct au navigateur. Le serveur ne crée pas de tâche d’archive en arrière-plan. Le nouvel onglet, la liste de téléchargements et le refus API exact servent au diagnostic.

Un dossier fait toujours l’objet d’une seule requête d’archive, quel que soit son nombre de descendants. Le serveur applique ensuite les plafonds de 10 000 entrées et 5 Gio aux fichiers inclus. Les fichiers masqués et le contenu bloqué par un verrou de fichier ou de dossier ancêtre sont omis. Si tout est bloqué, la réponse neutre peut être **No items found**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnostic d’un dossier en quatre étapes : droit de téléchargement, contenu vide ou masqué, limite de 10 000 fichiers et plafond de 5 Gio de données source." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rattachez le refus exact au droit, à la visibilité, à la limite de 10 000 fichiers ou au total source de 5 Gio avant de choisir un plus petit dossier. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Rouvrez **Fichiers**, repérez le dossier et vérifiez que votre rôle vous donne accès à **Télécharger**. Une action absente indique un problème de droit de téléchargement, pas de taille d’archive.
2. Lancez le téléchargement une seule fois et gardez le nouvel onglet visible. Notez la réponse complète au lieu de recliquer alors qu’un flux démarre peut-être déjà.
3. Pour **This folder is empty - there's nothing to download**, ajoutez un fichier ou sélectionnez un dossier rempli. Pour **No items found**, vérifiez la visibilité et déverrouillez les dossiers ancêtres admissibles protégés par mot de passe. Le mode **Mot de passe** ou **Lecture seule** propre à un fichier l’exclut toujours du ZIP après déverrouillage de l’aperçu. Seul le retrait volontaire de ce verrou par un gestionnaire autorisé change cela.
4. Pour **Too many files to archive at once (max 10000)**, divisez l’arborescence sous le dossier problématique et téléchargez des dossiers enfants plus petits.
5. Pour **Archive too large (max 5 GiB)**, répartissez selon le total d’octets source. Supprimer les copies locales du navigateur ne réduit pas la taille côté serveur.
6. Confirmez la fin du nouveau `dosya-download.zip`, puis examinez chemins et noms : une arborescence partiellement bloquée peut légitimement omettre des fichiers non téléchargeables pour vous.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barre de sélection de Fichiers dosya : Télécharger en ZIP au-dessus des lignes choisies, dont un dossier et des fichiers individuels." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Utilisez la même barre de sélection pour un lot de diagnostic réduit si un dossier dépasse un plafond d’archive. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un dossier de test autorisé, non vide et sous les deux plafonds donne lieu à un seul téléchargement. L’archive terminée conserve les chemins internes du contenu inclus et laisse l’espace de travail intact.

**You don't have download permission** exige qu’un propriétaire ou admin de l’espace de travail modifie le rôle. **Nothing to download - the selection contains no files** signifie que les lignes actives sélectionnées n’ont produit aucune entrée d’archive. Un échec réseau du navigateur après le début du flux peut laisser un fichier local partiel sans commande dosya de relance. Jetez cette copie partielle et repartez de Fichiers après stabilisation de la connexion.

## Guides associés

- [Testez un dossier plus petit depuis Fichiers](/uploading/download-files)
- [Corrigez une importation ou un téléchargement lent](/troubleshooting/slow-transfer)
