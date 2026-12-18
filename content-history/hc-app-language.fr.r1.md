---
{
  "articleId": "hc-app-language",
  "locale": "fr",
  "revision": 1,
  "title": "Changer la langue de dosya",
  "summary": "Choisissez l’une des 40 langues de dosya sur le web, dans l’application de bureau et dans l’application mobile, et comprenez pourquoi chaque appareil garde son propre choix.",
  "category": "account",
  "articleSlug": "language",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/{language-field,language-menu}.tsx, apps/web/src/components/layout/{dashboard-topbar,profile-menu}.tsx, apps/web/src/lib/{i18n.tsx,locale-store.ts,account-locale-sync.ts}, apps/web/src/i18n/locales.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/components/{LanguageSwitch,layout/TitleBar,layout/Sidebar}.tsx, apps/desktop/src/main/{i18n,locale-store}.ts, apps/mobile/app/language.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/i18n/{locales.ts,restart-prompt.tsx}, apps/mobile/src/lib/locale-store.ts, apps/api/src/lib/notifications/i18n/locales.ts, apps/help/src/lib/locales.ts et les catalogues en.json. La qualité de traduction de chaque langue et le comportement de l’application de bureau pour les langues écrites de droite à gauche n’ont pas été vérifiés.",
  "related": [
    "hc-appearance-theme",
    "hc-profile-settings",
    "hc-notification-preferences",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "changer de langue",
    "langue de l’application",
    "dosya dans une autre langue",
    "passer à une autre langue",
    "paramètre de langue",
    "langue de l’appareil",
    "langue de droite à gauche",
    "langue du centre d’aide"
  ],
  "sourceRevision": 1,
  "sourceHash": "85299f8afd16878d259d8d722e033f59c2070c303917b3c83122c6a2589e71a0"
}
---
dosya est disponible en 40 langues sur le web, dans l’application de bureau et dans l’application mobile. La langue est un réglage propre à chaque appareil, pas à votre compte : vous pouvez donc utiliser l’anglais sur votre ordinateur de travail et une autre langue sur votre téléphone. Changer de langue ne modifie que les textes affichés. Vos fichiers, les noms de vos dossiers et vos liens partagés restent exactement les mêmes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/language-help-workflow-2026-12-18.webp" data-light-href="/screenshots/language-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/language-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/language-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/language-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Apparence, la liste Langue où chaque langue est écrite dans son propre alphabet, l’application qui change de langue et l’écran Langue du téléphone." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Chaque langue est listée sous son propre nom : vous trouvez la vôtre quelle que soit la langue affichée par l’application. <a class="workflow-map-full" href="/screenshots/language-help-workflow-2026-12-18.webp" data-light-href="/screenshots/language-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/language-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Langues proposées

English, Türkçe, Deutsch, Français, Français (Canada), Español, Español (Latinoamérica), Italiano, Polski, Português (Brasil), Português (Portugal), Nederlands, Svenska, Dansk, Norsk bokmål, Suomi, Čeština, Română, Magyar, Ελληνικά, Bahasa Indonesia, Tiếng Việt, العربية, עברית, فارسی, Български, Hrvatski, Slovenčina, Slovenščina, Eesti, Latviešu, Lietuvių, Українська, Српски, Русский, 简体中文, 繁體中文, 한국어, ไทย et 日本語.

L’arabe, l’hébreu et le persan s’écrivent de droite à gauche, et la mise en page s’inverse en conséquence.

## Où trouver le réglage

- **Web :** ouvrez le menu du compte, choisissez **Apparence**, puis utilisez le champ **Langue**. Le petit bouton de langue de la barre supérieure, qui affiche un code comme FR, ouvre la même liste. Le choix est **Enregistré sur ce navigateur uniquement**, et un nouveau navigateur démarre en anglais.
- **Application de bureau :** sélectionnez votre nom en bas de la barre latérale, ouvrez l’onglet **Apparence** et utilisez **Langue**. Le bouton de langue de la barre de titre fonctionne aussi. Le choix est conservé sur cet ordinateur.
- **Application mobile :** ouvrez **Paramètres**, puis **Langue** sous **Préférences**. La première option, **Langue de l’appareil**, suit la langue de votre téléphone. Le choix est **Enregistré uniquement sur cet appareil.**

## Étapes

1. Ouvrez le réglage de langue sur l’appareil à modifier, comme décrit ci-dessus.
2. Faites défiler la liste et trouvez votre langue sous son propre nom.
3. Sélectionnez-la. L’application change de langue sans vous déconnecter.
4. Sur un téléphone, si la nouvelle langue s’écrit dans l’autre sens, lisez le message **Redémarrer dosya.dev ?** et sélectionnez **Redémarrer**.
5. Parcourez quelques écrans, comme Fichiers et le menu du compte, pour confirmer la nouvelle langue.
6. Recommencez sur chaque autre navigateur, ordinateur ou téléphone où vous utilisez dosya.

## Notifications et centre d’aide

Quand vous changez de langue dans l’une des applications, nous l’enregistrons aussi sur votre compte, pour que les notifications que nous vous envoyons soient dans la même langue.

Le centre d’aide a son propre menu de langue en haut de chaque page. Il propose English, Türkçe, Deutsch, Français, Español, Português (Brasil), 日本語 et Italiano, et il ne suit pas le réglage de l’application.

## Résultat attendu

Les menus, boutons et messages s’affichent dans la langue choisie, et la conservent la prochaine fois que vous ouvrez dosya sur cet appareil. Les autres appareils gardent leur propre langue jusqu’à ce que vous la changiez aussi. Pour le mode clair ou sombre, consultez [Choisir une apparence claire ou sombre](/account/appearance).

## Guides associés

- [Choisir une apparence claire ou sombre](/account/appearance)
- [Modifier votre profil et les paramètres du compte](/account/profile-settings)
- [Définir vos préférences de notification](/account/notification-preferences)
- [Se repérer dans l’application web](/account/navigate-web-app)
