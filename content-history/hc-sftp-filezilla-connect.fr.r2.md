---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "fr",
  "revision": 2,
  "title": "Connectez FileZilla à dosya avec SFTP",
  "summary": "Configurez FileZilla pour SFTP dosya sur le port 2222, utilisez une clé API comme mot de passe, vérifiez la clé d’hôte SSH et ouvrez l’espace de travail autorisé.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts et apps/ftp-server/src/access.ts. FileZilla n’a pas été testé. L’empreinte de clé d’hôte de production (sftp.dosya.dev port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) a été vérifiée le 11/12/2026 avec ssh-keyscan sur la passerelle de production et correspond au fichier de clé présent sur la passerelle.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "connexion SFTP FileZilla",
    "opérations du client SFTP",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ee03dfa329f73a4c779aee6367c3230f3a93482685080744a2ccf552c10a9f2"
}
---
FileZilla doit utiliser **SFTP - SSH File Transfer Protocol**, pas FTP ni FTPS. dosya écoute sur `sftp.dosya.dev:2222`. Le nom d’utilisateur est l’adresse e-mail exacte du propriétaire de la clé API. Le mot de passe est la clé API `dos_…` complète. Ni connexion par clé publique SSH ni interpréteur interactif ne sont disponibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : créer le site FileZilla sur le port 2222, vérifier la clé d’hôte SSH, ouvrir un espace de travail autorisé et transférer un échantillon sans risque." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : créer le site FileZilla sur le port 2222, vérifier la clé d’hôte SSH, ouvrir un espace de travail autorisé et transférer un échantillon sans risque. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Créez un identifiant dédié dans **Profil → Clés API → Créer une clé API**. Choisissez **Read only** pour parcourir et télécharger ou **Accès total** si FileZilla doit importer, renommer, déplacer ou supprimer. Autorisez **SFTP** dans les protocoles. Une restriction à un espace de travail est acceptée. Les ancrages de dossier et restrictions d’IP rendent la clé inutilisable par cette passerelle.

## Étapes

1. Dans FileZilla, ouvrez **File → Site Manager**, choisissez **New site** et réglez **Protocol** sur **SFTP - SSH File Transfer Protocol**.
2. Saisissez `sftp.dosya.dev` dans **Host** et `2222` dans **Port**. Utilisez une connexion par mot de passe et l’adresse e-mail exacte du propriétaire de la clé dans **User**. Ne mettez pas la clé dans le nom du site ni les commentaires.
3. Connectez-vous et lisez la demande de confirmation de la clé d’hôte SSH avant d’envoyer le mot de passe. Elle doit indiquer `sftp.dosya.dev` sur le port `2222`, le type de clé ED25519 et l’empreinte `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Nous publions cette valeur dans le centre d’aide et dans notre livre blanc sur la sécurité, par un canal indépendant de la connexion SSH.
4. Comparez l’empreinte caractère par caractère. Acceptez et enregistrez la clé d’hôte uniquement si elle correspond, puis saisissez la clé API complète comme mot de passe. Si elle diffère, annulez, n’envoyez pas la clé API et écrivez à security@dosya.dev en indiquant l’empreinte observée, l’heure et le réseau utilisé.
5. Dans le volet distant, ouvrez un espace de travail affiché sous `/` et listez un dossier connu. Un rôle sans `access_sftp` masque ou refuse cet espace, même après authentification réussie.
6. Téléchargez un fichier connu sans risque, ou importez un échantillon non vide au nom unique si la clé et le rôle le permettent. Vérifiez le nom et la taille en octets dans **Fichiers** de dosya avant d’enregistrer le site pour l’usage courant.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Page SFTP dosya citant FileZilla comme client compatible et montrant la commande de connexion au port 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Page SFTP dosya citant FileZilla comme client compatible et montrant la commande de connexion au port 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si FileZilla signale un échec d’authentification, vérifiez que SFTP est choisi plutôt que FTP, puis contrôlez la casse de l’adresse e-mail et la clé complète. Contrôlez ensuite l’expiration, les horaires actifs, les protocoles, la restriction à un espace de travail et les conditions de dossier/IP incompatibles. Cinq refus d’identifiants depuis une adresse en une minute entraînent un blocage de 15 minutes. Corrigez le profil avant de réessayer.

Une liste accessible mais des écritures refusées indiquent souvent **Read only**, un rôle sans droit d’importation, un verrou ou un refus lié aux règles ou au quota. L’importation SFTP est validée au CLOSE du fichier : gardez FileZilla ouvert jusqu’au résultat final de la file d’attente.

## Résultat attendu

FileZilla s’authentifie avec la clé API dédiée. Le volet distant ne montre que les espaces de travail autorisés par l’appartenance actuelle et l’accès SFTP du rôle. Le transfert test se termine avec des octets identiques.

## Guides associés

- [Connectez un client SFTP](/integrations/sftp-connect)
- [Connectez SFTP avec une clé restreinte](/integrations/sftp-restricted-key)