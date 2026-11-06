---
{
  "articleId": "hc-request-password",
  "locale": "fr",
  "revision": 1,
  "title": "Protéger une demande de fichiers par mot de passe",
  "summary": "Ajoutez, remplacez ou retirez le mot de passe d’une demande de fichiers. Comprenez les tentatives, les autorisations du navigateur, le suivi des invités et l’arrêt immédiat.",
  "category": "sharing",
  "articleSlug": "request-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/rate-limit.ts et tests ciblés de création, droits, déverrouillage et dépôt de données. Vérification du retrait des espaces et du minimum de huit caractères, des résultats distincts par e-mail et par lien, de la création, modification et suppression du mot de passe, du droit d’importation pour modifier les règles d’accès, des cinq tentatives par jeton et IP en 15 minutes, de l’autorisation signée de 30 minutes propre à la demande, de l’indépendance du jeton destinataire et des effets de la révocation. Les captures existantes des paramètres et du déverrouillage restent exactes.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "mot de passe de demande de fichiers",
    "demande d’importation protégée par mot de passe",
    "changer le mot de passe de demande",
    "retirer le mot de passe de demande",
    "déverrouillage de demande refusé",
    "importation client sécurisée",
    "accès d’importation de 30 minutes"
  ],
  "sourceRevision": 3,
  "sourceHash": "21c5a08c1bc3ba0a164321b445b0a08590f7434bbce9f6499770ad42269d4b61"
}
---
Le mot de passe d’une demande de fichiers masque le message, les règles d’acceptation et les commandes d’importation jusqu’au déverrouillage de cette demande. Ce secret partagé est distinct des mots de passe des comptes dosya. Il n’identifie pas la personne qui le saisit.

Utilisez une invitation par e-mail pour attribuer les livraisons et les envois à un destinataire. Ajoutez un mot de passe si l’URL seule ne doit permettre ni de lire les consignes de collecte ni d’importer.

## Étapes : protégez une nouvelle demande

1. Ouvrez **Demandes de fichiers** et choisissez **Créer une demande**.
2. Choisissez **Par e-mail** pour suivre les invitations ou **Par lien** pour transmettre l’URL vous-même.
3. Renseignez le titre, le message, l’expiration et **Destination de l’importation**.
4. Saisissez le secret sous **Mot de passe (facultatif)**. L’application web retire les espaces au début et à la fin. La valeur restante doit compter au moins huit caractères.
5. Définissez les **Options avancées** nécessaires.
6. **Terminez selon le mode choisi.** Pour **Par e-mail**, sélectionnez **Envoyer la demande**. La fenêtre se ferme et affiche **Demande envoyée**. Retrouvez la ligne créée dans **Demandes de fichiers** et sélectionnez **Copier l’URL** pour obtenir l’URL de test. Pour **Par lien**, sélectionnez **Générer le lien**, copiez le **Lien de demande de fichiers** affiché, puis sélectionnez **Terminer**.
7. **Testez en navigation privée.** Collez l’URL copiée dans une nouvelle fenêtre privée.
8. **Examinez la demande verrouillée.** Vérifiez qu’elle nomme le demandeur si possible, indique où iront les fichiers et masque le message et les règles.
9. Saisissez le mot de passe dans **Password**, effectuez la vérification humaine si elle apparaît et sélectionnez **Unlock**.

Le créateur doit être membre de l’espace et avoir le droit d’importation, que la demande de fichiers délègue aux visiteurs. Un membre limité à une sous-arborescence de dossiers ne peut viser que ce périmètre. Un verrouillage complet de la destination ou d’un parent bloque la demande publique, même après un déverrouillage personnel par le créateur.

<figure class="help-screenshot">
  <a href="/screenshots/request-password-settings-2026-10-12.webp"><img src="/screenshots/request-password-settings-2026-10-12.webp" alt="Demande de fichiers pour collecter des éléments de marque : mot de passe masqué, expiration à sept jours et dossiers distincts par personne activés." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Saisissez le mot de passe propre à la demande avant de sélectionner <strong>Envoyer la demande</strong> ou <strong>Générer le lien</strong>. <a href="/screenshots/request-password-settings-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-password-unlock-2026-10-12.webp"><img src="/screenshots/request-password-unlock-2026-10-12.webp" alt="Demande de fichiers protégée par mot de passe : champ Password, bouton Unlock et espace de destination indiqué en dessous." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Avant déverrouillage, la page indique le contexte de destination, mais masque le message, les règles applicables aux fichiers et le sélecteur derrière le mot de passe. <a href="/screenshots/request-password-unlock-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Changez le mot de passe d’une demande active

1. Revenez dans **Demandes de fichiers** et choisissez **Modifier** sur la bonne ligne.
2. Laissez **Retirer le mot de passe** décoché.
3. **Saisissez le nouveau mot de passe.** Il doit compter au moins huit caractères après retrait des espaces au début et à la fin.
4. Sélectionnez **Enregistrer** et attendez **Demande mise à jour — Vos modifications ont été enregistrées.**
5. **Testez l’URL de demande.** Dans une nouvelle fenêtre privée, essayez l’ancienne valeur, puis la nouvelle.
6. **Transmettez le nouveau mot de passe.** Utilisez un canal de confiance, sans le placer dans le même message public que l’URL.

