---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "fr",
  "revision": 1,
  "title": "Partager un fichier mobile avec les bons droits d’accès",
  "summary": "Créez un partage mobile avec les paramètres d’expiration, de destinataires, de mot de passe, de lecture seule, de métadonnées et de limite de téléchargements voulus. Testez le lien actif.",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/payload.ts, apps/mobile/src/share/api.ts, apps/mobile/src/lib/validationPolicy.generated.ts, apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/shares/[id].tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "droits d’accès au partage de fichier mobile",
    "gestion détaillée des fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
Le partage mobile a deux modes d’envoi : **Obtenir un lien** crée une URL à copier ou transmettre à une autre application. **Envoyer par e-mail** peut limiter l’accès à des destinataires nommés qui confirment leur identité par un code à usage unique.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="Processus de partage mobile : lien ou e-mail, réglages d’accès, création du lien, vérification de l’enregistrement serveur dans Partages et test destinataire hors connexion au compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de partage mobile : choisissez lien ou e-mail, réglez l’accès, créez le partage, vérifiez son enregistrement serveur dans **Partages** et testez le parcours destinataire. <a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’expiration par défaut vient de l’espace de travail si elle y est définie. Sinon, le formulaire propose 7 jours. Choix proposés : **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Choisir la date** et **Jamais**.

## Étapes

1. Ouvrez le fichier, choisissez **Lien**, puis **Obtenir un lien** ou **Envoyer par e-mail**.
2. Réglez **Expire**. Choisissez toute date personnalisée avant l’envoi. L’expiration ne peut dépasser 3 650 jours.
3. Pour l’e-mail, ajoutez tous les destinataires et activez **Seules ces personnes peuvent l’ouvrir** si transférer le lien ne doit pas donner accès.
4. Réglez **Protéger par mot de passe**, **Lecture seule sans téléchargement**, **Supprimer les métadonnées des photos** et saisissez un entier pour **Limite de téléchargements**, selon vos besoins.
5. Créez ou envoyez le partage. Corrigez le problème précis indiqué par la validation sans affaiblir un contrôle par erreur.
6. Copiez l’URL depuis **Lien actif**. Ouvrez **Paramètres** → **Partages**, choisissez le nouveau lien, vérifiez ses paramètres serveur, puis testez-le sans être connecté au compte.

### Garanties de chaque réglage

Le mot de passe doit compter au moins 8 caractères. **Lecture seule sans téléchargement** retire le bouton de téléchargement et sert des aperçus réduits des images, mais tout élément visible reste capturable à l’écran. En lecture seule, le champ de limite de téléchargements est masqué, car aucun téléchargement n’est autorisé.

**Supprimer les métadonnées des photos** retire les données EXIF, XMP et IPTC, comme le lieu, l’appareil photo et l’heure de prise de vue, des photos servies par le partage. L’original stocké reste inchangé. La limite de téléchargements doit être un entier d’au moins 1. Le lien cesse de fonctionner après ce nombre de téléchargements.

La restriction aux destinataires existe uniquement par e-mail. Sans elle, quiconque obtient l’URL peut l’ouvrir. Les partages de dossier indiquent aussi combien d’éléments masqués ou verrouillés sont exclus du lien.

### Messages de validation exacts

Le formulaire peut afficher **Choisissez une date d’expiration pour le lien ou l’une des options proposées.**, **La limite de téléchargement doit être un entier d’au moins 1.**, **Saisissez un mot de passe ou désactivez cette protection.**, **Ajoutez au moins une adresse e-mail.**, ou nommer une adresse e-mail invalide. La politique de l’espace de travail peut imposer un mot de passe ou raccourcir l’expiration. La phrase sous **Lien actif** vient des libellés du sélecteur local. La réponse de création fournit l’URL, mais aucun `expires_at` faisant foi. Une date personnalisée peut donc afficher seulement **Expire**, et un choix raccourci par la politique garder son libellé demandé. Consultez le détail du lien sous **Partages** pour connaître le résultat réel enregistré sur le serveur.

## Résultat attendu

Le nouveau lien apparaît sous **Partages** avec l’expiration et les règles d’accès renvoyées par le serveur. Le test destinataire sans connexion au compte les respecte. Le fichier cloud original reste inchangé.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger un fichier sur mobile](/files/mobile-download-file)
