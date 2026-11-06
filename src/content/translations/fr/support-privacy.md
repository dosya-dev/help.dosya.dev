---
{
  "articleId": "hc-support-privacy",
  "locale": "fr",
  "revision": 1,
  "title": "Partager des diagnostics avec l’assistance dosya sans risque",
  "summary": "Préparez les étapes de reproduction, horodatages, détails du client, identifiants, journaux et captures expurgés sans révéler identifiants secrets, liens privés ou contenu des fichiers.",
  "category": "troubleshooting",
  "articleSlug": "support-privacy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné le 2026-10-14 dans apps/web/src/pages/support.tsx ; apps/web/src/pages/support-ticket.tsx ; apps/web/src/components/support/attach-images.tsx ; apps/web/src/components/support/report-problem-dialog.tsx ; apps/api/src/pages/api/support/tickets/index.ts ; apps/api/src/pages/api/support/tickets/[id]/reply.ts ; apps/api/src/lib/support.ts ; apps/help/src/content/articles/contact-support.md ; apps/help/src/content/articles/suspicious-activity.md. Aucune demande envoyée. Preuves locales uniquement ; aucune requête en production. Vérification ciblée du code le 2026-10-23 : attach-images.tsx utilise MAX_BYTES = 5 * 1024 * 1024 et ne refuse que les tailles supérieures. La limite inclusive de 5 Mio diffère du libellé « moins de 5 Mo » du formulaire. Date de revue globale initiale conservée.",
  "related": [
    "hc-contact-support",
    "hc-suspicious-activity",
    "hc-vault-recovery"
  ],
  "keywords": [
    "demande d’assistance sans risque",
    "expurger les journaux de diagnostic",
    "confidentialité de l’assistance dosya",
    "partager des erreurs sans risque"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cc59ea7aac74517f97d3482b72c4a09f0d2986fff3f9f5531c8fe89c4aa6182"
}
---
L’assistance a besoin de détails pour reproduire un échec et recouper les informations, pas de secret d’authentification ni de fichier privé entier. Centrez le signalement sur une action, un créneau horaire et les éléments minimaux montrant le résultat.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/support-privacy-workflow-map-2026-10-14.webp" alt="Processus sûr de signalement à l’assistance : reproduire une fois, noter heure et environnement, copier l’erreur exacte expurgée, recadrer les pièces jointes, chercher les secrets et garder l’ID de demande." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Horodatages recoupables et identifiants non secrets sont plus utiles que des journaux étendus ; vérifiez chaque champ et pièce jointe avant de créer la demande. <a class="workflow-map-full" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Consultez [status.dosya.dev](https://status.dosya.dev/) si plusieurs fonctions échouent. Ne reproduisez l’action qu’une fois et sans risque de doublon : paiement, invitation, suppression, importation, tâche de webhook, lien public ou message externe.

Notez :

- tâche, étapes dans l’ordre, résultat attendu et réel ;
- date, heure locale, fuseau et dernière réussite connue ;
- interface dosya et version : navigateur, mobile, ordinateur, CLI, API, S3, SFTP, WebDAV ou intégration ;
- système et version du client ou de l’environnement d’exécution ;
- nom/ID de l’espace de travail actif et ID non secret de la ressource, si sans risque ;
- erreur exacte, statut HTTP/SFTP, code de sortie CLI ou identifiant de requête, d’envoi ou de tâche ;
- caractère systématique ou non du problème et vérifications sûres déjà effectuées.

Utilisez un élément jetable si possible. Pour un fichier confidentiel, commencez par type, taille approximative, destination et résultat des règles, sans joindre la source.

## Retirez les secrets et moyens d’accès privés

N’incluez jamais mot de passe dosya, code de vérification e-mail, code d’authentification, code de récupération, cookie de session, jeton porteur, clé API, secret S3, secret de signature webhook, mot de passe du Vault/clé de récupération, numéro de carte/cryptogramme ni URL privée de partage ou de demande de fichiers.

Une URL de téléchargement signée, un code d’autorisation OAuth ou un jeton de lien privé donne accès sans ressembler à un mot de passe. Expurgez paramètres et fragments des URL. Retirez `Authorization`, `Cookie`, `X-Dosya-Signature` et les autres en-têtes d’identifiants des requêtes HTTP. Remplacez les secrets par des libellés tels que `[API KEY REDACTED]`, sans laisser visibles les premiers ou derniers caractères.

Si un identifiant secret a déjà été publié, remplacez-le ou révoquez-le immédiatement, puis indiquez à l’assistance son type et la date d’exposition. Modifier un message ultérieur ne garantit pas l’absence de copies hors de la conversation visible.

## Limitez les journaux et les captures

Gardez seulement les lignes entourant la requête échouée : erreur exacte, statut, opération, horodatage et ID non secret. Retirez exports d’environnement, en-têtes d’autorisation, noms d’utilisateurs locaux, chemins personnels, noms de fichiers sans rapport, e-mails et contenu des données/fichiers.

L’ajout de pièces jointes accepte les images PNG, JPEG, WebP et GIF : 5 Mio (5 242 880 octets) maximum par image, trois images par message. Le formulaire dit « moins de 5 Mo ». Recadrez l’image sur la commande et l’erreur avant importation. Vidéos d’écran, archives, documents et autres fichiers sources en échec sont refusés : décrivez-les et attendez un moyen de transfert privé approuvé.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Capture montrant des paramètres de sécurité propres à un espace de travail dosya, à recadrer et expurger avant de la joindre à une demande d’assistance." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Les paramètres de l’espace de travail peuvent révéler noms, règles et choix d’accès ; ne gardez que la commande utile et masquez les valeurs sans rapport. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Créez et relisez la demande privée

1. Dans l’application web connectée, ouvrez le menu du profil, puis **Obtenir de l’aide**.
2. Choisissez **Nouvelle demande** et la catégorie adaptée, par exemple **Problème technique**.
3. Nommez action et résultat dans l’objet, limité à 200 caractères.
4. Décrivez la reproduction et les preuves. La description est limitée à 10 000 caractères.
5. Joignez au plus trois images compatibles expurgées, de 5 Mio (5 242 880 octets) maximum chacune.
6. Relisez tout, y compris noms de fichiers et barres d’adresse visibles, puis choisissez **Créer une demande** une fois.

La conversation apparaît sous **Ouvert**. Ajoutez-y les preuves ultérieures pour regrouper dates et réponses ; ne créez pas de doublon pour demander des nouvelles. **Signaler un bogue** suit un parcours distinct de diagnostics structurés, à relire avant envoi. Utilisez **Nouvelle demande** pour une conversation d’assistance propre au compte.

## Exemples de diagnostics par interface

| Problème | Éléments utiles | À exclure |
| --- | --- | --- |
| Importation/téléchargement | Type, taille approximative en octets, espace/dossier, état, changement réseau, erreur exacte | Octets confidentiels d’origine, URL signée, cookies |
| Partage/demande | Étape création/ouverture/téléchargement, expiration, destinataire/navigateur, ID de demande/partage si sûr | Jeton public, mot de passe/code d’accès, données destinataire inutiles |
| MCP/OAuth | Client/version, URL serveur, étape de consentement, espace de travail, outil, réponse exacte non secrète | Jeton d’accès/renouvellement, code d’autorisation, texte exposé de fichier |
| API/S3/SFTP/CLI | Méthode/opération, version client, endpoint/port, statut/code, heure, ID de requête expurgé | Clé, secret, en-tête Authorization, chemin privé complet d’objet |
| Sauvegarde mobile | Plateforme/version, libellé Sauvegarde, périmètre autorisé, règle, espace, type/taille | Photos, liste complète de photothèque, identifiants de sauvegarde d’appareil |
| Facturation/compte | Forfait, date de facture, quatre derniers chiffres seulement sur demande, méthode de connexion, erreur | Numéro complet de carte, cryptogramme, mot de passe, valeurs 2FA/récupération |

## Résultat attendu

Cherchez `dos_`, `DOSYA`, `whsec_`, `Authorization`, `Cookie`, `token=`, `code=`, longues chaînes de paramètres, QR codes et URL privées dans le brouillon et les pièces jointes. Vérifiez fuseau horaire et opération précise en échec. Gardez la référence de demande obtenue.

Une réponse légitime de l’assistance n’exige ni mot de passe, ni code à deux facteurs, ni clé de récupération Vault, ni secret API/S3 complet. Ne fournissez pas ces données si elles sont demandées ; contestez cette demande via la conversation connectée existante et sécurisez tout identifiant secret déjà révélé.

## Guides associés

- [Contacter l’assistance](/troubleshooting/contact-support)
- [Réagir à une activité suspecte](/account/suspicious-activity)
- [Récupérer l’accès à Vault](/files/vault-recovery)
