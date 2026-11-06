---
{
  "articleId": "hc-extension-reconnect",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnecter Save to dosya après sa déconnexion",
  "summary": "Lancez une nouvelle autorisation du navigateur, acceptez le consentement dosya et vérifiez le compte et le dossier avant de refaire une capture.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx et apps/web/src/pages/connect/extension.tsx : nouveau relais PKCE, attente de cinq minutes, consentement, accès limité et vérification d’identité après rappel. Preuves du dépôt local uniquement ; aucune requête en production.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "reconnecter Save to dosya",
    "extension navigateur déconnectée",
    "session extension expirée",
    "connexion Sign in with dosya",
    "autorisation extension"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
L’extension conserve une session dosya distincte du site. Reconnectez-la si sa fenêtre affiche l’écran déconnecté ou si une notification de navigateur compatible indique **Signed out of dosya** et **Sign in again from the popup**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Reconnexion : fenêtre déconnectée, consentement du compte dosya et destination Saving to rétablie." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Partez de la fenêtre déconnectée, autorisez la nouvelle demande dosya, puis vérifiez l’adresse e-mail du compte et la ligne <strong>Saving to</strong> une fois revenu. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant la reconnexion

- Terminez la connexion au compte dosya qui doit recevoir les captures, y compris toute étape de clé d’accès ou d’authentification à deux facteurs.
- Ouvrez l’extension dans le profil où elle est installée. Un autre profil a son propre stockage et ses propres sessions d’extension.
- Laissez les éléments en échec en l’état jusqu’au rétablissement du compte ; sinon, toute relance finit avec **Signed out**.

## Reconnectez le compte

1. Ouvrez **Save to dosya** depuis la barre d’outils et choisissez **Sign in with dosya**.
2. Si le navigateur demande l’accès à `api.dosya.dev` et `app.dosya.dev`, autorisez ces deux origines dosya. Un refus laisse l’extension déconnectée avec **dosya needs permission to reach api.dosya.dev to save files**.
3. Terminez la connexion dosya habituelle dans la fenêtre ou l’onglet ouvert. L’extension reçoit le résultat autorisé ; jamais le mot de passe saisi sur la page du compte.
4. Sur **Connecter Enregistrer dans dosya pour [browser]**, examinez les accès et choisissez **Autoriser**. La connexion permet d’enregistrer des fichiers, de créer des dossiers et un lien de partage pour un fichier qu’elle a enregistré. Elle ne permet ni la suppression, ni le renommage, ni le déplacement, ni la modification du compte, ni la gestion d’équipe ou de facturation.
5. Revenez à l’extension. Le relais par onglet de Safari affiche d’abord **L’extension Enregistrer dans dosya est connectée** et **Vous pouvez fermer cet onglet.** ; fermez-le, puis rouvrez la fenêtre dans la barre d’outils.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya connectée avec adresse e-mail, destination Saving to et deux boutons de capture." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Le rappel réussi remplace l’écran de connexion par l’adresse e-mail du compte, le sélecteur de destination et les commandes d’enregistrement. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Vérifiez la session rétablie

Vérifiez l’adresse e-mail dans l’en-tête, puis l’espace de travail et le dossier complets de **Saving to**. Un jeton expiré laisse normalement la destination préférée dans ce navigateur, mais le dossier peut avoir été renommé, supprimé ou rendu inaccessible pendant la déconnexion.

Faites une capture visible sans risque et suivez sa ligne dans **Recent saves**. La coche verte confirme l’importation dans le cloud ; choisir la ligne ouvre le fichier dans dosya. Les éléments en échec gardent **Retry now** : relancez-les seulement après avoir vérifié le nouveau compte et la destination.

## Résultat attendu

La fenêtre affiche l’adresse e-mail voulue, une destination **Saving to** accessible et des commandes de capture actives. Un petit test arrive une seule fois dans ce dossier et s’ouvre depuis sa ligne Recent saves terminée.

## Si la reconnexion n’aboutit pas

**La fenêtre affiche encore la connexion.** Partez du bouton **Sign in with dosya** actuel, pas d’un ancien raccourci de consentement ou onglet de rappel. Une tentative en attente reste valide cinq minutes ; après abandon, attendez la fin de ce délai, puis recommencez depuis la fenêtre.

**La page de consentement indique Ce lien est incomplet.** Fermez-la. Les valeurs d’état et de rappel viennent de l’extension : une adresse copiée ne peut pas être réparée manuellement.

**La page indique Too many requests.** L’autorisation permet 10 tentatives en 15 minutes pour une session web. Cessez de répéter l’action et réessayez après ce délai.

**Le mauvais compte apparaît après le rappel.** Ouvrez le menu **Settings**, choisissez **Sign out**, puis autorisez le compte voulu. La déconnexion explicite efface destination, dossiers récents, captures en attente et cache des dossiers de cette installation : résolvez d’abord les tâches utiles en attente.

**Une session révoquée revient toujours à l’état déconnecté.** Dans l’application web, vérifiez la session de l’extension dans **Profil → Sessions**. Lancez une nouvelle autorisation après avoir confirmé que l’ancienne a été révoquée volontairement.

## Guides associés

- [Installer et connecter Save to dosya](/extension/install-and-connect)
- [Choisir la destination de l’extension](/extension/extension-save-folder)
- [Consulter les sessions actives](/account/sessions)