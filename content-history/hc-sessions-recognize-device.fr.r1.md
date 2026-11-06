---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnaître les appareils dans votre liste de sessions dosya",
  "summary": "Dans dosya, décodez les libellés des appareils et des navigateurs, comparez les connexions web et applicatives et déterminez quels identifiants sont les vôtres avant de les révoquer.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale des sources dans apps/api/src/pages/api/me/sessions/index.ts et apps/api/src/lib/share/user-agent.ts. Le comportement des sessions en production n’a pas été testé. Correction ciblée des sources vérifiée le 2026-10-23 dans apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts et apps/api/src/lib/kv-cache.ts. Précisions sur les libellés des applications natives pour refléter classifyDevice et le libellé de repli Mobile app en cas de classification inconnue. La date de revue de l’article complet et les captures existantes conservent leur portée initiale. Aucune action n’a été effectuée sur un compte en production.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "sessions reconnaître appareil",
    "Vérification des sessions et de la sécurité du compte",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
dosya déduit les libellés d’appareil et de navigateur à partir de la chaîne user-agent enregistrée. Ils reflètent les déclarations du logiciel, pas une identité matérielle vérifiée. Les outils de confidentialité peuvent réduire leur précision.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Schéma comparant Current, les libellés du navigateur et de la plateforme, les lignes d’applications mobiles, le contexte IP et l’âge des identifiants." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procédure de reconnaissance utilise les libellés de l’agent utilisateur comme indices. Toute ligne inexpliquée conduit à un changement de mot de passe ou à une révocation. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil → Sessions** et repérez d’abord la ligne portant **Actuelle**.
2. L’analyse du navigateur reconnaît Firefox, Edge, Chrome et Safari. Sans correspondance, le champ navigateur affiche **Inconnu**.
3. La classification reconnaît iPhone, iPad, téléphone/tablette Android, Mac, PC Windows et Linux. Tout autre appareil est indiqué par **Unknown device**.
4. Une ligne de jeton d’application native conserve le libellé de plateforme reconnu, comme iPhone ou Android Phone. Si la classification du user-agent est inconnue, elle affiche **application mobile**. Ses métadonnées indiquent **dosya.dev app** dans les deux cas.
5. Comparez le libellé, le lieu/l’IP et les horaires. Deux navigateurs sur un ordinateur peuvent avoir des identifiants distincts. Une nouvelle connexion peut ajouter une ligne.
6. Ne vous fiez pas au seul ordre pour identifier une session. Le tri suit la date de création, mais les métadonnées mobiles peuvent refléter une activité ultérieure du jeton.
7. Si une ligne est inconnue, sécurisez le compte sans attendre l’expiration de la session web après 30 jours ou la fin de la période de renouvellement mobile de 60 jours.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Page Active sessions de dosya : deux entrées Unknown device, Firefox, Brisbane, adresses IP, mention active now et un badge Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Dans la capture, les libellés d’appareil sont accompagnés, pour chacune des deux lignes, du navigateur, de la ville, de l’adresse IP et de l’activité. <a href="/screenshots/sessions-review-2026-10-10.webp">Ouvrez la capture en taille réelle</a>.</figcaption></figure>

La version web de dosya ne contient ni numéros de série, ni noms d’appareil fournis par le système d’exploitation, ni modèles matériels précis.

## Résultat attendu

Chaque ligne reconnue a un type d’identifiant, une classe d’appareil, un libellé de navigateur ou d’application et un contexte temporel explicables. Traitez toute entrée inexpliquée comme un incident de sécurité et supprimez-la en changeant le mot de passe ou par révocation groupée.

## Guides associés

- [Vérifier les sessions actives](/account/sessions)
- [Signaler une activité suspecte](/account/suspicious-activity)
