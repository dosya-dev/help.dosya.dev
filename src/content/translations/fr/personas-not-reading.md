---
{
  "articleId": "hc-personas-not-reading",
  "locale": "fr",
  "revision": 2,
  "title": "Corriger Personas quand les photos ne sont pas lues",
  "summary": "Relancez la lecture Personas quand le nombre de photos stagne, qu’un navigateur ne peut pas lire, que Vault est verrouillé ou que des personnes et photos attendues manquent dans les groupes.",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-27, d’après apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/ports.ts, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/progress.ts, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/device/gate.ts, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, packages/personas-engine/src/group.ts et les catalogues en.json du web et du mobile. Aucun appareil bloqué, Vault verrouillé, dossier exclu ni synchronisation entre appareils n’a été reproduit.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personas ne fonctionne pas",
    "Personas bloqué",
    "Ce navigateur ne peut pas lire les photos",
    "Personas suspendu",
    "photos absentes de Personas",
    "Personas nouvel appareil"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
Personas lit les photos sur vos propres appareils : quand rien ne semble se passer, la cause se trouve presque toujours sur l’appareil devant vous. Commencez par la carte de progression en haut de la page Personas. Elle affiche le compteur de cet appareil et, sur un téléphone, ce que la lecture attend.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="Quatre volets : reprendre une carte en pause, ramener l’onglet du navigateur au premier plan, lire la raison d’attente d’un téléphone, puis vérifier Vault et les dossiers exclus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le plus souvent, la lecture bloque à cause d’une carte en pause, d’un onglet masqué ou d’un téléphone qui attend un chargeur ou le Wi-Fi. <a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## La carte indique que ce navigateur ou appareil ne peut pas lire les photos

Le message est **Ce navigateur ne peut pas lire les photos. Vos autres appareils, si.** dans un navigateur, ou **Cet appareil ne peut pas lire les photos. Vos autres appareils, si.** dans les applications.

1. Dans un navigateur, mettez-le à jour vers la dernière version ou essayez-en un autre. Les anciens navigateurs, et ceux dont certaines fonctions sont désactivées, ne permettent pas la lecture des visages.
2. Lisez plutôt sur un autre appareil. L’application de bureau est l’option la plus rapide. Consultez [Lire les photos pour Personas sur un ordinateur](/files/personas-read-on-computer).

Cet appareil peut quand même afficher et nommer les personnes vues par vos autres appareils.

## Étapes : relancer un compteur bloqué

Vérifiez ces points dans l’ordre :

1. **En pause.** Si la carte affiche **Reprendre**, sélectionnez ce bouton. Ouvrez aussi **Paramètres Personas** et vérifiez que **Lire sur cet appareil** est activé.
2. **Onglet du navigateur masqué.** Un navigateur ne lit que lorsque l’onglet dosya est visible. Ramenez l’onglet au premier plan et laissez-le ainsi, ou passez à l’application de bureau, qui continue de lire tant qu’elle est ouverte.
3. **Téléphone en attente.** Sur un téléphone, la carte indique la raison sous la barre de progression. Consultez le tableau ci-dessous.
4. **Comptage en cours.** **Recherche des photos** signifie que l’appareil recense les photos de l’espace de travail. Pour une grande bibliothèque, le compteur met un peu de temps à apparaître.

| Message sur le téléphone | Que faire |
| --- | --- |
| **En attente du Wi-Fi** | Connectez-vous au Wi-Fi, ou activez **Données mobiles** dans **Paramètres Personas**. |
| **En attente d’un chargeur** | Branchez le téléphone, ou choisissez **Toujours** sous **Quand Personas lit**. Ce message s’affiche aussi si vous avez choisi **Seulement si dosya est ouvert**. |
| **En attente : batterie sous 20 %** | Chargez le téléphone. Même avec **Toujours**, la lecture s’arrête quand la batterie passe sous 20 %. |
| **Attente : mode économie d’énergie** | Désactivez le mode économie d’énergie, ou branchez le téléphone et passez à **Pendant la charge**. |
| **En attente que le téléphone refroidisse** | Laissez le téléphone refroidir. La lecture reprend d’elle-même. |

Si le téléphone lit avec l’application ouverte mais jamais en arrière-plan, suivez les sections iPhone et Android de [Lire les photos pour Personas sur votre téléphone](/files/personas-read-on-phone).

## Personas demande votre mot de passe du Vault

Personas protège vos personnes avec votre clé Vault. Si vous voyez **Déverrouillez avec votre mot de passe du Vault pour accéder à vos personnes sur cet appareil.** (ou sa variante pour le navigateur), déverrouillez Vault avec votre mot de passe ou votre code de récupération. Rien n’est lu ni affiché sur cet appareil tant que vous ne l’avez pas fait. [Comprendre dosya Vault](/files/vault-overview) explique le mot de passe et le code de récupération.

Si vous voyez **Personas utilise votre mot de passe du Vault pour protéger vos personnes. Configurez le Vault pour continuer.**, votre compte n’a pas encore de Vault. Configurez-le depuis cet écran.

## Un nouvel appareil n’affiche encore personne

1. Ouvrez **Personas** sur le nouvel appareil et déverrouillez Vault quand on vous le demande.
2. Patientez un instant. Vos noms, groupes et corrections sont récupérés depuis votre index de personnes chiffré : les personnes trouvées sur vos autres appareils apparaissent sans nouvelle lecture.
3. Si vous venez d’activer Personas et qu’aucun appareil n’a encore rien lu, lancez la lecture sur cet appareil ou sur un autre.

## Des personnes ou photos attendues manquent

- **Moins de 3 photos.** Une personne n’apparaît qu’une fois son visage trouvé sur au moins 3 photos. D’ici là, la page peut afficher **Aucune personne trouvée**.
- **Pas encore lues.** Les photos les plus récentes sont lues en premier, les plus anciennes viennent ensuite. Consultez la carte de progression.
- **Exclues volontairement.** Les vidéos, les fichiers Vault, les photos et dossiers masqués ou verrouillés, ainsi que la corbeille, ne sont jamais lus.
- **Dossier exclu.** Ouvrez **Paramètres Personas** et regardez sous **Dossiers exclus**. Retirez un dossier de la liste pour que ses photos soient lues.
- **Déplacées ou masquées après coup.** Une photo placée dans la corbeille, dans un dossier exclu ou dans un dossier masqué ou verrouillé est retirée de toutes les personnes où elle figurait.
- **Mauvais groupe.** Utilisez **Pas cette personne** ou **Fusionner**, comme décrit dans [Trouver et nommer des personnes avec Personas](/files/personas).

## Résultat attendu

La carte de progression recommence à compter sur au moins un appareil, ou indique exactement ce qu’elle attend. Les personnes attendues apparaissent dès que suffisamment de leurs photos ont été lues.

## Guides associés

- [Trouver et nommer des personnes avec Personas](/files/personas)
- [Lire les photos pour Personas sur votre téléphone](/files/personas-read-on-phone)
- [Lire les photos pour Personas sur un ordinateur](/files/personas-read-on-computer)
- [Comprendre dosya Vault](/files/vault-overview)
