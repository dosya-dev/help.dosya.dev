---
{
  "articleId": "hc-desktop-problem-report",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un rapport de problème depuis l’application de bureau",
  "summary": "Connectez-vous pour signaler un problème de l’application de bureau. Ajoutez, au choix, un diagnostic, une capture d’écran ou la fin du journal, en contrôlant les données privées incluses.",
  "category": "desktop",
  "articleSlug": "desktop-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement à partir de apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts et apps/api/src/pages/api/support/tickets/index.ts. L’envoi en production n’a pas été testé et aucune demande d’assistance n’a été créée.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "rapport de problème de l’application de bureau",
    "cycle de vie de l’application de bureau",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 8,
  "sourceHash": "f643c1bf3f343af9fa49324296802ad925a1b81a500f72c2c25e8706bfd42b4c"
}
---
L’outil de signalement de l’application de bureau crée une demande d’assistance privée liée au compte connecté. Vous contrôlez trois contenus distincts : votre description, une capture facultative de la fenêtre active et un diagnostic ou un journal récent de l’application, également facultatifs.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" alt="Fenêtre « Report a bug » sur ordinateur : description, capture d’écran, journal récent, diagnostic et commande « Send report »." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez chaque pièce jointe sélectionnée et chaque ligne du diagnostic avant de créer la demande d’assistance. <a class="workflow-map-full" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Reproduisez le problème une fois. Notez le résultat attendu, le résultat obtenu et la suite d’étapes la plus courte qui le déclenche.
- Connectez-vous d’abord. Si vous êtes déconnecté, la fenêtre indique **Connectez-vous, puis sélectionnez de nouveau Aide → Signaler un problème. Votre rapport sera envoyé sous forme de ticket d’assistance associé à votre compte.**
- Retirez les mots de passe, clés de récupération, jetons API et contenus de fichiers personnels de la fenêtre visible et de votre description.
- Tout compte connecté peut envoyer un rapport, quel que soit son forfait. L’API autorise 5 nouvelles demandes par compte et par heure, et au maximum 10 demandes non fermées.

## Étapes

1. Ouvrez **Help → Report a problem**. La fenêtre s’intitule **Signaler un bug** et précise qu’elle crée une demande d’assistance à suivre sur le web.
2. Dans **Qu’est-ce qui n’a pas fonctionné ? Quel résultat attendiez-vous ?**, indiquez les étapes exactes et l’heure du problème. L’application de bureau limite le texte envoyé à 9 500 caractères, en deçà des 10 000 caractères autorisés par le serveur.
3. Vérifiez **Joindre une capture d’écran de cette fenêtre**. Cette option est activée par défaut. La fenêtre n’est capturée qu’à l’appui sur **Envoyer le rapport**. Décochez-la si du contenu privé est visible.
4. Laissez **Include the recent log (last 200 lines)** décoché, sauf si l’assistance en a besoin. La lecture se limite aux 64 Kio à la fin du journal, puis aux 200 dernières lignes. Le journal peut citer des noms provenant des dossiers synchronisés, notamment ceux des fichiers qu’ils contiennent.
5. Examinez **Diagnostics** et décochez **Inclure** si nécessaire. La fiche peut contenir la version de l’application, la distribution, l’architecture du processeur, la version du système, les paramètres régionaux, l’ID de l’espace de travail, le chemin de la page, la référence et le message d’erreur, ainsi qu’un bilan de synchronisation limité à des décomptes.
6. Sélectionnez **Envoyer le rapport**. Gardez la fenêtre ouverte pendant la lecture des données facultatives et l’envoi de la demande.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espace de travail dosya sur ordinateur pour vérifier le compte et l’espace actifs avant d’ouvrir « Report a bug »." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Vérifiez d’abord l’espace de travail actif pour que le rapport soit associé au bon contexte. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Ouvrir la capture d’écran en taille réelle</a>.</figcaption></figure>

## Confidentialité et limites de taille

Le diagnostic remplace les URL de fichiers et les chemins utilisateur courants de macOS, Linux et Windows par **<path>**, retire les paramètres de requête de la page et limite chaque chaîne à 300 caractères. Le panneau indique **Aucun contenu de vos fichiers n’est inclus.** Cela ne concerne que le diagnostic structuré. Une capture peut montrer le contenu visible des fichiers, et le journal facultatif peut citer des noms de fichiers.

La capture est envoyée en un seul JPEG nommé **window.jpg**. Si elle échoue ou dépasse 4 500 000 octets, le rapport est tout de même envoyé. dosya affiche **Capture d’écran omise** avec le motif. Le point de terminaison d’assistance accepte jusqu’à trois images de 5 Mio (5 × 1024 × 1024 octets) chacune au maximum, mais ce formulaire n’envoie que la capture de la fenêtre.

## Envoi et reprise

Une fois le rapport envoyé, la fenêtre se ferme et **Rapport envoyé** s’affiche. Le message inclut les huit premiers caractères de l’ID de la demande, si disponible, et précise que l’assistance répond à l’adresse e-mail du compte. Le rapport devient une demande d’assistance ouverte. Suivez-la ou fermez-la dans l’espace d’assistance web.

Si l’envoi échoue, la fenêtre reste ouverte et affiche **Impossible d’envoyer le rapport.** avec le motif reçu. Copiez votre description avant de redémarrer si vous devez la conserver. Après l’envoi, vous ne pouvez pas retirer le rapport depuis cette fenêtre. Fermez plutôt la demande ou ajoutez-y une correction sur le web.

## Résultat attendu

Une demande d’assistance signalant le problème est créée avec la description et les seules données facultatives restées activées. L’ID de l’espace de travail actif n’est joint que si l’utilisateur connecté en est encore membre. Vous recevez une référence de confirmation. Les réponses de l’assistance arrivent à l’adresse e-mail du compte.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Diagnostiquer la synchronisation](/desktop/sync-issues)
