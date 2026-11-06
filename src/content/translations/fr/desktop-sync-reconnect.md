---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "fr",
  "revision": 1,
  "title": "Reconnecter la synchronisation après une veille ou un changement de réseau",
  "summary": "Rétablissez la synchronisation de bureau après une coupure Wi-Fi, un problème de proxy ou de session, ou la veille. Suivez les délais de reprise. Vérifiez les fichiers repris des deux côtés.",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "État de reconnexion vérifié dans `apps/desktop/src/main/sync/network-errors.ts`, `remote-client.ts`, `index.ts`, `remote-poller.ts` et les contrôles Sync Overview le 14/10/2026. La récupération en production n'a pas été exécutée.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "reconnexion de la synchronisation de bureau",
    "synchronisation de bureau avancée",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
dosya place la paire concernée à l'état **Hors ligne** si le service est inaccessible et reprend la synchronisation une fois la connexion rétablie. Le message exact est **Impossible de se connecter à dosya.dev pour le moment. La synchronisation reprend automatiquement lorsque la connexion est rétablie.** Laissez l'application ouverte pendant que vous rétablissez le réseau.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="Schéma du processus de reconnexion : rétablissement de la connexion, attente de la vérification automatique et contrôle de reprise de la synchronisation." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Rétablissez d'abord la connexion sous-jacente, puis laissez la paire mise en attente effectuer sa vérification et reprendre la synchronisation avant de forcer un nouveau cycle. <a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Vérifiez que le dossier local ou le disque externe concerné est toujours monté. Rétablir le réseau ne répare pas un chemin local manquant.
- Notez l'état de la ligne et le texte complet de l'infobulle d'erreur avant tout redémarrage. **Hors ligne**, **En attente**, **Autorisation requise**, **Attention requise** et **Erreur** nécessitent des interventions différentes.
- Conservez les fichiers locaux partiels et les données temporaires de dosya pendant la récupération. Leur suppression peut faire perdre l'état d'un téléchargement pouvant être repris.
- Les autorisations de l'espace de travail et des fichiers s'appliquent toujours après la reconnexion. Rétablir le Wi-Fi ne donne pas les droits manquants à un membre authentifié.

## Étapes

1. Ouvrez **Synchronisation → Aperçu** et identifiez la paire par son dossier cloud et son chemin local. Si l'état ne peut pas être chargé, la page affiche **Impossible de lire l’état de synchronisation** et **Impossible de contacter le moteur de synchronisation depuis l’application. Redémarrez dosya.** Sélectionnez **Réessayer** avant de redémarrer.
2. Rétablissez l'accès au Wi-Fi, à l'Ethernet, au VPN ou au proxy. Ouvrez une vue habituelle d'un espace de travail dosya pour confirmer que le service est accessible, mais ne créez pas de nouvelle paire.
3. Laissez le processus de bureau ouvert. Les requêtes réseau sont retentées après environ **1, 3 et 8 secondes** en cas d'erreurs permettant une nouvelle tentative. Une paire Offline mise en attente est vérifiée selon le cycle de récupération de **30 secondes** du moteur.
4. Un événement `online` du navigateur ou le réveil de l'ordinateur demande immédiatement une vérification de récupération et efface le choix du proxy mis en cache. Sinon, une route de proxy modifiée peut rester en cache jusqu'à **60 secondes** avant d'être recalculée.
5. Surveillez **Activité** pour voir **Connection restored - resuming sync**. Selon le mode, la récupération redémarre l'observateur et le mécanisme d'interrogation de la paire et peut lancer une nouvelle analyse. Un cycle actif bloqué peut générer l'entrée **Still working:** uniquement après plus de 30 secondes d'inactivité. Comme la vérification s'effectue lors du cycle de récupération suivant de 30 secondes, l'entrée apparaît normalement 30 à 60 secondes après la dernière progression.
6. Sélectionnez **Synchroniser maintenant** uniquement lorsque la connexion fonctionne correctement et que vous souhaitez lancer une nouvelle passe. Si une paire configurée a perdu son processus actif, ce contrôle tente également de la redémarrer.
7. Vérifiez un fichier concerné à destination. Les téléchargements pouvant être repris utilisent un fichier `.dosya-sync-tmp` et des validateurs. Les importations multipart peuvent reprendre en transférant les parties manquantes. Le nom final n'apparaît qu'après la promotion du téléchargement terminé.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue Sync Activity de l'application de bureau dosya montrant les opérations récentes sur les dossiers après une interruption de connexion." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Associez les entrées de connexion rétablie et de transfert qui suivent au dossier concerné, puis examinez sa copie de destination. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

L'avertissement Offline disparaît après une vérification réussie du serveur, la paire reprend son activité et les modifications en attente qui peuvent être synchronisées le sont selon son mode. Les fichiers terminés avant l'interruption restent complets. La reprise ne doit pas nécessiter de recréer la paire.

La veille suspend temporairement la synchronisation. Le réveil de l'ordinateur la reprend sans enregistrer de pause globale manuelle. Après **Suspendre la synchronisation** ou **Tout mettre en pause**, vous devez la reprendre vous-même. Les pauses programmées gardent leur échéance de 30 minutes, 1 heure, 4 heures ou 8 heures même après un redémarrage de l'application.

## Dépannage

**Le message est Session expired. Please log in again.** Reconnectez-vous. Une session actualisée déclenche immédiatement une vérification de récupération. La boucle en arrière-plan vérifie également les paires dont la session a expiré toutes les 30 secondes. Reconnecter le réseau ne renouvelle pas l'authentification.

**La ligne affiche En attente.** Respectez l'attente affichée pour la limite de fréquence des requêtes. Le moteur utilise le délai de relance du serveur, plus une seconde. Sélectionner plusieurs fois Sync now ne raccourcit pas ce délai.

**macOS redemande une autorisation.** Sélectionnez **Resélectionner le dossier** et choisissez le même dossier local. Le problème concerne le signet de l'environnement isolé, pas le réseau.

**La connexion a changé sans passer hors ligne.** Un changement de VPN ou de proxy d'entreprise peut ne pas déclencher l'événement en ligne. Attendez l'expiration du cache proxy de 60 secondes ou redémarrez dosya si la route est obsolète.

**Des erreurs persistent après reprise.** Développez **N files not synced**, corrigez chaque cause, puis sélectionnez **Réessayer** dans cette liste. La reconnexion peut rétablir les transferts alors qu'un verrou, une limite de stockage ou une autorisation du système de fichiers bloque un fichier.

## Guides associés

- [Diagnostiquer la synchronisation](/desktop/sync-issues)
- [Choisir un mode de synchronisation](/desktop/sync-modes)
