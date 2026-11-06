---
{
  "articleId": "hc-appearance-theme",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir une apparence claire ou sombre",
  "summary": "Passez en mode clair, sombre ou système, choisissez parmi huit thèmes, vérifiez la synchronisation du compte et rétablissez l’apparence si son enregistrement échoue sur cet appareil.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14 : apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts et apps/api/src/pages/api/me/appearance.ts. Aucun profil de production n’a été modifié. L’inspection n’a appliqué aucun thème utilisateur persistant.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "thème clair",
    "thème sombre",
    "apparence",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
L’apparence est une préférence du compte : un **Thème** de couleurs et un **Mode**. Les modes sont **Clair**, **Sombre** et **Système**. Le mode système suit le réglage clair/sombre de l’appareil. Ce choix modifie l’interface de dosya, jamais le contenu des fichiers, le style des liens de partage ni l’affichage des destinataires.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Processus de réglage de l’apparence : mode, thème, aperçu immédiat, enregistrement dans le compte et vérification après rechargement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez séparément un mode et une palette, puis rechargez la page pour distinguer un choix enregistré dans le compte d’un aperçu local. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choix disponibles

La page complète **Apparence** propose huit thèmes : **Par défaut**, **Mono**, **Claude**, **Ambre**, **Océan**, **Chewing-gum**, **Vercel** et **Néo-brutalisme**. Chacun fonctionne avec les trois modes. Si la préférence est nouvelle ou non valide, le thème **Par défaut** et le mode **Système** sont utilisés.

Le menu de l’avatar contient une ligne compacte **Apparence** avec seulement les boutons radio **Mode clair** et **Mode sombre**. Ils laissent le menu ouvert et conservent le thème de couleurs choisi. Ouvrez la page **Apparence** accessible depuis ce menu pour choisir **Système** ou une autre palette.

## Étapes

1. Ouvrez le menu du compte et choisissez **Apparence**, ou accédez directement à `/profile/appearance`.
2. Sous **Mode**, sélectionnez **Clair**, **Sombre** ou **Système**.
3. Sous **Thème**, choisissez l’un des huit échantillons nommés.
4. Examinez la navigation, les fichiers, un formulaire de paramètres, les indicateurs de l’élément actif, les couleurs d’état et vos aperçus de code ou de documents habituels.
5. Rechargez la page. Le mode et le thème appliqués doivent être rétablis depuis le profil du compte.
6. Connectez-vous dans un autre navigateur ou sur un autre appareil compatible et vérifiez que la préférence du compte y est synchronisée.

La page affiche chaque changement aussitôt, l’enregistre dans le stockage local et envoie le thème et le mode à l’API du compte. Aucun forfait ni aucune autorisation d’espace de travail ne sont requis. Chaque choix est réversible et ne modifie pas les fichiers stockés.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Panneau du profil permettant de vérifier à quel compte s’applique la préférence d’apparence enregistrée dans dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La palette et le mode enregistrés suivent cette identité utilisateur lorsqu’une autre session charge le profil du compte. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Enregistrement, animations et rétablissement

Si l’enregistrement est refusé, la page complète d’apparence rétablit le mode et la palette précédents et affiche **Couldn’t save**, puis l’erreur du serveur ou « Votre thème n’a pas pu être enregistré. » Rétablissez la connexion, faites un choix et rechargez avant de tester un autre appareil.

Le sélecteur clair/sombre du menu de l’avatar agit aussitôt localement et lance l’enregistrement dans le compte en arrière-plan. Ce raccourci n’en indique pas le résultat. Rechargez la page pour vérifier que le choix a bien été conservé.

Les navigateurs compatibles accompagnent les changements de thème demandés par l’utilisateur d’un bref balayage visuel. dosya omet cette transition si l’appareil indique **prefers-reduced-motion: reduce** ou si le navigateur ne prend pas en charge l’API View Transitions. Le mode système suit les changements de mode du système d’exploitation tant que l’application reste ouverte.

Si une palette rend un contrôle peu lisible, choisissez **Par défaut** et le mode le plus lisible dans votre environnement. L’apparence ne modifie ni les autorisations, ni le stockage, ni les importations, ni les liens, ni la réception des notifications.

## Résultat attendu

La palette et le mode choisis s’appliquent aussitôt, restent après rechargement si l’enregistrement réussit et se synchronisent à l’ouverture d’une autre session compatible du même compte. Le mode système suit celui de l’appareil. Un mode clair ou sombre choisi explicitement reste fixe.

## Guides associés

- [Modifier les paramètres du profil](/account/profile-settings)
- [Naviguer dans l’application web](/account/navigate-web-app)
