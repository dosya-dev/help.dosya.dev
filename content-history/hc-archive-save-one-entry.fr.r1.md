---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer une seule entrée d’archive dans dosya",
  "summary": "Enregistrez une entrée admissible comme fichier dosya indépendant. Vérifiez la destination, le quota, le plafond de 4 Gio, les droits et les effets partiels.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx et apps/api/src/lib/ingest/register.ts. L’enregistrement en production n’a pas été retesté.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "enregistrer une entrée d’archive",
    "Détails de l’inspection et de l’extraction d’archives",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**Importer dans dosya** copie une entrée d’archive dans un nouveau fichier cloud indépendant. L’archive source reste intacte. Le nouvel objet consomme du quota de stockage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Processus : choisir une entrée admissible et une destination, confirmer Enregistrer ici, puis vérifier le fichier indépendant et tout suffixe de collision." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus : choisissez une entrée admissible et une destination, confirmez Enregistrer ici, puis vérifiez le fichier indépendant et tout suffixe de collision. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Vous devez pouvoir consulter l’archive source et importer dans le dossier de destination.
- L’entrée doit être un fichier, pas un répertoire. Les entrées ZIP chiffrées et les méthodes autres que Store ou Deflate sont refusées.
- Une entrée enregistrée ne peut pas dépasser 4 Gio. L’espace de travail doit aussi disposer d’un quota suffisant et accepter le nom et la taille du fichier selon sa politique.

## Étapes

1. Ouvrez l’archive dans **Fichiers** et sélectionnez la ligne admissible voulue sous **Contenu de l’archive**.
2. Vérifiez son nom nettoyé, sa position complète dans les dossiers et sa taille décompressée. Ouvrez d’abord son aperçu si un moteur de rendu est disponible.
3. Choisissez **Importer dans dosya**. Dans **Enregistrer dans le dossier**, ouvrez la destination accessible voulue.
4. Sélectionnez le dossier et appuyez sur **Enregistrer ici**. La sélection seule ne lance pas la copie.
5. Attendez la réponse de création, puis ouvrez la destination dans **Fichiers**. Comparez le nom renvoyé, la taille en octets et l’aperçu à l’entrée source. En cas de collision, le nom devient `name (2).ext`, puis `name (3).ext`. Aucune nouvelle version du fichier existant n’est créée.


### Refus et reprise

**This entry is password-protected.** correspond à un refus 409. Une compression incompatible renvoie 415, une archive malformée peut renvoyer 422 et une entrée de plus de 4 Gio renvoie 413. La destination peut aussi refuser l’opération pour les droits d’importation, un chemin verrouillé ou masqué, les règles de nom, la taille des fichiers ou un quota d’espace de travail insuffisant.

Si la requête échoue avant l’enregistrement, aucun nouveau fichier ne devrait apparaître. L’enregistrement conserve le dossier choisi, mais ajoute un suffixe numérique avant l’extension si un fichier actif porte déjà ce nom. Après 50 collisions, il utilise un fragment court d’identifiant de fichier. Si la réponse est incertaine après une coupure de connexion, actualisez la destination et cherchez le nom voulu avant de réessayer. Répéter une requête achevée peut créer un autre fichier indépendant. Supprimer ensuite une copie enregistrée est une action distincte de mise à la corbeille.

Contrairement à **Tout importer dans dosya**, l’opération sur une entrée n’a pas de plafond de 500 fichiers par dossier, car elle traite un seul index numérique. L’accès ordinaire à la copie enregistrée ne dépend plus de l’archive.

## Résultat attendu

La destination contient un fichier indépendant dont le contenu et la taille correspondent à l’entrée. Son nom peut porter un suffixe de collision. Le ZIP, ISO ou IMG original reste en place, sans être raccourci, renommé ni marqué comme extrait.

## Guides associés

- [Enregistrer des fichiers d’une archive](/files/archive-save-entry)
- [Inspecter une archive avant d’en extraire les fichiers](/files/archive-preview)
