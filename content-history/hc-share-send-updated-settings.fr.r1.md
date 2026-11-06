---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un lien de partage après modification des paramètres",
  "summary": "Modifiez un lien actif dans l’application mobile dosya sans changer l’URL, retestez les règles d’accès et indiquez aux destinataires ce qui s’applique désormais.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts, apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "envoyer les paramètres de partage modifiés",
    "cycle d’envoi d’un lien de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
L’application mobile actuelle modifie un partage actif sur place, contrairement à la page Partagé du web. L’enregistrement conserve l’URL et remplace les paramètres choisis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Quatre étapes : ouvrir Modifier ce lien, régler les contrôles mobiles, comprendre l’effacement des invités et tester l’URL inchangée dans une session vierge." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Enregistrez les changements permis sur le jeton existant, tenez compte des limites de modification de la liste d’invités sur mobile et des autorisations de 30 minutes, puis testez les règles dans un navigateur vierge. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans l’application mobile dosya, ouvrez **Partages** → **Partagés par moi**, sélectionnez le lien actif, choisissez **Modifier**, puis ouvrez **Modifier ce lien**. Le volet précise **L’adresse du lien reste la même. Les changements s’appliquent dès l’enregistrement.**
2. Modifiez seulement les paramètres voulus : **Expire**, **Mot de passe**, **Lecture seule sans téléchargement**, **Qui peut l’ouvrir** ou **Limite de téléchargements**. Cet éditeur ne permet pas d’ajouter ni de retirer des adresses invitées.
3. Un nouveau mot de passe exige au moins 8 caractères. Laissez le champ vide pour conserver l’ancien. Sa désactivation est refusée si la politique de l’espace de travail l’impose ou si le verrouillage complet s’applique encore.
4. Pour restreindre l’accès, la liste d’invités doit déjà contenir une adresse. Rendre le lien public efface cette liste : le mobile ne peut alors plus le restreindre. Créez un nouveau lien restreint par e-mail si nécessaire. La limite de téléchargement doit être au moins égale au nombre de téléchargements déjà effectués, sans dépasser 10 000.
5. Choisissez **Enregistrer**. Le jeton reste actif. Changer le mot de passe réinitialise sa limitation d’échecs de déverrouillage ; rendre l’accès public efface les anciens invités.
6. Ouvrez l’URL existante en nouvelle fenêtre privée et testez contrôles et téléchargements, puis informez les destinataires. Un navigateur muni d’une ancienne autorisation de destinataire ou de mot de passe peut garder l’accès jusqu’à 30 minutes, car le jeton ne change pas. Testez les règles actuelles dans une session vierge.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmation de création du partage avec l’URL conservée lors de modifications ultérieures des paramètres sur mobile." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Continuez d’utiliser la même URL après **Enregistrer**. Seuls ses paramètres d’accès appliqués changent. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

L’URL existante applique les paramètres enregistrés aux nouvelles sessions et conserve ses statistiques. Les navigateurs déjà autorisés peuvent garder leur accès destinataire ou par mot de passe lié au jeton jusqu’à 30 minutes.

**L’application web propose copie, statistiques et révocation, sans éditeur de paramètres de partage.**
**Un lien révoqué l’est définitivement : aucune modification ne peut le réactiver.**

## Guides associés

- [Créer un lien](/sharing/create-link)
- [Auditer l’envoi](/sharing/audit-delivery)