---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "fr",
  "revision": 1,
  "title": "Préparer un rapport de problème sur ordinateur sans exposer de données sensibles",
  "summary": "Préparez une demande d’assistance pour dosya sur ordinateur en contrôlant la capture, les diagnostics, les noms de fichiers du journal récent, la longueur du texte et les données sensibles.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à l’aide de apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts et apps/desktop/src/main/bug-report.test.ts. Aucune demande n’a été envoyée au point de terminaison d’assistance de production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "ordinateur préparer rapport de problème sans données sensibles",
    "Diagnostics et informations de récupération sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
Le formulaire envoie une demande d’assistance authentifiée. La capture et les diagnostics sont activés par défaut. Le journal récent exige votre accord, car il peut révéler des noms de fichiers des dossiers synchronisés.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Quatre panneaux montrent l’ouverture de Report a bug, la description d’un problème reproductible, les Diagnostics activés et le choix d’inclure le journal récent contenant des noms de fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Décrivez le problème reproductible et vérifiez chaque source d’information avant d’envoyer la demande d’assistance liée à votre compte. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Connectez-vous d’abord. Sinon, la boîte de dialogue vous invite à vous connecter puis à rouvrir **Help > Report a Problem…**.
- Avant l’envoi, masquez tout contenu sensible dans la fenêtre : la capture est prise à l’envoi, sans aperçu.

## Étapes

1. Ouvrez **Help > Report a Problem…** ou appuyez sur `Cmd/Ctrl+Shift+B`. La boîte de dialogue **Signaler un bug** crée une demande d’assistance liée au compte.
2. Dans **Qu’est-ce qui n’a pas fonctionné ? Quel résultat attendiez-vous ?**, indiquez les étapes minimales de reproduction, les résultats attendu et obtenu, et l’heure approximative. Sans texte, **Envoyer** reste désactivé.
3. Vérifiez l’option **Joindre une capture d’écran de cette fenêtre**, activée par défaut. Masquez les noms ou contenus sans rapport : la capture n’est prise qu’après un clic sur **Envoyer**.
4. Examinez les lignes **Diagnostics** activées : **Appli**, **Système**, **Espace**, **Page**, **Référence d’erreur**, **Erreur** et **Synchronisation** s’affichent si des valeurs existent. Décochez **Inclure** si ce contexte est inutile.
5. Laissez **Include the recent log (last 200 lines)** désactivé, sauf si l’assistance en a besoin. La lecture est limitée aux 64 Kio de fin du journal. Ces lignes peuvent contenir des noms de fichiers synchronisés.
6. Sélectionnez **Envoyer**. Votre texte et le journal facultatif sont limités à 9 500 caractères au total. Si la capture dépasse 4 500 000 octets ou échoue, elle est omise, mais la demande est tout de même envoyée.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue de l’activité de synchronisation sur ordinateur pour relever uniquement les heures et erreurs utiles à un rapport sans données sensibles." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Avant d’ouvrir le formulaire, recueillez les étapes strictement nécessaires pour reproduire le problème et les heures utiles. Évitez les détails sur des fichiers sans rapport avec le problème. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Après l’envoi, **Rapport envoyé** indique que les réponses iront à l’adresse e-mail du compte et affiche, si disponibles, les huit premiers caractères de l’identifiant de la demande. **Capture d’écran omise** précise si la capture a échoué ou si l’image était trop volumineuse.

Si **Impossible d’envoyer le rapport.** s’affiche, gardez la boîte de dialogue ouverte, lisez la description de l’erreur et réessayez plus tard. Les chemins usuels des dossiers personnels sont masqués dans les diagnostics, sans garantie de supprimer tous les secrets du texte, des captures ou des journaux.

## Guides associés

- [Dépanner la synchronisation sur ordinateur](/desktop/sync-issues)
- [Créer un rapport de problème sur ordinateur](/desktop/desktop-problem-report)
