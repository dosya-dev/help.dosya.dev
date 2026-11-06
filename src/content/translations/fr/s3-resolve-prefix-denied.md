---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "fr",
  "revision": 1,
  "title": "Résolvez un refus d’accès à un préfixe S3",
  "summary": "Vérifiez le compartiment, le préfixe relatif à l’espace de travail ou au dossier d’ancrage de la clé API, ainsi que les droits du rôle et de lecture, avant d’élargir l’accès sans risque.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 du guide « Résolvez un refus d’accès à un préfixe S3 » sur l’implémentation publiée : `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/lib/s3/operations/put-object.ts`. La version de production reste desservie par `apps/web/src/router.tsx` et les gestionnaires API associés. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "s3 résoudre refus de préfixe",
    "fiabilité de la connexion compatible S3",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
Le périmètre S3 résulte de tous ces contrôles : protocole, portée, espace de travail et ancrage de dossier de la clé API, rôle du membre, conditions d’IP et d’horaires, limites d’usage. Une clé existante ne peut pas être modifiée pour élargir leur intersection.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes pour résoudre un refus de préfixe S3 : faire correspondre le compartiment à l’espace de travail de la clé avec son ID wks_… exact. Résoudre la clé demandée sous son ancrage de dossier en la gardant relative. Lister avec une portée de lecture ou d’accès total, le rôle du membre devant aussi autoriser la lecture. Dupliquer les paramètres seulement pour élargir l’accès, sans modifier l’ancienne clé." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce schéma décrit le processus de résolution d’un refus de préfixe S3 : « Faites correspondre le compartiment à l’espace de travail de la clé avec son ID wks_… exact », puis « Résolvez la clé demandée sous son ancrage de dossier en la gardant relative », « Listez avec une portée de lecture ou d’accès total. Le rôle du membre doit aussi autoriser la lecture » et enfin « Dupliquez les paramètres seulement pour élargir l’accès, sans modifier l’ancienne clé ». <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Dépliez la clé dans **Profil → Clés API** et consultez **Protocoles**, **Espace** et l’éventuel **Dossier**. Un ancrage de dossier constitue la racine S3 : les clés d’objets lui sont relatives.

Les refus courants incluent **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** et **API key scope 'upload' cannot list files**.

## Étapes

1. Comparez le compartiment configuré à l’ID d’espace de travail imposé par la clé. Corrigez le client s’il désigne un autre espace de travail ou un nom d’affichage.
2. Retirez le chemin parent de l’ancrage du préfixe demandé. Pour une clé ancrée à `Projects`, demandez `2026/report.pdf`, pas `Projects/2026/report.pdf`.
3. Vérifiez que le dossier d’ancrage existe encore, n’est pas dans la corbeille et se trouve toujours dans le périmètre actuel du membre.
4. Adaptez l’opération à la portée de la clé : lecture ou accès total pour lister, importation ou accès total pour de nouveaux objets.
5. Vérifiez que le rôle autorise S3, l’accès aux fichiers pour lister, l’importation pour écrire et la création de dossiers pour les segments de préfixe manquants.
6. Si un périmètre élargi est nécessaire, utilisez **Dupliquer les paramètres**, choisissez le plus petit espace de travail ou dossier requis, générez et activez les identifiants S3, puis retestez avant de révoquer l’ancienne clé.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Référence pour résoudre un refus d’accès à un préfixe S3 : présentation de l’accès dosya compatible S3." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour résoudre un refus d’accès à un préfixe S3 : présentation de l’accès dosya compatible S3. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le client agit dans la sous-arborescence autorisée de l’espace de travail sans accéder aux niveaux supérieurs. Un autre ancrage exige une clé de remplacement : les clés dosya se créent et se révoquent, leur périmètre ne se modifie pas.

Si seules des écritures sont requises, une clé d’importation seule peut convenir même si le listage reste interdit. Vérifiez l’objet créé dans l’application web dosya ou avec une autre identité autorisée à lire, sans élargir cet identifiant d’importation uniquement pour confirmer le résultat.

## Guides associés

- [Connectez des outils compatibles S3](/integrations/s3-connect)
- [Dépannez l’accès S3](/troubleshooting/s3)