---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver une destination absente de l’extension",
  "summary": "Retrouvez une destination admissible : vérifiez l’accès à l’espace de travail, les dossiers masqués et le cache d’une heure sans perdre les enregistrements en attente.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts, apps/api/src/pages/api/folders/tree.ts. Le parcours « Retrouver une destination absente de l’extension » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "destination extension absente",
    "dépannage extension navigateur",
    "aide dosya",
    "importer fichier navigateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Une destination peut manquer à cause de l’espace de travail choisi, de la visibilité du dossier, des droits du rôle ou du cache d’une heure. Le sélecteur n’a pas de commande d’actualisation manuelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Quatre panneaux : vérifier l’espace de travail, chercher les dossiers autorisés, tenir compte du cache d’une heure et tester la destination retrouvée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez la visibilité de l’espace de travail et du dossier, tenez compte du cache, puis testez un enregistrement sans risque dans la destination retrouvée. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Étapes

1. Ouvrez la ligne de destination sous **Saving to**, puis vérifiez l’espace de travail affiché dans **Choose a folder**.
2. Si plusieurs espaces de travail sont admissibles, choisissez celui voulu. Vault est volontairement absent : l’extension exclut les destinations chiffrées.
3. Saisissez le nom exact dans **Search folders**. Un membre limité à un dossier ne voit que la sous-arborescence de dossiers attribuée ; les dossiers masqués sont omis du résultat API.
4. Si le dossier manque encore, vérifiez le même compte dans dosya. Le rôle doit avoir `access_files`, et le dossier doit être visible dans le périmètre d’espace de travail du membre.
5. Tenez compte du cache local d’une heure. Aucun bouton **Refresh** n’existe : fermez et rouvrez le sélecteur après expiration du cache, ou utilisez **New folder here** pour créer une destination appropriée ; cette action invalide l’arborescence en cache.
6. Choisissez la ligne retrouvée et faites un enregistrement sans risque. Vérifiez que sa ligne terminée dans **Recent saves** nomme ce dossier avant d’y enregistrer du contenu privé.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Autorisation dosya décrivant les droits limités de l’extension pour enregistrer et créer des dossiers." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>L’autorisation permet l’enregistrement et la création de dossiers, mais leur visibilité reste soumise à l’appartenance et aux règles d’accès à l’espace de travail. <a href="/screenshots/extension-consent-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Un dossier admissible apparaît et devient la destination **Saving to**, ou son absence s’explique par l’exclusion de Vault, les droits, le périmètre imposé, le masquage ou le cache d’une heure.

Ne vous déconnectez pas juste pour actualiser le sélecteur. Cela efface jetons, destination, dossiers en cache et récents, origines bloquées, lignes locales en attente et blobs capturés ; les fichiers déjà importés restent dans dosya.

## Guides associés

- [Reconnecter l’extension navigateur](/extension/extension-reconnect)
- [Examiner les permissions de l’extension](/extension/extension-permissions)