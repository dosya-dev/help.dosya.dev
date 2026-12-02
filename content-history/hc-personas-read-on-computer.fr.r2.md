---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "fr",
  "revision": 2,
  "title": "Lire les photos pour Personas sur un ordinateur",
  "summary": "Comparez l’application de bureau et le navigateur pour la lecture Personas, laissez-la tourner, suspendez un appareil et voyez comment vos appareils partagent les photos déjà lues.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json et apps/mobile/src/i18n/messages/en.json. La vitesse de lecture, le comportement avec la fenêtre de bureau réduite ou fermée dans la zone de notification, et le partage des photos lues entre de vrais appareils n’ont pas été testés.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas application de bureau",
    "Personas navigateur",
    "vitesse de lecture Personas",
    "suspendre Personas",
    "Personas plusieurs appareils",
    "lire les photos sur l’ordinateur"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
Personas peut lire vos photos dans l’application de bureau dosya ou dans un navigateur, sur app.dosya.dev. Dans les deux cas, la lecture se fait sur votre ordinateur, mais la vitesse et le moment où elle s’arrête ne sont pas les mêmes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Quatre volets : ouvrir Personas sur un ordinateur, lancer la lecture, garder l’application ou l’onglet ouvert, puis suivre la progression." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’application de bureau continue de lire tant qu’elle est ouverte. Un navigateur ne lit que lorsque l’onglet dosya est visible. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisir où lire

**Application de bureau.** C’est l’option la plus rapide. Si le processeur a des cœurs libres, l’application traite plusieurs photos en parallèle. Elle continue tant qu’elle est ouverte, même si sa fenêtre n’est pas visible. L’application mobile le dit aussi sur son premier écran : **Lecture plus rapide avec l’application de bureau.**

**Navigateur.** La lecture n’avance que lorsque l’onglet dosya est visible. Si vous passez à un autre onglet ou réduisez la fenêtre, elle s’arrête, puis reprend quand vous revenez. Dans le navigateur d’un téléphone ou d’une tablette, la lecture traite une photo à la fois pour économiser la mémoire.

**Application mobile.** Votre téléphone peut aussi lire, y compris en arrière-plan. Consultez [Lire les photos pour Personas sur votre téléphone](/files/personas-read-on-phone).

Inutile d’en choisir un seul. Les photos lues par l’un de vos appareils sont enregistrées dans votre index de personnes chiffré, et vos autres appareils ne les relisent pas.

## Étapes : lire dans l’application de bureau

1. Installez l’application et connectez-vous. Consultez [Installer l’application de bureau et s’y connecter](/desktop/install-and-sign-in).
2. Sélectionnez l’espace de travail, puis ouvrez **Personas** dans la barre latérale, sous Fichiers. S’il est absent, mettez l’application à jour.
3. Sélectionnez **Lancer la lecture sur cet appareil**, puis configurez ou déverrouillez Vault si nécessaire.
4. Laissez l’application ouverte. La carte de progression compte les photos lues sur cet appareil.

## Étapes : lire dans un navigateur

1. Ouvrez app.dosya.dev dans un navigateur récent et sélectionnez l’espace de travail.
2. Ouvrez **Personas** dans la barre latérale Fichiers et sélectionnez **Lancer la lecture sur cet appareil**.
3. Laissez l’onglet dosya affiché pendant la lecture. À la première utilisation, le navigateur télécharge environ 35 Mo de fichiers utiles à la lecture des visages.

Si la carte indique **Ce navigateur ne peut pas lire les photos. Vos autres appareils, si.**, il manque à ce navigateur un élément nécessaire à la lecture. Mettez-le à jour, essayez un autre navigateur ou lisez plutôt dans l’application de bureau.

## Suspendre un appareil

- Sélectionnez **Suspendre** sur la carte de progression, puis **Reprendre** pour relancer la lecture.
- Ou ouvrez **Paramètres Personas** et activez ou désactivez **Lire sur cet appareil**.

La suspension ne concerne que cet ordinateur. Votre téléphone et vos autres ordinateurs continuent selon leurs propres paramètres.

## Résultat attendu

Le compteur de la carte de progression augmente tant que l’application de bureau est ouverte ou l’onglet visible. Les photos les plus récentes passent en premier. Une personne apparaît sur chaque appareil où vous êtes connecté dès que son visage a été trouvé sur au moins 3 photos.

## Guides associés

- [Trouver et nommer des personnes avec Personas](/files/personas)
- [Lire les photos pour Personas sur votre téléphone](/files/personas-read-on-phone)
- [Corriger Personas quand les photos ne sont pas lues](/files/personas-not-reading)
- [Installer l’application de bureau et s’y connecter](/desktop/install-and-sign-in)
