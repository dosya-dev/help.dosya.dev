---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "fr",
  "revision": 1,
  "title": "Protéger une galerie Lightroom par mot de passe",
  "summary": "Définissez un mot de passe d’au moins huit caractères sans les espaces aux extrémités, vérifiez son application immédiate à la galerie Lightroom et les règles de l’espace de travail.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts le 14/10/2026. Aucun comportement en production testé ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "mot de passe de galerie Lightroom",
    "options de galerie Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
Le mot de passe de galerie protège le lien client existant. Lightroom retire les espaces au début et à la fin avant de comparer les deux saisies et de vérifier la longueur minimale ; le mot de passe enregistré doit ensuite contenir au moins huit caractères.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Processus de protection d’une galerie Lightroom par mot de passe : ouvrez Edit Gallery et repérez les commandes du mot de passe. Corrigez les saisies trop courtes ou différentes : au moins huit caractères après retrait des espaces aux extrémités. Testez le mot de passe en privé, sans session en cache. Partagez le secret séparément et vérifiez sa suppression dans une nouvelle session." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Ouvrez Edit Gallery pour la collection, repérez les commandes du mot de passe » à « Partagez le secret séparément et vérifiez sa suppression dans une nouvelle session ». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Faites un clic droit sur la collection publiée dosya visée, choisissez **Edit Gallery** et repérez la ligne **Password** dans **dosya gallery**.
2. Choisissez **Set password...**. Saisissez la même valeur dans **Password:** et **Confirm:** : au moins huit caractères, hors espaces au début et à la fin.
3. Corrigez `The password needs at least 8 characters.` ou `The two passwords do not match.` avant de revenir à la boîte de dialogue de la collection.
4. Vérifiez l’état `Password set. Applied right away when you save (or on the first publish).`, puis enregistrez les modifications dans **Edit Gallery**.
5. Ouvrez la galerie en navigation privée et saisissez le mot de passe sans espaces aux extrémités. Une session déjà authentifiée peut masquer la demande : une session vierge est le test décisif.
6. Partagez le mot de passe par un canal distinct. Pour le retirer ensuite, choisissez **Remove password**, enregistrez, puis vérifiez l’état et testez une nouvelle session privée.

**Gestion du secret.** Le mot de passe en clair en attente est dans le gestionnaire de mots de passe de Lightroom ; les paramètres de collection gardent une référence et un numéro de série non secrets. Après acceptation par dosya, le module marque ce numéro comme appliqué et efface le mot de passe en attente.

**Règles de l’espace de travail.** Si les mots de passe de partage sont imposés, leur suppression est refusée avec `This workspace requires a password on all share links`. Une mise à jour refusée affiche `Gallery settings were not updated: ...` ; la protection précédente continue de s’appliquer.

## Résultat attendu

Une nouvelle session privée ne peut ouvrir la galerie sans le mot de passe accepté. Le même lien s’ouvre après une saisie correcte et Lightroom ne garde plus de valeur en attente après application.

## Guides associés

- [Publier une galerie Lightroom](/integrations/lightroom-publish-gallery)
- [Protéger un partage par mot de passe](/sharing/password-link)