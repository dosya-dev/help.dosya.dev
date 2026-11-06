---
{
  "articleId": "hc-share-preview-branding",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser l’identité visuelle des partages de l’espace",
  "summary": "Comparez les pages sur ordinateur et téléphone, la vue verrouillée et le modèle d’e-mail réel avant d’enregistrer l’identité visuelle de l’espace pour les destinataires.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales de l’aperçu et les tests du point de terminaison : apps/web/src/pages/settings/branding.tsx ; apps/web/src/pages/settings/branding-share-preview.tsx ; apps/web/src/pages/settings/branding.test.tsx ; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts ; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. L’aperçu déployé en production n’a pas été testé.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "aperçu de l’identité visuelle",
    "aperçu de la page de partage",
    "logo de l’espace de travail",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
L’aperçu d’identité visuelle montre la présentation destinée aux destinataires sans créer de partage, envoyer d’e-mail ni modifier l’accès. Les membres ayant **access_settings** peuvent ouvrir la vue locale **Page de partage**, même en lecture seule. Les éditeurs admissibles peuvent aussi prévisualiser leurs modifications non enregistrées et demander la vue **E-mail** produite par le serveur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Processus d’aperçu de l’identité visuelle : onglets Page de partage et E-mail, largeurs Ordinateur et Téléphone, test de protection par mot de passe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez le brouillon dans chaque onglet et à chaque largeur. Enregistrez-le avant de le comparer à un partage ouvert dans un navigateur déconnecté. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Étapes

1. Dans l’application web dosya, ouvrez **Paramètres de l’espace → Identité visuelle**. Pour charger cette page, il faut être membre de l’espace et disposer de **access_settings**. Le bouton **Voir** reste disponible si `can_edit` est faux : forfait expiré, révocation administrative ou rôle sans **manage_branding**. Les valeurs enregistrées sont alors en lecture seule.
2. Si vous pouvez modifier les réglages, saisissez un **Nom de marque**, choisissez la **Couleur de marque** à six chiffres, importez le logo au besoin et réglez **Personnaliser la page de partage**, **Personnaliser l’e-mail** et **Masquer le bouton Enregistrer dans dosya**. En lecture seule, l’aperçu utilise les valeurs enregistrées. Si le nom est vide, l’exemple garde la présentation dosya : une identité visuelle incomplète ne s’afficherait pas aux vrais destinataires.
3. Sélectionnez **Voir** dans le panneau **Aperçu**. La fenêtre s’intitule **Aperçu pour les destinataires** et précise : **Fichier et expéditeur d’exemple. Les modifications non enregistrées apparaissent ici. Les destinataires ne les verront qu’après l’enregistrement.**
4. Choisissez **Page de partage**, puis alternez entre **Ordinateur** et **Téléphone**. La vue téléphone mesure 390 pixels. Vérifiez le fichier d’exemple `Q4-report.pdf`, sa taille de 2.4 MB, son type PDF, le nom de l’expéditeur, **Télécharger**, **Copier l’URL** et, si elle n’est pas masquée, la commande **Enregistrer dans dosya**. Cette simulation utilise les couleurs du thème sombre de la page destinataire dans les deux thèmes de l’application. Comparez les largeurs : il n’y a pas de versions claire et sombre distinctes du partage.
5. Activez **Protection par mot de passe**. L’exemple verrouillé doit afficher **Ce fichier est protégé par un mot de passe**, un champ de mot de passe, **Déverrouiller** et **Aucun compte nécessaire.** Avant le déverrouillage, le nom du fichier, sa taille et l’expéditeur sont masqués, mais les éléments autorisés de l’identité visuelle restent visibles. Désactivez l’option pour revoir l’exemple ouvert.
6. Sélectionnez **E-mail**. À la différence de la simulation locale de la page de partage, cet onglet envoie le brouillon au serveur. Il exige **access_settings**, **manage_branding**, un droit payant à l’identité visuelle et un espace non révoqué. Une demande non admissible affiche **Branding is available on paid plans.**, un espace révoqué **Branding has been disabled for this workspace. Contact support.**, et l’absence de droit de modification **You do not have permission to change branding**. La requête attend 400 ms après la dernière modification. Le panneau affiche alors **Préparation de l’e-mail…**, puis **Impossible d’afficher l’aperçu de l’e-mail.** si le rendu échoue.
7. Examinez l’en-tête de l’e-mail, le logo et le nom de l’espace. La couleur choisie ne s’applique pas aux e-mails : l’exemple reste en noir et blanc. L’adresse d’expédition reste `noreply@dosya.dev`. L’aperçu n’envoie pas le message d’exemple.
8. Fermez la fenêtre, corrigez un nom tronqué, une couleur peu contrastée ou un logo inadapté, puis rouvrez **Voir**. Si le résultat convient, choisissez **Enregistrer l’identité visuelle** sur la page des paramètres. Le logo a déjà été importé ou retiré. Le nom, la couleur et les options exigent cet enregistrement.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Règles de l’espace et aperçu de l’identité visuelle pour vérifier que les protections des destinataires restent configurées." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vérifiez les règles d’accès séparément. L’aperçu montre la présentation, pas l’application des règles de mot de passe, de destinataires, d’expiration ou de téléchargement. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Ce que l’aperçu ne prouve pas

L’exemple de page de partage reproduit l’écran destinataire localement dans le navigateur. Le panneau E-mail vient du moteur de rendu de modèles du serveur, réservé aux éditeurs autorisés. Aucun panneau ne crée d’événement d’accès, n’envoie d’e-mail, n’enregistre les paramètres d’identité visuelle, ne valide un vrai jeton de lien ni ne confirme la réception dans une boîte de messagerie. Les exemples étant fixes, l’aperçu ne montre pas non plus comment s’afficherait un vrai nom de fichier très long.

## Vérifiez après l’enregistrement

Créez ou réutilisez un lien actif non confidentiel et ouvrez-le dans un navigateur déconnecté. Comparez avec le brouillon le nom de l’espace, le logo, la couleur, les boutons et l’état verrouillé. Pour vérifier l’identité visuelle des e-mails, envoyez ce partage test à une adresse que vous contrôlez. Vérifiez l’en-tête reçu, le nom de l’expéditeur et l’adresse `noreply@dosya.dev`. Cette comparaison réelle confirme la concordance des paramètres enregistrés, des droits et de l’envoi au destinataire.

## Résultat attendu

Les deux onglets d’aperçu montrent le brouillon sans envoyer de contenu ni modifier l’espace de travail. Après **Enregistrer l’identité visuelle**, les pages et e-mails autorisés utilisent ce brouillon. Leurs protections d’accès continuent de s’appliquer indépendamment.

## Guides associés

- [Personnaliser l’identité visuelle des pages de partage](/sharing/custom-branding)
- [Créer un lien de partage](/sharing/create-link)
- [Lire les statistiques d’un lien de partage](/sharing/analytics)