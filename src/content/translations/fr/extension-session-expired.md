---
{
  "articleId": "hc-extension-session-expired",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir une session Save to dosya expirée",
  "summary": "Reconnectez-vous si le renouvellement du jeton échoue, rétablissez la destination et relancez la ligne Signed out existante sans perdre les captures locales.",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/lib/api/client.ts, apps/extension/src/lib/auth/refresh.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/entrypoints/popup/components/SignedOut.tsx, apps/web/src/pages/connect/extension.tsx. Le parcours « Rétablir une session Save to dosya expirée » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "session extension expirée",
    "dépannage extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
L’extension relance une requête après renouvellement du jeton d’accès expiré. Si le renouvellement est lui-même refusé, les jetons stockés sont effacés et la fenêtre revient à **Sign in with dosya**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Quatre panneaux : repérer Signed out, choisir Sign in with dosya, rétablir Account et Saving to, puis relancer la ligne initiale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rétablissez l’authentification sans supprimer la capture en échec, puis utilisez Retry now sur sa ligne existante. <a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez la fenêtre et distinguez l’écran déconnecté ou une ligne **Signed out** des états temporaires tels que **Waiting for network**.
2. Choisissez **Sign in with dosya**. Le navigateur ouvre l’authentification dosya habituelle ; mots de passe, clés d’accès et vérification à deux facteurs restent sur la page dosya.
3. Sur **Connecter Enregistrer dans dosya pour `<browser>`**, examinez les droits d’enregistrement, de création de dossiers et de partage d’un fichier, puis choisissez **Autoriser**.
4. Revenez à l’extension et vérifiez l’adresse e-mail et la destination **Saving to**. Elle ne peut ni supprimer, ni renommer, ni déplacer des fichiers, ni gérer les paramètres du compte, de l’équipe ou de la facturation.
5. Trouvez la ligne initiale en échec et choisissez **Retry now**. Une opération en échec **Signed out** ne reprend pas automatiquement du seul fait de l’authentification réussie.
6. Ouvrez la ligne terminée et vérifiez qu’elle mène à un seul fichier dans la destination voulue avant d’effacer d’autres données locales.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Page d’autorisation Connecter Enregistrer dans dosya avec Autoriser, Annuler et les capacités limitées de l’extension." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>L’authentification dosya habituelle se termine avant l’approbation de l’autorisation limitée de l’extension. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

La fenêtre affiche le compte et la destination voulus, et l’importation initiale se termine après **Retry now**. Il n’est pas nécessaire de supposer un délai d’expiration de session ni de chercher une commande **Reconnect**, qui n’existe pas.

Évitez la déconnexion explicite pour diagnostiquer le problème : elle efface jetons, paramètres de destination, caches, données de connexion en attente, lignes de la file et blobs capturés. Les fichiers importés restent dans dosya.

## Guides associés

- [Reconnecter l’extension navigateur](/extension/extension-reconnect)
- [Examiner les permissions de l’extension](/extension/extension-permissions)