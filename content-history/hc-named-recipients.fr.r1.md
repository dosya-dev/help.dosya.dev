---
{
  "articleId": "hc-named-recipients",
  "locale": "fr",
  "revision": 1,
  "title": "Partager par e-mail avec des destinataires désignés",
  "summary": "Envoyez un lien privé à des adresses précises, testez le contrôle par code à usage unique et comprenez l’effet d’un transfert de l’URL.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Boîte de dialogue anglaise Par e-mail, contrôle public par code, vues Partagé et statistiques, code source web/API et tests ciblés vérifiés le 2026-10-12. Captures issues de données locales isolées et d’adresses fictives. Vérification d’un lien restreint à 50 adresses dédupliquées et converties en minuscules, des réponses neutres de demande de code, de sa validité de 15 minutes, des cinq erreurs permises par code, des dix demandes par fenêtre de limitation IP, des cookies d’autorisation du destinataire, du mot de passe facultatif indépendant et du lien transféré. Aucun e-mail envoyé en production.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "lien de partage privé",
    "destinataires nommément désignés",
    "partager par e-mail",
    "code à usage unique",
    "vérification e-mail",
    "lien transféré",
    "restriction des destinataires"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
Utilisez **Partager → Par e-mail** et laissez **Seules ces personnes peuvent l’ouvrir** coché. dosya crée un lien restreint aux adresses listées. Chaque destinataire doit saisir une adresse invitée et valider un code à six chiffres avant l’accès au fichier.

Envoyer une URL publique ordinaire par e-mail ne crée pas cette restriction. C’est la case cochée qui réserve le lien aux destinataires désignés.

## Avant de commencer

- Terminez l’importation du fichier et vérifiez votre droit de créer des liens de partage.
- Réunissez les adresses exactes des destinataires. Un lien restreint peut contenir 50 adresses distinctes au maximum.
- Testez avec des adresses fictives ou jetables. Ne publiez ni l’URL finale ni la liste des destinataires.
- Décidez si un mot de passe doit ajouter un contrôle indépendant. Avec restriction des destinataires et mot de passe, les deux vérifications sont requises.

## Envoyez un lien privé

1. Ouvrez l’action **Partager** du fichier.
2. Choisissez **Par e-mail**.
3. Saisissez une adresse et appuyez sur **Entrée**, la touche virgule ou la touche Espace pour l’ajouter. Vous pouvez coller plusieurs adresses séparées par virgules, points-virgules, espaces ou sauts de ligne.
4. Vérifiez chaque adresse. Les doublons sont ignorés après conversion en minuscules.
5. Laissez **Seules ces personnes peuvent l’ouvrir** coché. L’explication confirme l’usage d’un code unique et l’absence d’accès pour d’autres personnes par simple transfert du lien.
6. Choisissez **Expire dans** et les Options avancées utiles. Ajoutez un message facultatif si le destinataire a besoin de contexte.
7. Choisissez **Envoyer**. Lisez la confirmation, surtout si elle signale des e-mails non envoyés.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="Boîte Partager, onglet Par e-mail, avec deux adresses fictives et Seules ces personnes peuvent l’ouvrir coché." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Les adresses saisies définissent qui peut faire vérifier son adresse. Gardez la restriction cochée si transférer l’URL ne doit pas donner accès. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

Si vous décochez la restriction, dosya envoie toujours un e-mail aux personnes listées, mais le lien est public. Quiconque reçoit cette URL, directement ou par transfert, peut l’ouvrir selon ses autres paramètres.

## Vérification du destinataire

1. Le destinataire ouvre l’URL reçue. La page indique **This file was shared privately** sans révéler le fichier.
2. Il saisit l’adresse invitée et choisit **Send code**.
3. La réponse reste toujours neutre : le détenteur de l’URL ne peut pas découvrir quelles adresses sont invitées.
4. Le destinataire relève le code à six chiffres dans cette boîte de réception, revient à la même page et le saisit sous 15 minutes.
5. Il choisit **Verify**. Un code valide crée une autorisation de destinataire pour ce navigateur, puis la page recharge le partage.
6. Si le lien a aussi un mot de passe, celui-ci est demandé après vérification de l’adresse e-mail.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="Page de partage privé à l’étape Check your email, avec champ de code à six chiffres et bouton Verify." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La confirmation emploie volontairement « If » pour conditionner l’envoi à l’invitation de l’adresse. Saisissez le code dans le même navigateur dans son délai de validité de 15 minutes. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Limites et transfert des liens

L’URL transférée ouvre le même contrôle privé. Une personne non listée peut demander un code, mais la page ne révèle pas si son adresse figure dans la liste et aucun code utilisable ne lui est envoyé. Détenir l’URL ne suffit pas.

Un destinataire invité peut partager le contenu après un accès légitime, notamment en le téléchargeant si cela est permis ou en capturant l’écran. La restriction contrôle l’accès par le lien dosya ; elle n’assure pas la gestion des droits numériques.

## Résultat attendu

Le titulaire d’une adresse invitée peut faire vérifier cette adresse et ouvrir l’élément. Une adresse non listée ou une personne ayant seulement reçu l’URL transférée ne passe pas ce contrôle. **Partagé** signale le lien restreint ; sa page de statistiques affiche les adresses invitées et vérifiées sans associer les événements individuels du journal à un destinataire nommé.

## Dépannage

**Le destinataire ne reçoit pas de code.** Vérifiez l’adresse invitée exacte, les indésirables et le filtrage des e-mails, puis patientez un peu avant de réessayer. La réponse neutre est identique pour toute adresse : revérifiez la liste de l’expéditeur au lieu de prendre ce message pour preuve de réception.

**Le code a expiré.** Demandez-en un autre. Chaque code reste valide 15 minutes et remplace le précédent encore en attente pour ce destinataire.

**Le code est toujours refusé.** Vérifiez les six chiffres et utilisez le dernier message. Après cinq erreurs, le code n’est plus utilisable ; demandez-en un autre. Les points de terminaison de demande et de vérification limitent aussi les tentatives par IP.

**Le lien transféré s’ouvre pour une autre personne.** Vérifiez si **Seules ces personnes peuvent l’ouvrir** a été décoché à l’envoi de l’e-mail ou si le navigateur détient déjà l’autorisation d’une adresse invitée. Testez la première visite dans une nouvelle fenêtre privée.

**L’adresse e-mail invitée est vérifiée, puis un mot de passe est demandé.** L’expéditeur a activé la restriction des destinataires et la protection par mot de passe. Il faut aussi le mot de passe transmis séparément.

## Questions fréquentes

### Que se passe-t-il si un lien privé est transféré ?

La nouvelle personne doit valider une adresse invitée via sa boîte de réception. L’URL seule ne donne pas accès.

### Pourquoi le destinataire ne reçoit-il pas son code ?

L’adresse peut ne pas figurer dans la liste, le message être filtré ou l’envoi avoir échoué. Vérifiez la liste dans les détails du lien côté expéditeur, puis demandez un nouveau code après consultation de la boîte de réception.

### L’envoi par e-mail rend-il toujours le lien privé ?

Non. Gardez **Seules ces personnes peuvent l’ouvrir** coché. Le décocher envoie un lien public à ces adresses.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Ajouter un mot de passe à un lien de partage](/sharing/password-link)
- [Définir et vérifier l’expiration du lien](/sharing/link-expiry)
- [Lire l’activité d’accès et de téléchargement](/sharing/link-activity)