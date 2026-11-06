---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "fr",
  "revision": 1,
  "title": "Régler le nombre de transferts simultanés sur ordinateur",
  "summary": "Réglez le nombre de transferts de synchronisation et les limites de bande passante, comprenez le nombre réel d’unités d’exécution et vérifiez le débit sans surcharger votre ordinateur.",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification à partir de `apps/desktop/src/renderer/pages/SyncPage.tsx`, `apps/desktop/src/main/sync/types.ts`, `transfer-concurrency.ts` et des mises à jour du sémaphore dans `index.ts` le 2026-10-14. Le comportement en production n’a pas été testé pour cette réécriture.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "nombre de transferts simultanés sur ordinateur",
    "synchronisation avancée sur ordinateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
Utilisez **Synchronisation → Paramètres** pour équilibrer la vitesse des transferts et l’utilisation du processeur, de la mémoire, du disque et du réseau. **Nombre maximal de transferts simultanés** indique une plage de 1 à 10 et vaut 3 par défaut. Cette plage est recommandée : l’enregistrement accepte tout nombre positif, même supérieur à 10 ou décimal. Le réglage s’applique au moteur dès l’enregistrement, sans redémarrer les opérations en cours.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="Schéma du processus sur ordinateur : modifier le réglage Max concurrent transfers, enregistrer ce réglage et suivre les transferts en cours." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Réglez le nombre de base de transferts simultanés dans les paramètres de synchronisation, enregistrez, puis évaluez le résultat avec une importation ou un téléchargement réel, plutôt qu’en vous fondant uniquement sur le nombre. <a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Ne modifiez pas un dossier important pendant le test. Utilisez une paire de synchronisation avec plusieurs fichiers jetables pour lancer plusieurs transferts.
- Notez les valeurs actuelles de **Nombre maximal de transferts simultanés**, **Limite d’importation (Ko/s)** et **Limite de téléchargement (Ko/s)** avant de les modifier.
- Vérifiez que la paire n’est pas dans l’un de ces états : **En pause**, **Hors ligne**, **En attente**, **Attention requise** ou **Autorisation requise**. Ce réglage ne contourne pas ces états.
- Ce réglage concerne l’appareil, pas les rôles de l’espace de travail ni le forfait. Le membre connecté doit disposer des droits de lecture et d’écriture sur les fichiers concernés dans le stockage cloud.

## Étapes

1. Ouvrez **Synchronisation**, sélectionnez **Paramètres**, puis repérez **Nombre maximal de transferts simultanés** dans les paramètres.
2. Saisissez un entier compris entre **1** et **10**, comme l’indique la plage du champ numérique. Commencez par **3**, la valeur par défaut. Choisissez **1** ou **2** si l’ordinateur dispose de peu de ressources ou si la connexion est limitée. Augmentez d’un cran à la fois si l’appareil et le réseau restent réactifs. L’enregistrement et le moteur acceptent les valeurs décimales positives et les valeurs supérieures à 10, mais leur prise en charge n’est pas validée et le nombre d’unités d’exécution peut surprendre.
3. Si la bande passante est le facteur limitant, réglez **Limite d’importation (Ko/s)** ou **Limite de téléchargement (Ko/s)**. **0** signifie illimité. Chaque limite est partagée entre tous les transferts, et non attribuée à chaque fichier.
4. Sélectionnez **Enregistrer les paramètres**. La confirmation est **Paramètres de synchronisation enregistrés**. L’application stocke les débits en octet (o) par seconde et met à jour le mécanisme de contrôle des transferts en cours.
5. Revenez à **Aperçu**, choisissez **Synchroniser maintenant** pour la paire de test et suivez sa progression. La ligne peut afficher un pourcentage, un nombre de fichiers ou d’octets, une vitesse et un temps estimé. Ouvrez **Activité** pour distinguer l’analyse et la comparaison du transfert d’octets.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vue Sync Activity de dosya : opérations horodatées pour évaluer un changement du nombre de transferts simultanés." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>La vue d’activité indique si la paire compare, analyse, importe ou télécharge pendant que vous évaluez le nouveau nombre de transferts simultanés autorisés. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

Ce nombre est une capacité de base, pas une garantie du nombre exact de requêtes réseau à chaque instant. La synchronisation générale utilise la valeur positive enregistrée pour le sémaphore de transfert commun aux paires. Les lots directs présignés arrondissent d’abord à l’entier inférieur, puis créent plus d’unités d’exécution : `min(12, max(2, floor(setting) × 2))` pour les fichiers standard ou mixtes. Les fichiers de **256 Kio ou moins** peuvent en utiliser jusqu’au double, sans dépasser 16. Avec la valeur par défaut de 3, les plafonds sont de 6 unités standard et 12 pour les petits fichiers. Un fichier unique, l’analyse, la limitation des requêtes API ou de la bande passante peuvent laisser une partie de cette capacité inutilisée.

## Résultat attendu

Après **Enregistrer les paramètres**, un cycle de test chargé se poursuit avec la nouvelle capacité de l’appareil. Les fichiers atteignent la destination prévue selon le mode de la paire et l’application reste utilisable. Aucun compteur distinct n’affiche les unités d’exécution dérivées pour l’importation directe. Vérifiez donc les fichiers terminés, la vitesse et les erreurs, plutôt que de déduire le nombre de transferts simultanés d’une seule barre de progression.

## Dépannage

**La valeur produit un résultat inattendu.** Revenez à un entier de 1 à 10. Le champ indique cette plage, mais l’enregistrement n’impose ni cette limite ni l’utilisation d’un nombre entier. N’utilisez pas zéro pour signifier illimité ici : zéro n’a ce sens que dans les deux champs de bande passante.

**Une valeur plus élevée ralentit les transferts.** Revenez à la valeur précédente. Petits fichiers nombreux, disque sollicité, limites de requêtes du serveur ou débit partagé peuvent rendre les unités supplémentaires inutiles. Une ligne **En attente** reprend selon le délai de nouvelle tentative du serveur.

**Les transferts semblent séquentiels.** Vérifiez que plusieurs fichiers admissibles sont prêts à la fois. Un gros fichier, une phase d’analyse, un conflit ou une file d’un seul fichier ne permettent pas d’observer le parallélisme.

**Les paramètres sont enregistrés, mais des fichiers ont échoué.** Dans **Aperçu**, développez **N files not synced** et lisez la raison par fichier. Ce réglage ne corrige ni les droits, ni les limites de stockage, ni les verrous, ni un chemin local indisponible.

## Guides associés

- [Diagnostiquer la synchronisation](/desktop/sync-issues)
- [Modes de synchronisation](/desktop/sync-modes)
