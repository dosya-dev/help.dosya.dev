---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "fr",
  "revision": 1,
  "title": "Signaler un problème d’accès à un lien de partage",
  "summary": "Relevez l’état exact de la page sans secrets, contactez l’expéditeur ou dosya et utilisez le formulaire d’abus prérempli sans exposer mots de passe ni codes.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. Correction ciblée vérifiée le 2026-10-23 dans src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts et apps/api/src/lib/share/apply-update.ts. Diffusion ZIP des lots et reprise après erreur réseau alignées : une réponse absente ne prouve pas que la requête n’a pas été traitée, et changer le mot de passe ne réinitialise pas la limite indépendante par jeton et IP. La date de revue complète et les captures gardent leur portée initiale. Aucune action destinataire en production.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "signaler un problème de partage reçu",
    "accès du destinataire au lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Signalez le titre affiché, l’heure, le navigateur et l’URL sans inclure de secrets. La page publique propose **Contact** et un formulaire **Report abuse** prérempli avec le lien actuel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Quatre étapes : relever l’erreur sans secrets, réessayer en cas d’erreur passagère, choisir Contact et utiliser Report abuse pour un contenu nuisible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conservez le contexte exact sans secrets et transmettez-le par le bon canal, sans exposer mot de passe, code e-mail ou URL publique au porteur. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Copiez le titre et la description exacts de l’erreur, l’heure avec fuseau, l’appareil, la version du navigateur et précisez si l’erreur précède ou suit la vérification de l’adresse e-mail ou du mot de passe.
2. Notez l’URL entière en privé pour l’expéditeur ou l’assistance dosya. Ne la publiez pas : tout détenteur d’une URL publique au porteur peut potentiellement ouvrir le contenu.
3. Vérifiez la connexion, puis réessayez une fois pour **Could not reach the server. Try again.**, **Could not load that folder.** ou **Something went wrong**. Une réponse absente ne prouve pas que la requête n’a pas été traitée. Évitez les envois répétés de mot de passe ou de code. Relevez les états bloquants comme **Link expired**, **Link revoked**, **File deleted** et **Region restricted**, sans multiplier les essais.
4. Contactez d’abord l’expéditeur pour un lien expiré ou révoqué, une mauvaise adresse invitée, un mot de passe, la lecture seule, une limite de téléchargement atteinte ou une source supprimée. Seul le propriétaire peut modifier ces conditions.
5. Pour un problème du service dosya, choisissez **Contact** en bas de la page. Incluez le contexte sans secrets de l’étape 1, jamais le mot de passe ni le code e-mail à six chiffres.
6. Pour un contenu nuisible ou non autorisé, choisissez **Report abuse**. Le formulaire s’ouvre avec l’URL préremplie. Vérifiez-la, ajoutez la description demandée et envoyez via cette page.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Contrôle d’accès du destinataire où relever l’erreur exacte de mot de passe ou de vérification avant de contacter l’expéditeur." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Relevez le titre et le message affichés, pas le mot de passe ni le code à six chiffres saisi dans le contrôle. <a href="/screenshots/password-recipient-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’expéditeur ou dosya reçoit l’état exact nécessaire à l’examen du problème, sans mot de passe ni code à usage unique dans le signalement.

**Copy link** permet de copier l’URL pour un signalement privé, mais la transmettre peut élargir l’accès à un lien public.
**Une capture peut révéler noms de fichiers, identité visuelle ou adresse e-mail du destinataire : masquez les détails inutiles.**

## Guides associés

- [Ouvrir un lien indisponible](/sharing/unavailable-link)
- [Vérifier l’identité du destinataire](/sharing/share-recipient-verification)