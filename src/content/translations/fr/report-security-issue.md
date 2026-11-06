---
{
  "articleId": "hc-report-security-issue",
  "locale": "fr",
  "revision": 1,
  "title": "Signaler une vulnérabilité de sécurité sans risque",
  "summary": "Signalez une vulnérabilité reproductible via le formulaire de prime aux bogues dosya, préservez les données d’autrui et distinguez recherche de sécurité, abus et assistance.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revue locale le 2026-10-15 de src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro, ainsi que des champs et du traitement du formulaire actuel. Aucune recherche active de vulnérabilité ni soumission externe effectuée.",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "signaler une vulnérabilité de sécurité",
    "prime aux bogues dosya",
    "divulgation responsable",
    "problème de sécurité",
    "signalement de vulnérabilité",
    "fichier security.txt"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
Pour une vulnérabilité du produit, utilisez le **formulaire de prime aux bogues** sur [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/), canal de soumission avec les champs nécessaires au triage. **security@dosya.dev** reçoit les questions sur le programme, pas les signalements de vulnérabilité.

Testez uniquement avec **votre propre compte**, vos espaces de travail, fichiers et données. Arrêtez-vous dès la preuve minimale du problème obtenue. N’accédez pas au contenu d’autrui, ne le modifiez, téléchargez ou supprimez pas ; évitez analyses destructrices ou à fort volume.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Schéma de signalement sûr, de la reproduction limitée au formulaire puis à l’objectif de triage en quatorze jours." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recueillez la preuve minimale sans risque, choisissez composant et gravité, puis soumettez une description reproductible via le formulaire dédié. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : envoyez un signalement utile

1. Reproduisez le problème avec un élément de test dédié dans votre compte, puis arrêtez dès que l’impact sur la sécurité est clair.
2. Relevez URL ou composant, rôle du compte, plateforme, version de l’application, heure, prérequis et séquence exacte de reproduction.
3. Retirez secrets, cookies de session, clés API, données personnelles et contenus de fichiers sans rapport des sorties console, traces et captures.
4. Ouvrez [le formulaire de prime aux bogues](https://dosya.dev/bug-bounty/), renseignez **Your name** et **Email**, puis choisissez **Severity** et **Affected asset**.
5. Collez étapes, impact et preuve sûre. **Ne joignez pas de fichiers** ; liez une vidéo ou un compte rendu dont vous contrôlez l’accès si une preuve visuelle est nécessaire.
6. Envoyez une fois, gardez une copie et accordez les **14 jours** annoncés pour accusé de réception et décision de triage, sauf problème critique activement exploitable.

## Informations à inclure

Un bon signalement nomme la surface vulnérable et ce qu’un attaquant peut obtenir. Décrivez comportement sûr attendu et résultat réel. Pour une requête, fournissez requête et réponse expurgées, méthode et statut HTTP, et précisez quels identifiants appartiennent au compte de test.

Choisissez le composant le plus proche : **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal** ou **SDK / public repositories**. Choisissez Critical, High, Medium ou Low selon l’impact démontré, pas une chaîne hypothétique.

L’objectif est un accusé de réception et un triage sous 14 jours : accepté avec un niveau de gravité, doublon ou hors périmètre avec motif. Les cas acceptés passent à la discussion de la récompense et de la correction. Le délai de divulgation par défaut est **90 jours** ; coordonnez la publication avec l’équipe sécurité.

## Choisissez un autre canal si nécessaire

- Signalez les contenus partagés illégaux ou nuisibles via [dosya.dev/report-abuse](https://dosya.dev/report-abuse/), plutôt que `/bug-bounty`.
- Adressez à l’assistance les problèmes de connexion, facturation, importation ou récupération de fichiers sans vulnérabilité.
- En cas d’activité suspecte sur votre compte, sécurisez-le et gardez les preuves de session pendant l’enquête.
- Utilisez security@dosya.dev pour toute question de périmètre ou de programme avant de tester une cible incertaine.

## Résultat attendu

L’équipe sécurité reçoit un signalement expurgé et reproductible via le bon formulaire, avec des preuves limitées suffisantes pour évaluer l’impact sans exposer autrui ni déstabiliser le service.

## Limites de la recherche

Évitez ingénierie sociale, déni de service, bourrage d’identifiants, trafic automatisé affectant la disponibilité et conservation de données au-delà du test. Supprimez les données de test après validation. Si des informations d’autrui apparaissent, arrêtez sans les copier et décrivez cette limite dans le signalement.

## Guides associés

- [Préparer une demande d’assistance confidentielle](/troubleshooting/contact-support-safely)
- [Partager des diagnostics sans risque](/troubleshooting/support-privacy)
- [Réagir à une activité suspecte sur le compte](/account/suspicious-activity)
- [Comprendre le chiffrement au repos et en transit](/account/encryption-at-rest)


