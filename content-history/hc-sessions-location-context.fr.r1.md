---
{
  "articleId": "hc-sessions-location-context",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner la localisation et l’adresse IP des sessions",
  "summary": "Interprétez les champs de localisation et d’IP des sessions dosya en tenant compte du VPN, de l’opérateur et des limites de géolocalisation avant d’évaluer une connexion inconnue et d’agir.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale du code source dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts et apps/api/src/lib/notifications/request-context.ts. Le comportement des sessions en production n’a pas été testé.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "contexte de localisation des sessions",
    "examen des sessions et de la sécurité du compte",
    "aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
Les sessions de navigateur peuvent afficher une localisation et une IP enregistrées à la connexion. La liste actuelle ne les affiche pas pour l’application mobile. La localisation est un indice tiré de l’IP, pas du GPS de l’appareil.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Schéma d’examen des sessions comparant localisation, IP, nom de l’appareil, ancienneté et explications liées au VPN ou à l’opérateur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Pour vérifier la localisation, croisez les métadonnées enregistrées du navigateur et l’heure de notification avant de décider de changer le mot de passe et de révoquer les sessions. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Sessions** et repérez la ligne **Actuelle**.
2. Après le nom du navigateur, lisez les métadonnées, dans cet ordre : localisation enregistrée, IP, ancienneté de la session. dosya n’affiche que les valeurs disponibles.
3. Une localisation ou une IP manquante est omise. Une ligne plus courte ne prouve pas que la session est sûre.
4. Comparez l’adresse à celle de votre domicile, bureau, sortie VPN, passerelle d’opérateur mobile ou proxy d’entreprise. Sur un réseau partagé, plusieurs appareils peuvent avoir la même IP publique.
5. Croisez localisation, nom de l’appareil et heure. La bonne ville ne suffit pas à authentifier une session. Une ville éloignée peut venir d’une erreur de base de données.
6. Si ces indices ne correspondent pas à une connexion que vous reconnaissez, changez le mot de passe et sélectionnez **Révoquer toutes les autres sessions**. Conservez la date et l’heure exactes, le navigateur, le système d’exploitation et l’IP de la notification de sécurité pour l’assistance.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Deux lignes « Unknown device » affichent Firefox, Brisbane, une IP et « active now ». La ligne du bas porte le badge « Current »." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Sur la capture, les lignes des sessions de navigateur affichent la ville et l’IP entre le nom Firefox et l’indication d’activité actuelle. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La liste peut afficher une IP brute à côté d’une localisation approximative. Ni l’une ni l’autre ne situe précisément l’appareil. La ligne du navigateur ne suit pas ses déplacements après la connexion.

## Résultat attendu

Classez chaque localisation de session de navigateur comme cohérente, explicable ou suspecte en croisant les champs. Pour les sessions mobiles, utilisez le nom de l’application et l’ancienneté. Supprimez les identifiants suspects sans vous fier à la seule géographie.

## Guides associés

- [Examiner les sessions actives](/account/sessions)
- [Signaler une activité suspecte](/account/suspicious-activity)
