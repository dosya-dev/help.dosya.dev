---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "fr",
  "revision": 1,
  "title": "Installer le module dosya pour Lightroom Classic",
  "summary": "Installez le module dosya via Adobe Exchange ou le ZIP dans Lightroom Classic, autorisez la connexion dans le navigateur et vérifiez l’espace de travail. Prérequis, mises à jour et reprise après déconnexion inclus.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Fiche Adobe Exchange (https://exchange.adobe.com/apps/cc/206096) ajoutée le 22/10/2026 après validation par Adobe. Sources vérifiées le 14/10/2026 ; aucun compte de production utilisé ni client natif installé. Fonctions vérifiées dans src/lib/lightroom-integration.ts ; src/pages/integration/lightroom.astro ; apps/lightroom/scripts/build.sh ; apps/lightroom/dosya.lrdevplugin/Info.lua ; apps/lightroom/dosya.lrdevplugin/DosyaUI.lua ; apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua ; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua ; apps/lightroom/tests/account_test.lua ; apps/lightroom/tests/errors_test.lua ; apps/api/src/lib/lightroom/connect.ts ; apps/api/src/pages/api/lightroom/connect/poll.ts ; apps/api/src/pages/api/lightroom/connect/decide.ts ; apps/api/src/lib/lightroom/repo.ts ; apps/api/src/lib/share/create.ts ; apps/lightroom/tests/static_test.lua ; apps/lightroom/tests/final_fix_test.lua ; apps/api/src/pages/api/lightroom/connect/start.ts ; apps/api/src/pages/api/lightroom/connection.ts. Procédure du client externe vérifiée dans https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html. Les schémas clairs et sombres représentent les commandes et résultats documentés, sans capture de l’interface.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "installer le module Lightroom Classic",
    "module dosya.lrplugin",
    "gestionnaire Plug-in Manager",
    "connexion Lightroom expirée",
    "version Lightroom Classic 10",
    "installation Adobe Exchange"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Installez le module gratuit **dosya.dev** dans **Lightroom Classic 10 ou ultérieur**, sur macOS ou Windows. Disponible sur Adobe Exchange, ce même module existe aussi en ZIP. Installez-le par l’une de ces méthodes, puis autorisez la connexion dans le navigateur. Lightroom, l’application cloud, n’est pas compatible.

## Installez depuis Adobe Exchange