Changer les règles d’accès exige le droit d’importation en plus du droit de gérer la demande. Un rôle avec **view_all_shares** peut gérer celle d’un autre créateur. **view_own_shares** s’applique aux demandes du membre. Si le créateur perd le droit d’importation, il peut encore modifier le texte ou révoquer si son rôle autorise la gestion. Il ne peut plus changer le mot de passe, l’expiration, la destination ni les limites d’importation.

Le mot de passe stocké est haché et l’interface ne le révèle pas. S’il est perdu, définissez-en un nouveau.

## Retirez la protection par mot de passe

Ouvrez **Modifier**, cochez **Retirer le mot de passe**, puis enregistrez. Laisser le champ du mot de passe vide sans cocher cette case conserve le mot de passe actuel.

Sans cette protection, toute personne ayant l’URL encore active peut l’utiliser, sous réserve de l’expiration, des limites de fichiers, de la destination et du stockage de l’espace. Testez en navigation privée avant de rediffuser le lien.

## Tentatives et durée d’accès du navigateur

Le point de terminaison public de déverrouillage accepte cinq tentatives par combinaison de jeton de demande et d’adresse IP sur 15 minutes. Une fois la limite atteinte, la page affiche **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.**

Un mot de passe correct crée une autorisation signée de 30 minutes dans le navigateur. Liée au jeton de cette demande, elle ne s’applique à aucune autre demande ni à aucun lien de partage.

Si l’autorisation expire alors qu’il reste des fichiers, la page affiche **Your access timed out**. Saisissez le mot de passe actuel et choisissez **Unlock and continue**. Les fichiers déjà enregistrés restent dans le reçu, et la file restante en mémoire reprend.

Changer ou retirer le mot de passe n’invalide pas une autorisation déjà émise. Un navigateur déverrouillé avant la modification peut continuer jusqu’à la fin des 30 minutes. Révoquez la demande pour couper l’accès immédiatement.

## Le mot de passe et les invitations nominatives sont distincts

Les invitations **Par e-mail** comportent un paramètre d’URL propre au destinataire. Ouvrir cette URL associe l’adresse invitée aux envois terminés. Ce processus n’envoie aucun code à usage unique et ne prouve pas le contrôle de cette adresse e-mail. Le mot de passe reste exigé si la demande en a un.

Toute personne ayant l’URL destinataire et le mot de passe peut importer sous cette adresse invitée. Avec l’URL de base et le mot de passe, elle peut importer sans attribution à un destinataire. Pour cette raison :

- envoyez à chaque destinataire sa propre invitation générée ;
- considérez **Importé** comme une attribution par jeton, pas une identité vérifiée ;
- évitez de transférer les URL propres aux destinataires ;
- vérifiez les noms et nombres de fichiers réels dans le tableau des reçus de la demande.

Le fonctionnement diffère d’un lien de partage restreint, dont les destinataires vérifient un code à six chiffres reçu par e-mail. Les invitations de demandes de fichiers n’utilisent pas cette vérification.

## Arrêt immédiat et effets irréversibles

Choisissez **Révoquer** si l’URL ou le mot de passe a été exposé et si vous ne pouvez attendre la fin d’une autorisation du navigateur. La révocation est définitive pour ce jeton. La page affiche **This request was closed**. Le propriétaire doit créer une autre demande pour collecter d’autres fichiers.

La révocation ne supprime pas les envois terminés, conservés dans la destination et le registre de la demande. Le propriétaire peut placer un fichier reçu dans **Supprimé**. Le retrait par la personne qui l’a importé sur la page publique le supprime définitivement, libère son stockage et sa place dans la demande, sans récupération possible dans la corbeille.

## Dépannage

**Le mot de passe doit comporter au moins 8 caractères.** Comptez sans les espaces aux extrémités. Ajoutez des caractères, pas des espaces au début ou à la fin.

**Incorrect password.** Confirmez le secret actuel et sa casse avec le demandeur. Vérifiez que l’URL correspond à la bonne demande.

**Le mot de passe a changé mais un navigateur continue d’importer.** Il utilise une autorisation antérieure de 30 minutes. Révoquez la demande pour couper l’accès immédiatement.

**La page verrouillée nomme un demandeur ou un espace inattendu.** Ne saisissez pas le mot de passe. Confirmez l’URL avec l’expéditeur par un canal connu.

**La demande se déverrouille mais refuse le fichier.** Le mot de passe ne contourne pas les règles d’extension, de taille, de nombre, de destination ou de stockage. Suivez le message sous le nom du fichier.

## Résultat attendu

Sans autorisation valide, le visiteur voit la page verrouillée. Un mot de passe correct révèle le message, les conditions d’importation et le sélecteur dans ce navigateur pour 30 minutes au plus. Une valeur incorrecte ne révèle aucun de ces détails.

## Guides associés

- [Créer une demande de fichiers pour un client](/sharing/file-request)
- [Modifier ou fermer une demande de fichiers](/sharing/manage-file-request)
- [Inviter des personnes et suivre leurs importations](/sharing/request-recipients)
- [Terminer une importation par demande de fichiers](/sharing/request-upload)
- [Reprendre une importation refusée ou incomplète](/sharing/troubleshoot-file-request)