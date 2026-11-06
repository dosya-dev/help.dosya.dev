---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "fr",
  "revision": 1,
  "title": "Notez les détails utiles d’un échec d’importation",
  "summary": "Avant d’effacer la file, relevez l’erreur exacte, le nom du fichier, la taille, la destination, l’espace de travail, l’heure, l’état du navigateur et le résultat d’une relance.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts. Correction ciblée vérifiée le 2026-10-23 dans apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts et apps/web/src/pages/uploads.tsx. Unités binaires multipart corrigées ; distinction, le cas échéant, entre destination originale d’une ligne conservée et options actuelles des nouvelles lignes. La date de vérification complète et les captures gardent leur périmètre initial. Aucune importation en production effectuée.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "noter les détails d’un échec d’importation",
    "détails de reprise d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
Une ligne d’importation en échec affiche le nom source, la taille formatée, **Erreur** et le message serveur ou réseau à l’origine de l’échec. L’interface web n’expose aucun identifiant de requête pour ces lignes. N’en inventez pas et ne copiez ni cookies de session, ni clés API, ni URL d’importation, ni contenu de fichier dans une note d’assistance.

Relevez les éléments avant **Effacer les éléments terminés**, **Effacer**, **Retirer**, une déconnexion ou un rechargement. La file peut conserver 50 lignes récentes, mais pas les objets `File` du navigateur. Après rechargement, un échec reste **Erreur**, avec la relance désactivée jusqu’à ce que la reprise par lot place les échecs sans octets à **Interrompu**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Éléments d’un échec d’importation à garder : ligne, message rouge exact, capture expurgée, puis Tout réessayer et Reprendre après rechargement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gardez la ligne en échec et l’erreur exacte. Après rechargement, utilisez <strong>Tout réessayer</strong> pour atteindre <strong>Interrompu</strong> avant de reprendre la ligne voulue. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Développez **File d’importation** ou le panneau d’importation et gardez la ligne en échec visible. N’appuyez pas encore sur **Effacer les éléments terminés**, **Effacer** ou **Retirer**.
2. Copiez le message rouge exact, chiffres et ponctuation compris : par exemple **Erreur réseau**, un refus d’extension de l’espace de travail ou une phrase de limite de stockage.
3. Notez le nom, la taille affichée, l’espace de travail et la destination initialement choisis pour cette ligne, la date et l’heure locales avec fuseau, et si la progression avait commencé avant l’échec. La commande **Dossier** actuelle concerne les nouvelles lignes et peut ne plus correspondre à la destination de celle-ci.
4. Précisez l’interface utilisée (page web dosya **Importations**), les versions du navigateur et du système, et tout rechargement ou changement de compte après sélection.
5. Faites une capture limitée à la ligne en échec et au contexte de destination. Masquez les adresses e-mail ou noms voisins inutiles à l’assistance.
6. Si la ligne garde ses octets, appuyez une fois sur **Réessayer** et notez le résultat. Si Réessayer est désactivé après rechargement, notez cet état avant **Tout réessayer**. Cette action passe chaque ligne **Erreur** sans octets à **Interrompu** et peut remettre en file d’autres échecs ayant encore leurs octets.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Page d’importation dosya : recovery-example.txt, 49 o, Erreur réseau, état Erreur et commandes Réessayer dans la file et le panneau." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Cette vue d’échec montre les éléments utiles : fichier, taille, texte exact <strong>Erreur réseau</strong>, destination et action <strong>Réessayer</strong> disponible. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les éléments identifient une opération en échec sans divulguer de secret : texte exact de la ligne, métadonnées source, destination, espace de travail, fuseau horaire, environnement client et résultat d’une relance contrôlée.

Si Réessayer est désactivé avec **Ajouter à nouveau le fichier pour l’importer. Son contenu n’est plus disponible dans cet onglet.**, notez cet état. Choisissez **Tout réessayer** pour placer chaque ligne Erreur sans octets à **Interrompu**, puis utilisez sa commande **Reprendre** pour resélectionner un fichier de même nom et de même taille. Aucune commande par ligne ne passe d’Erreur à Interrompu. Pour **Ce fichier ne correspond pas : son nom ou sa taille diffère.**, gardez la ligne originale et retrouvez la source exacte utilisée. Retirer une ligne efface seulement son enregistrement local dans la file, pas un fichier stocké avec succès dans dosya.

## Guides associés

- [Dépannez une importation en échec](/troubleshooting/failed-upload)
- [Annulez une importation en sécurité](/uploading/cancel-upload)