Ouvrez la [fiche officielle de dosya pour Lightroom Classic sur Adobe Exchange](https://exchange.adobe.com/apps/cc/206096) et installez le module gratuit. L’application de bureau Creative Cloud l’installe pour Lightroom Classic : aucun dossier à décompresser ou à ajouter à la main. Redémarrez Lightroom Classic s’il était ouvert, puis passez à l’étape 2 ci-dessous.

## Ou installez depuis le ZIP

Téléchargez [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) depuis dosya. La version distribuée est **0.1.0**. Décompressez-la et placez `dosya.lrplugin` dans un dossier local permanent et lisible, par exemple un dossier de modules Lightroom dans votre répertoire utilisateur. Lightroom exécute le module depuis cet emplacement : le déplacer ou le supprimer rend l’entrée installée inutilisable. Sélectionnez le dossier extrait, pas le ZIP ni un fichier Lua. Le dossier de développement du dépôt se nomme `.lrdevplugin` ; le paquet distribué utilise `.lrplugin`.

Il vous faut un compte dosya et un espace de travail où vous avez les droits **Importer**, **Créer des dossiers** et **Créer des liens de partage**. Un accès limité à un dossier ne permet pas d’autoriser cette connexion à tout l’espace. Le module utilise votre forfait de stockage et n’ajoute pas de stockage Adobe. Le forfait gratuit autorise au plus **5 liens de partage actifs** et limite la durée d’un lien de galerie à **7 jours**. Les forfaits payants lèvent ces limites. Le stockage et les règles d’importation de l’espace continuent de s’appliquer aux photos et aux originaux.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Installation du module Lightroom : extrayez dosya.lrplugin, ajoutez-le dans Plug-in Manager, validez le code dans le navigateur et vérifiez l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajoutez le dossier distribué avant d’utiliser Connect... ; Check connection confirme ensuite le compte et l’espace de travail de destination. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes : ajoutez le module et connectez-vous

1. Installation par ZIP : dans Lightroom Classic, ouvrez **File → Plug-in Manager**, cliquez sur **Add**, puis recherchez et sélectionnez `dosya.lrplugin`. Après une installation par Adobe Exchange, ouvrez simplement **File → Plug-in Manager**.
2. Sélectionnez **dosya.dev** dans la liste des modules installés. Vérifiez sa zone Status et activez-le si Lightroom l’a désactivé. Le panneau dosya doit afficher **dosya account**, avec l’état initial **Not connected** et les commandes **Connect...**, **Check connection** et **Disconnect**.
3. Cliquez sur **Connect...**. Lightroom affiche **Connect to dosya** et **Waiting for approval in your browser, code …**. Le navigateur ouvre la page d’autorisation dosya. Connectez-vous, vérifiez que la demande est celle que vous venez de lancer, comparez le code et choisissez l’espace de travail des galeries. N’autorisez que cette demande. Saisissez votre mot de passe dosya dans le navigateur, jamais dans le module.
4. Laissez Lightroom ouvert pendant l’attente. La demande expire après **10 minutes** ; les vérifications ont normalement lieu toutes les **3 secondes**. Une annulation ou un refus arrête cette tentative. En cas de réussite, la boîte de dialogue affiche **Connected to dosya**, puis **Connected as …, workspace …**.
5. Cliquez sur **Check connection**. Une vérification réussie affiche **dosya connection works** et actualise le compte, l’espace de travail et le stockage utilisé. Corrigez tout mauvais choix d’espace avant de publier.

L’autorisation crée une clé dédiée, avec accès complet, API activée et restriction à l’espace de travail approuvé. Elle compte dans le plafond de clés API du compte et n’a pas d’expiration configurée. Lightroom conserve le secret dans son service de mots de passe ; les détails non secrets restent dans les préférences du module. La clé n’élargit pas les droits de votre rôle. Ne collez pas manuellement une autre clé API dans ce processus de connexion.

## Vérifiez le résultat

Fermez puis rouvrez Plug-in Manager, sélectionnez **dosya.dev** et relancez **Check connection**. Le compte et l’espace de travail doivent rester corrects. L’installation et l’autorisation ne créent aucune galerie photo à elles seules.

Pour tester la publication séparément, configurez un service **dosya.dev** dans **Publish Services**, créez une collection publiée de test, ajoutez une photo non confidentielle et cliquez sur **Publish**. Vérifiez le fichier et la galerie obtenus dans cet espace de travail. Le second service, **dosya Archive (originals)**, archive les originaux et les fichiers XMP associés ; il ne sauvegarde ni le catalogue Lightroom ni l’historique des retouches. Conservez votre sauvegarde habituelle du catalogue.

## Résolvez les problèmes d’installation ou de connexion

| Ce que vous voyez | Que faire |
| --- | --- |
| dosya absent de Plug-in Manager | Vérifiez que vous utilisez Classic. Après une installation Adobe Exchange, vérifiez qu’elle est terminée dans l’application de bureau Creative Cloud et redémarrez Classic. Après une installation ZIP, extrayez le ZIP et ajoutez le dossier `dosya.lrplugin` lui-même ; s’il a été déplacé, ajoutez son nouvel emplacement permanent. |
| **The connection request expired. Start again.** | Cliquez sur Connect... pour obtenir un nouveau code et validez dans les dix minutes. Ne réutilisez pas l’onglet expiré. |
| **The connection was declined in the browser.** | Recommencez seulement si vous souhaitiez autoriser cette connexion à l’espace de travail. |
| **This connection request was already used. Start again.** | Revenez dans Lightroom et lancez une nouvelle demande. L’autorisation est à usage unique. |
| Refus lié au plafond de clés API | Révoquez une clé inutilisée dans **Profil → Clés API**, ou vérifiez le plafond du forfait, puis réessayez. Le navigateur et le module expliquent cette limite. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Reconnectez-vous après avoir vérifié que la révocation était voulue. Une vérification authentifiée qui échoue efface le secret local obsolète. |
| **Could not reach dosya securely (…)** | Vérifiez l’horloge système, la confiance des certificats, les filtres URL et réseau et la connexion HTTPS. Ne contournez pas la vérification des certificats. |
| **Network problem talking to dosya (…)** | Rétablissez la connexion et réessayez. Les requêtes qui échouent temporairement sont retentées jusqu’à expiration de la demande ; les erreurs de certificat doivent être corrigées. |

Dans **dosya troubleshooting**, **Write a debug log (keys and passwords are never written)** active le journal de diagnostic. Indiquez l’erreur exacte et les versions du module et de Classic lorsque vous la signalez ; ne partagez pas de secret de clé API.

## Mettez à jour, désactivez ou supprimez

Le module n’intègre aucun outil de mise à jour. Après une installation Adobe Exchange, mettez-le à jour ou supprimez-le via l’application de bureau Creative Cloud. Pour le ZIP, téléchargez une nouvelle archive officielle, terminez toute publication ou tout archivage en cours, quittez Classic et remplacez le dossier installé au même emplacement par le nouveau paquet extrait. Rouvrez Lightroom et vérifiez la version affichée, puis lancez Check connection. L’identifiant du module reste identique : réinstaller le code ne demande ni la révocation de la connexion ni la suppression de fichiers en ligne. Conservez l’ancien paquet jusqu’à ce que la nouvelle version fonctionne.

Désactiver ou retirer l’entrée empêche Lightroom d’exécuter le module sans révoquer la clé serveur. Pour une déconnexion complète, cliquez d’abord sur **Disconnect**. La confirmation indique **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** Hors ligne, le module oublie sa clé locale même si la suppression côté serveur échoue ; révoquez la clé dédiée dans dosya une fois la connexion rétablie. Gérez séparément les galeries et leurs liens pour les retirer de la mise en ligne. Supprimer le dossier local du module ne peut pas supprimer ces fichiers.

## Résultat attendu

Classic charge le module distribué et Check connection identifie l’espace de travail dosya voulu. La publication et l’archivage des originaux restent des actions distinctes à lancer après cette vérification de l’installation.

## Guides associés

- [Configurer un service de publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Choisir une application dosya](/account/choose-app)