---
{
  "articleId": "hc-remote-download-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez un dossier pour un téléchargement à distance",
  "summary": "Choisissez Dossier racine ou un dossier autorisé de l’espace de travail actif. Vérifiez la sélection avant de lancer le téléchargement, puis retrouvez le fichier complet à cette destination.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revue locale le 2026-10-14 du guide « Choisissez un dossier pour un téléchargement à distance » face à l’implémentation publiée : `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/ingest/register.ts`. L’interface de production reste routée par `apps/web/src/router.tsx` et les gestionnaires API correspondants. Aucun comportement non publié n’est décrit.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "destination téléchargement à distance",
    "opérations de téléchargement à distance",
    "aide dosya",
    "intégration stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
Le téléchargement à distance vise l’espace de travail actif, dans **Dossier racine** ou un dossier non supprimé choisi via **Télécharger dans le dossier**. La destination est fixée dans la tâche dès que **Récupérer le fichier** réussit.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : passez à l’espace de travail destinataire avant la saisie et vérifiez qu’il doit détenir les octets téléchargés. Choisissez la destination avec Choose folder et vérifiez son nom près du champ URL. Comparez l’espace de travail et le dossier, puis envoyez seulement si les deux sont corrects. Après Done, ouvrez la destination et comparez la taille stockée en octets à celle de la source." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus choisit le dossier de téléchargement à distance. Avant la saisie, passez à l’espace de travail destinataire et vérifiez qu’il doit détenir les octets téléchargés. Utilisez Choisir un dossier…, puis vérifiez le nom de la destination près du champ URL. Comparez l’espace de travail et le dossier sélectionnés : envoyez seulement si les deux sont corrects. Après Terminé, ouvrez la destination et comparez la taille stockée en octets à celle de la source. <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Avant de commencer

Votre rôle dans l’espace de travail doit autoriser l’importation de fichiers. Un membre limité à un dossier reste dans cette sous-arborescence : Dossier racine désigne alors le dossier d’ancrage du membre, et non la véritable racine de l’espace de travail.

Changer d’espace de travail après le choix du dossier peut laisser un nom de dossier obsolète dans le formulaire. L’API refuse ce cas avec **Folder not found in this workspace**. Choisissez à nouveau la destination après chaque changement d’espace de travail.

## Étapes

1. Passez à l’espace de travail qui doit détenir les octets téléchargés avant d’ouvrir **Intégrations → Téléchargement à distance**.
2. Cliquez sur le bouton de dossier, initialement **Dossier racine**, puis parcourez uniquement l’arborescence autorisée dans **Télécharger dans le dossier**.
3. Mettez le dossier voulu en surbrillance et cliquez sur **Sélectionner**. Vérifiez que son nom remplace **Dossier racine** près du champ URL.
4. Collez l’URL HTTPS directe du fichier. Revérifiez ensemble l’espace de travail actif et le dossier affiché, puis cliquez sur **Récupérer le fichier**.
5. Attendez **Téléchargement lancé** et notez le nom et le total d’octets de la ligne en attente. Vous pouvez fermer la page pendant la récupération côté serveur.
6. Après le passage à **Terminé**, ouvrez le dossier choisi et vérifiez la taille enregistrée en octets. Si le nom existait déjà, cherchez un suffixe numérique comme `report (2).pdf`.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Vue d’ensemble de Remote Downloads dans dosya, pour choisir le dossier d’un téléchargement à distance." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue d’ensemble de Remote Downloads dans dosya, pour choisir le dossier d’un téléchargement à distance. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Résultat attendu

Le fichier complet est enregistré dans le dossier fixé à l’envoi. Un fichier de même nom est conservé : le fichier importé reçoit un suffixe au lieu de devenir une nouvelle version. Les règles d’importation, le quota de stockage et les verrous de sauvegarde s’appliquent aussi à cette importation côté serveur.

Si le dossier a été déplacé, mis à la corbeille ou appartient à un autre espace de travail, choisissez une destination actuelle et créez une tâche. La destination d’une tâche existante ne peut plus changer après l’envoi.

## Guides associés

- [Téléchargez un fichier depuis une URL distante](/integrations/remote-download)
- [Comprenez les limites de stockage](/uploading/storage-usage)
