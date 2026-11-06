---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnectez un site WordPress en toute sécurité",
  "summary": "Révoquez la clé restreinte d’un site WordPress, arrêtez les importations hors site et gardez les sauvegardes stockées. Découvrez comment reconnecter le site en toute sécurité.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Aucune déconnexion effectuée sur un site en production. Affirmations vérifiées dans apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/AdminPage.php, apps/wordpress/assets/js/dosya.js et apps/wordpress/src/Wp/SiteKeyStore.php. Les illustrations montrent le processus de décision confirmé. Vérification ciblée des sources le 2026-10-23 : apps/wordpress/assets/js/dosya.js utilise window.confirm dans wp-admin, tandis que apps/web/src/pages/integrations/wordpress.tsx affiche les boutons Annuler et Déconnecter. Le texte de confirmation est désormais précisé selon l’interface. La date de vérification complète initiale est conservée.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "déconnecter un site WordPress",
    "opérations de sauvegarde WordPress",
    "révoquer la clé d’un site WordPress",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
La déconnexion révoque la clé dosya restreinte du site et empêche les futures importations hors site. Les sauvegardes déjà stockées dans dosya, leur dossier, les lignes de base de données et les verrous de protection actifs sont conservés.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="Déconnexion sûre de WordPress : identification du site, examen des sauvegardes conservées, confirmation et révocation de l’accès." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez les copies récupérables avant de confirmer. La déconnexion retire au site sélectionné son accès à dosya tout en conservant volontairement ses sauvegardes déjà importées. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Choisissez la commande adaptée à votre accès. Le compte ayant connecté le site peut utiliser **Intégrations → WordPress** dans dosya. Un administrateur WordPress peut utiliser **dosya Backup → dosya** dans cette installation.
2. Avant la déconnexion, vérifiez le nom exact du site et son hôte. Ouvrez son dossier et vérifiez qu’au moins une copie stockée est utilisable si la restauration hors site est importante.
3. Dans dosya, ouvrez **Actions pour _site_**, choisissez **Déconnecter** et lisez **Déconnecter _site_ de dosya ? Les sauvegardes déjà stockées dans dosya sont conservées.** Dans wp-admin, appuyez sur **Disconnect** et lisez l’avertissement équivalent pour le site.
4. Dans l’application web, choisissez **Annuler** pour garder la connexion ou **Déconnecter** pour continuer. Dans wp-admin, annulez ou acceptez la confirmation native du navigateur. Ses boutons viennent du navigateur, pas du plug-in.
5. Dans l’application web, attendez **Site déconnecté** et `_site_ n’est plus connecté. Ses sauvegardes sont conservées.` La ligne disparaît de la liste active.
6. Dans wp-admin, la page se recharge après la requête. La carte de connexion affiche à nouveau **Store copies in dosya** et **Connect to dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Vue de l’intégration WordPress, où le menu de la ligne d’un site propose sa déconnexion." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La route web déconnecte le site nommé. Le site peut aussi être déconnecté depuis wp-admin avec son propre identifiant. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La clé API est supprimée, son entrée de cache invalidée et le site marqué comme déconnecté. Les enregistrements des sauvegardes distantes ainsi que les fichiers, dossiers et verrous existants sont conservés. Les sauvegardes locales du serveur WordPress restent intactes.

La révocation de l’identifiant est irréversible. La reconnexion autorise une nouvelle clé de site et peut créer un autre dossier de site avec un suffixe unique. Vérifiez donc la nouvelle information **Folder**, sans supposer que le répertoire conservé a été réutilisé.

## Échecs et reprise

- **Impossible de déconnecter le compte** dans dosya signifie que le serveur n’a pas confirmé la révocation. Conservez l’état de la boîte de dialogue, vérifiez la connexion et réessayez.
- Dans wp-admin, le plug-in tente d’abord d’annuler une importation distante ouverte et de se déconnecter à distance. Il efface ensuite la clé locale même si cet appel distant échoue. Si la page affiche à nouveau **Store copies in dosya**, reconnectez le site avant d’attendre une autre copie hors site.
- Si dosya affiche ensuite **This site was disconnected from dosya.dev**, sélectionnez **Connect again**. Les sauvegardes déjà dans dosya restent en sécurité pendant la suspension des importations.
- La déconnexion n’annule pas la planification locale de WordPress. Les tâches planifiées peuvent continuer à créer des sauvegardes uniquement sur le serveur jusqu’à ce que vous régliez **Automatic backups** sur **Off** dans l’onglet **Schedule**.

## Guides associés

- [Connectez WordPress](/integrations/wordpress-connect)
- [Gérez les sauvegardes WordPress](/integrations/wordpress-backups)
