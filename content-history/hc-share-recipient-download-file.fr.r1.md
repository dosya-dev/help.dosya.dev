---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger un fichier autorisé depuis un partage",
  "summary": "Passez les contrôles requis, utilisez la commande Download exacte et repérez le mode lecture seule, les limites de téléchargements et de taille d’archive, et les transferts interrompus.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/share/downloads.ts. Correction ciblée vérifiée le 2026-10-23 dans src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts et apps/api/src/lib/share/apply-update.ts. Diffusion ZIP des lots et reprise après erreur réseau alignées : une réponse absente ne prouve pas que la requête n’a pas été traitée, et changer le mot de passe ne réinitialise pas la limite indépendante par jeton et IP. La date de revue complète et les captures gardent leur portée initiale. Aucune action destinataire en production.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "télécharger un fichier partagé reçu",
    "accès du destinataire au lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Après autorisation, un élément téléchargeable affiche **Download · size**. Les pages de dossiers et lots de plusieurs fichiers proposent un ZIP via **Download all · size** si leurs règles d’accès et de téléchargement le permettent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Quatre étapes : passer les contrôles, utiliser l’action de téléchargement du fichier ou dossier, gérer la lecture seule et vérifier le nom et la taille en octets du fichier enregistré." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez seulement l’action proposée au destinataire par dosya, respectez les limites d’archive et les règles d’accès, puis comparez le fichier local complet à l’élément affiché. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez l’URL de partage entière. Si le lien est privé, vérifiez le code de l’adresse e-mail invitée. S’il est protégé par mot de passe, saisissez le secret transmis. Aucun compte dosya n’est requis.
2. Vérifiez nom, taille et type dans la barre supérieure. Dans un dossier ou lot, ouvrez d’abord la vignette voulue si vous avez besoin d’un seul fichier.
3. Choisissez **Download · size** pour un élément. Pour un dossier ou lot de plusieurs fichiers, **Download all · size** crée un ZIP des fichiers partagés visibles, limité à 10 000 entrées et 5 Gio. Ouvrez d’abord une vignette pour ne prendre que ce fichier.
4. Si la barre indique **View only**, aucune commande de téléchargement n’est proposée et le destinataire ne peut passer outre. Demandez un nouveau lien téléchargeable. Une capture d’écran reste possible, mais ne constitue pas l’original.
5. Face à **This link has reached the number of downloads its sender allowed.**, cessez les essais. L’expéditeur doit augmenter ou retirer la limite sur mobile, ou émettre un autre lien.
6. Attendez la fin du téléchargement, puis comparez le nom et la taille en octets aux valeurs affichées sur la page. Après interruption réseau, réessayez le même lien tant qu’il reste actif.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Contrôle d’accès du destinataire avant l’affichage des commandes de téléchargement d’un partage protégé ou restreint." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Passez d’abord le contrôle affiché. La barre du destinataire révèle ensuite l’action exacte de téléchargement ou le refus lié à la lecture seule. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Le fichier autorisé ou l’archive du dossier ou du lot arrive via l’action de téléchargement choisie. Vérifiez les fichiers enregistrés : la taille totale des sources affichée n’est pas celle du ZIP compressé. Les refus liés aux règles restent explicites.

Un refus d’archive indique **Too many files to archive at once (max 10000)** ou **Archive too large (max 5 GiB)**.
**Supprimer, révoquer, faire expirer ou restreindre la source par région peut rendre une URL auparavant valide indisponible.**

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Vérifier l’identité du destinataire](/sharing/share-recipient-verification)