---
{
  "articleId": "hc-extension-permissions",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre les permissions de Save to dosya",
  "summary": "Examinez l’accès au compte, les permissions du navigateur et l’invite par site pour les images avant de décider des accès à autoriser.",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/extension/wxt.config.ts, src/lib/manifest-hooks.ts, permissions.ts, popup/components/PermissionBanner.tsx et apps/web/src/pages/connect/extension.tsx : permissions à l’installation, accès facultatif par origine et limites du consentement. Preuves du dépôt local uniquement ; aucune requête en production. Vérification ciblée du code source le 2026-10-23 : apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx transmet tout le tableau des motifs affichés à requestOrigins dans apps/extension/src/lib/permissions.ts ; Allow demande toutes les origines affichées ensemble et Not now retire toute la liste mémorisée. Aucune demande de permission en production. Vérification visuelle ciblée le 2026-10-23 : examen de l’image existante extension-permissions-workflow-map-2026-10-14.webp ; seuls son texte alternatif et sa légende ont été alignés sur les quatre panneaux réels : gestionnaire, accès aux sites, correspondance avec les fonctions et résultat enregistré. L’image n’a pas été modifiée.",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "permissions Save to dosya",
    "accès aux sites extension navigateur",
    "permission activeTab",
    "permission facultative par hôte",
    "confidentialité extension"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosya utilise trois accès distincts : les capacités du navigateur nécessaires à l’extension, le consentement du compte dosya et l’accès facultatif à l’hôte d’une image si ce site bloque l’enregistrement. Examinez-les séparément : une autorisation n’accorde pas implicitement les deux autres.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="Quatre panneaux : ouvrir le gestionnaire d’extensions, examiner l’accès aux sites et les permissions avant activation, les relier aux captures souhaitées, puis rouvrir la vue pour vérifier les paramètres enregistrés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ouvrez le gestionnaire d’extensions, examinez l’accès aux sites et les permissions demandées avant activation, reliez-les aux fonctions de capture prévues, puis rouvrez la vue pour vérifier le résultat enregistré. <a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Capacités du navigateur dans l’extension distribuée

Le manifeste demande ces capacités pour des fonctions précises :

| Permission du navigateur | Utilisation par Save to dosya |
| --- | --- |
| **activeTab** et **scripting** | Lire une sélection ou capturer la zone visible après l’activation de l’extension sur l’onglet actif. |
| **contextMenus** | Ajouter des commandes pour enregistrer une image, du texte sélectionné ou la capture visible. |
| **storage** et **unlimitedStorage** | Conserver l’autorisation, les destinations préférées, les octets capturés et la file de nouvelles tentatives dans le navigateur. |
| **identity** | Terminer le relais d’autorisation sécurisé de dosya si le navigateur prend en charge cette API. |
| **notifications** | Signaler les enregistrements terminés et les échecs sur les plateformes proposant les notifications d’extension. |
| **alarms** | Vérifier les importations en attente chaque minute et effectuer le nettoyage chaque heure. |
| **offscreen** | Poursuivre les importations Chromium hors de la fenêtre ; Firefox importe directement en arrière-plan et Safari utilise sa solution de repli compatible. |

Les origines réseau requises sont `https://api.dosya.dev/*` et `https://app.dosya.dev/*`. Le paquet distribué en boutique retire l’accès général aux sites des permissions d’hôte à l’installation. L’accès aux autres origines `http` ou `https` est facultatif et demandé seulement pour l’hôte concerné si l’image ne peut pas être récupérée autrement.

Les versions Firefox exigent Firefox 140 ou ultérieur. La fiche de sa boutique déclare les informations d’authentification et le contenu des sites : l’extension conserve son jeton de session et importe uniquement le contenu que vous choisissez d’enregistrer.

## Ce que permet le consentement du compte

**Sign in with dosya** ouvre une page de compte intitulée **Connecter Enregistrer dans dosya pour [browser]**. Le bouton **Autoriser** crée une session d’extension de navigateur qui peut :

- enregistrer des fichiers dans les dossiers accessibles ;
- créer des dossiers si votre rôle dans l’espace de travail le permet ;
- créer un lien de partage pour un fichier enregistré par l’extension.

Cette connexion limitée ne peut ni supprimer, ni renommer, ni déplacer des fichiers. Elle ne peut pas modifier les paramètres du compte, gérer les membres de l’équipe ou la facturation. Révoquez ensuite la session du navigateur depuis **Profil → Sessions** si cette installation ne doit plus se connecter.

## Quand une invite propre à un site apparaît

Le texte sélectionné et la capture visible utilisent l’autorisation d’onglet actif accordée par votre clic ou raccourci. Ils ne nécessitent pas d’accès permanent à tous les sites.

Une image peut provenir d’une autre origine que la page qui l’affiche. Si la requête en arrière-plan et le repli depuis la page active sont tous deux bloqués, la ligne en échec est conservée. La fenêtre énumère tous les hôtes d’images bloqués mémorisés, séparés par des virgules, dans ce message :

> A site blocked saving an image. Allow dosya to read images from [hosts]?

Examinez chaque hôte affiché avant de choisir **Allow**. Cette action demande tous les motifs d’origine HTTP(S) affichés ensemble, en une seule demande de permission, puis relance automatiquement les lignes bloquées dont l’origine de l’image correspond à la liste approuvée. **Not now** efface toute la liste mémorisée et laisse ses lignes en échec pour une relance volontaire. Autoriser ces origines n’autorise pas les domaines sans rapport.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Extension connectée : les boutons de capture et de sélection utilisent l’onglet actif ; l’indication de clic droit explique comment enregistrer une image." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Les deux actions de la fenêtre utilisent l’onglet que vous activez volontairement ; la commande d’image est distincte et peut demander un accès limité à son hôte. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Examinez les accès actuels

1. Ouvrez le gestionnaire d’extensions du navigateur et choisissez **Save to dosya**.
2. Examinez ses permissions ou son accès aux sites. Les libellés varient selon le navigateur, mais chaque site autorisé manuellement doit correspondre à un hôte d’images connu.
3. Comparez les deux origines requises du service dosya aux origines de sites facultatives.
4. Ouvrez **Profil → Sessions** dans dosya et vérifiez que la session de l’extension correspond à cette installation du navigateur.

Retirez l’accès à un site facultatif devenu inutile. L’enregistrement ultérieur d’une image de cet hôte peut de nouveau échouer et entraîner l’affichage de **Allow**. Retirer les deux origines du service dosya empêche la connexion et les importations ; la reconnexion exige que le navigateur les autorise à nouveau.

## Résultat attendu

Le navigateur conserve l’accès aux origines de l’application et de l’API dosya. Chaque autre origine autorisée sert à un enregistrement d’image identifié. La session du compte reste limitée à l’enregistrement, à la création de dossiers et au partage d’un seul fichier.

## Résolvez les refus de permission

**La fenêtre indique dosya needs permission to reach api.dosya.dev to save files.** Acceptez l’invite du navigateur pour les deux origines officielles dosya, puis choisissez à nouveau **Sign in with dosya**.

**Une capture indique This page cannot be captured.** Utilisez un onglet de site ordinaire. Les paramètres du navigateur, boutiques d’extensions, URL internes et certains documents protégés interdisent les scripts injectés ou la capture de l’onglet visible.

**La bannière d’image réapparaît après Allow.** Vérifiez que l’hôte indiqué fournit toujours l’image et que le navigateur a enregistré sa permission. La page peut charger une image depuis un autre hôte CDN : un changement de source peut exiger une décision distincte.

**Le fichier arrive dans dosya, mais le dossier n’est pas créé.** L’accès du navigateur est bon ; votre rôle dans l’espace de travail n’a pas le droit **Créer des dossiers**. Demandez à un admin de créer le dossier ou d’adapter le rôle.

## Guides associés

- [Installer et connecter Save to dosya](/extension/install-and-connect)
- [Résoudre un refus de permission de page](/extension/extension-page-permission-denied)
- [Consulter les sessions actives](/account/sessions)