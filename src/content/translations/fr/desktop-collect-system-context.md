---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "fr",
  "revision": 1,
  "title": "Relever la version de l’application de bureau et les informations système",
  "summary": "Relevez la version de dosya, le canal, le système, l’espace de travail, le résumé de synchronisation, la référence d’erreur et l’heure de l’incident, sans données privées superflues.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale à partir de apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts et apps/desktop/src/renderer/lib/bug-report.ts. Aucun rapport n’a été transmis au service d’assistance de production.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "application de bureau collecte informations système",
    "Diagnostic et récupération de l’application de bureau",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Un relevé d’incident utile identifie la compilation et la machine sans copier le contenu des fichiers. **À propos de dosya** fournit un résumé réutilisable du client. Le diagnostic du signalement ajoute le nom du système d’exploitation, la version du noyau, l’identifiant de l’espace de travail, la page et l’erreur enregistrée.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Quatre volets : informations de la rubrique About dosya, utilisation de Copy Details, examen de Diagnostics et retrait du contexte inutile avant le partage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Combinez les informations stables de la rubrique À propos avec le diagnostic de l’incident. Retirez ensuite les données du compte ou les secrets que le remplacement automatique des chemins ne garantit pas de supprimer. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Gardez le compte concerné connecté et l’espace de travail correspondant sélectionné.
- Reproduisez le problème une fois si cela ne risque pas d’écraser des données, puis notez aussitôt l’heure locale.

## Étapes

1. Ouvrez **À propos de dosya** et relevez `Version`, **Canal**, **Système** et **Moteur**. **Système** indique le nom usuel du système d’exploitation, la version du noyau et l’architecture.
2. Choisissez **Copier les détails** et attendez que le bouton affiche **Copié**. La confirmation dure 1,5 seconde. Le bloc copié inclut aussi le contexte du compte et de la synchronisation, si disponible.
3. Ouvrez **Help > Report a Problem…** ou appuyez sur `Cmd/Ctrl+Shift+B`. N’envoyez rien avant d’examiner la carte Diagnostics.
4. Relevez les lignes présentes : **Appli**, **Système**, **Espace**, **Page**, **Référence d’erreur**, **Erreur** et **Synchronisation**. La valeur **Système** du diagnostic inclut le nom usuel du système d’exploitation et la version du noyau.
5. Ajoutez l’heure de l’incident et l’action exacte qui l’a précédé. Le diagnostic stocke `captured_at` en secondes Unix, mais la carte ne remplace pas votre chronologie de l’incident.
6. Copiez uniquement le contexte nécessaire dans la conversation avec l’assistance. Les chemins courants du dossier personnel sont remplacés par `<path>` et chaque chaîne du diagnostic est limitée à 300 caractères. La suppression de tout autre secret n’est toutefois pas garantie.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue de l’activité de synchronisation sur ordinateur pour relever l’heure et le contexte de synchronisation du problème signalé." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Utilisez l’état de synchronisation visible et l’heure locale de l’incident pour situer les informations copiées depuis la rubrique À propos et le diagnostic. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le relevé sépare les informations sur la compilation de celles sur l’incident : la rubrique À propos indique le client installé et son canal. Le diagnostic fournit le système, l’identifiant de l’espace de travail actif, la route, le résumé de synchronisation et l’erreur enregistrée.

Si une ligne manque, ne l’inventez pas. **Espace** exige un espace de travail actif. Les champs d’erreur n’apparaissent que si la boîte de dialogue a été ouverte avec le contexte d’erreur correspondant.

## Guides associés

- [Dépanner la synchronisation sur ordinateur](/desktop/sync-issues)
- [Créer un rapport de problème sur ordinateur](/desktop/desktop-problem-report)
