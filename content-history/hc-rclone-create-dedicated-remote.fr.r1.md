---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "fr",
  "revision": 1,
  "title": "Créez une connexion rclone dédiée",
  "summary": "Créez une connexion rclone WebDAV propre à une tâche avec une clé limitée à un protocole et un espace de travail, puis vérifiez sa racine sans exposer le secret enregistré.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources vérifiées localement le 14/10/2026 : apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts et apps/api/src/pages/webdav/[...path].ts. Le comportement en production du guide « Créez une connexion rclone dédiée » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone créer connexion dédiée",
    "détails d’automatisation rclone",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Créez une connexion rclone WebDAV distincte pour chaque tâche autonome ou périmètre de confiance. Un nom explicite et une clé API limitée à un protocole et un espace de travail permettent de vérifier la destination réelle sans partager un identifiant aux droits étendus.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : créer une clé dédiée, copier l’URL WebDAV, configurer le fournisseur other avec un nom d’utilisateur et un mot de passe masqué, puis lister la racine de la connexion rclone." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : créer une clé dédiée, copier l’URL WebDAV, configurer le fournisseur other avec un nom d’utilisateur et un mot de passe masqué, puis lister la racine de la connexion rclone. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Profil → Clés API** de dosya, créez une clé nommée pour la machine et la tâche. Choisissez **Read only** pour récupérer des données ou **Accès total** si la tâche importe, déplace ou supprime.
2. Dans **Restrictions et expiration**, autorisez **WebDAV**, imposez l’espace de travail voulu et ajoutez une expiration si une rotation est prévue. Enregistrez la clé complète à son unique affichage.
3. Ouvrez **Intégrations → WebDAV** dans cet espace de travail et copiez l’adresse HTTPS de montage complète, chemin, caractères encodés et / final compris.
4. Exécutez `rclone config`, choisissez **New remote** et un nom unique, comme `dosya-archive`. Sélectionnez `webdav`, le fournisseur `other`, l’URL copiée, l’adresse e-mail du propriétaire de la clé et la clé API via l’invite de mot de passe masqué.
5. Laissez **Bearer token** vide, refusez les changements avancés pour ce premier test, enregistrez la connexion rclone et exécutez `rclone config redacted dosya-archive` avant tout partage de diagnostic.
6. Exécutez `rclone lsf dosya-archive:`. Une racine ordinaire liste **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. Une clé ancrée expose directement son dossier autorisé.

Le masquage du mot de passe dans la configuration rclone est réversible. Ce n’est pas du chiffrement. Réservez le fichier au compte de la tâche. Ne collez jamais une clé brute dans les journaux ni dans les arguments de commande.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Référence pour créer une connexion rclone dédiée : présentation de rclone avec dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour créer une connexion rclone dédiée : présentation de rclone avec dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La connexion rclone nommée ne liste que le périmètre dosya voulu et utilise l’adresse e-mail du propriétaire de la clé dédiée. Elle reste limitée par la portée, les protocoles, l’espace de travail ou le dossier imposé et les droits du membre.

`401 Unauthorized` indique un problème de paire adresse e-mail/clé, d’expiration ou de révocation. **This API key is not permitted to use WebDAV** et **This role is not permitted to use WebDAV** désignent deux contrôles distincts. L’absence de **All** peut être normale pour une connexion rclone ancrée.

## Guides associés

- [Utilisez rclone avec dosya](/integrations/rclone)
- [Simulez une synchronisation rclone](/integrations/rclone-sync-dry-run)