---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir l’accès SFTP à un dossier restreint",
  "summary": "Diagnostiquez une restriction de chemin SFTP, distinguez la restriction à un espace de travail de l’ancrage de dossier non pris en charge, puis rétablissez l’accès sans réélargir la clé.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts et apps/ftp-server/src/vfs.ts. Aucune restriction modifiée en production.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "rétablir l’accès SFTP à un dossier restreint",
    "fiabilité de la connexion SFTP",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
SFTP ne gère pas les identifiants dosya ancrés à un dossier. Une clé limitée à un dossier est volontairement refusée à l’authentification : la passerelle ne peut pas faire respecter cette limite. SFTP respecte une restriction à un espace de travail, l’appartenance actuelle, la décision `access_sftp` du rôle et ses droits ordinaires sur les fichiers.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : examiner les restrictions de clé, repérer un ancrage de dossier incompatible, créer une clé SFTP restreinte à un espace de travail et tester le chemin voulu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : examiner les restrictions de clé, repérer un ancrage de dossier incompatible, créer une clé SFTP restreinte à un espace de travail et tester le chemin voulu. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

Cette distinction évite un contournement dangereux : supprimer toutes les restrictions pour se connecter exposerait plus d’espaces de travail que nécessaire. Remplacez seulement la partie incompatible de l’identifiant. Gardez le protocole SFTP, l’expiration, les horaires actifs, la portée et l’accès aux espaces aussi restreints que possible.

## Étapes

1. Ouvrez **Profil → Clés API**, repérez l’identifiant du client en échec et développez sa configuration. Notez **Autorisation**, **Protocoles**, **Périmètre d’accès**, l’expiration, les horaires actifs et le préfixe de clé, sans exposer le secret.
2. Si **Périmètre d’accès** désigne un dossier, n’essayez plus cette clé en SFTP. Le formulaire précise qu’une clé limitée à un dossier fonctionne avec WebDAV ou la passerelle S3. SFTP la refuse au lieu d’ignorer l’ancrage en silence.
3. Créez une clé de remplacement pour le même client. Incluez **SFTP**, limitez-la à l’**Espace** requis, laissez **Dossier** non défini et **Plages IP autorisées** vide : la passerelle ne peut pas transmettre l’adresse d’origine du client.
4. Choisissez **Lecture seule** pour lister et télécharger, ou **Accès total** pour écrire, puis enregistrez le secret affiché une seule fois. Vérifiez que le rôle de l’utilisateur dans cet espace autorise SFTP et l’action voulue sur les fichiers.
5. Remplacez le mot de passe dans le client en gardant `sftp.dosya.dev`, le port `2222` et l’adresse e-mail exacte du compte. Connectez-vous à `/` : le serveur y liste les racines d’espaces autorisées, pas un ancrage de dossier.
6. Entrez dans l’espace restreint et listez le dossier cible. Testez une lecture connue ou une écriture de test non vide. Après réussite, révoquez l’ancienne clé incompatible pour empêcher sa réutilisation via WebDAV ou S3.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Présentation SFTP dosya avec Get API Key et la connexion sur le port 2222 après remplacement d’un identifiant incompatible." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Présentation SFTP dosya avec Get API Key et la connexion sur le port 2222 après remplacement d’un identifiant incompatible. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

**Permission denied** sur un chemin d’espace signifie que le rôle ou la clé ne peut pas utiliser cet espace de travail. **No such file or directory** signifie que l’arbre visible ne contient pas le segment fourni. Les noms et les slugs d’espaces sont sensibles à la casse dans le chemin. Un dossier déplacé ou renommé ailleurs peut invalider un signet du client malgré une clé correcte.

Le remplacement réussi limite l’accès à l’espace de travail choisi, pas à un sous-dossier. Si une limite stricte par dossier est requise, utilisez WebDAV avec ancrage : SFTP ne peut pas la fournir.

## Résultat attendu

La clé de remplacement s’authentifie en SFTP, `/` n’expose que les espaces de travail autorisés et le chemin voulu y fonctionne. L’identifiant SFTP ne conserve aucun ancrage de dossier ni aucune liste d’IP autorisées, qui ne sont pas pris en charge.

## Guides associés

- [Connecter un client SFTP](/integrations/sftp-connect)
- [Résoudre un problème SFTP](/troubleshooting/sftp)
