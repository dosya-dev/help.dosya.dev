---
{
  "articleId": "hc-personas",
  "locale": "fr",
  "revision": 4,
  "title": "Trouver et nommer des personnes avec Personas",
  "summary": "Activez Personas, nommez les personnes sur vos photos, corrigez ou supprimez des groupes, et gérez les données faciales chiffrées et les réglages de l’espace de travail.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-11-08, d’après apps/web/src/pages/personas/index.tsx, apps/web/src/pages/personas/first-run.tsx, apps/web/src/pages/personas/persona.tsx, apps/web/src/pages/settings/personas.tsx, apps/web/src/components/personas/name-field.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/i18n/messages/en.json et src/pages/biometric-data-policy.astro. Ni la lecture des visages sur un appareil, ni la synchronisation entre appareils, ni la propagation des suppressions, ni la précision de la reconnaissance n’ont été testées. La politique liée est la version du dépôt datée du 2026-11-01.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas",
    "personnes sur les photos",
    "reconnaissance des visages",
    "nommer des personnes",
    "données biométriques",
    "sur l’appareil"
  ],
  "sourceRevision": 2,
  "sourceHash": "92f6dcc09e7d2fc39a5bff146320bd92eac1bf2e9d81f4bf12f2fd1df408a8c5"
}
---
Personas regroupe les photos selon les personnes qui y figurent : vous pouvez les nommer et retrouver leurs photos plus tard. Incluse dans tous les forfaits, même gratuit, la fonction reste désactivée tant que vous ne l’activez pas pour vous dans un espace de travail.

## Étapes : activer Personas

1. Sélectionnez l’espace de travail et ouvrez **Personas** dans la barre latérale Fichiers. Dans l’application mobile, la fonction se trouve dans le menu latéral de l’onglet **Fichiers**.
2. Sélectionnez **Lancer la lecture sur cet appareil**.
3. Si l’application le demande, configurez votre mot de passe du Vault ou déverrouillez Vault avec celui que vous avez déjà. Conservez votre code de récupération en lieu sûr. [En savoir plus sur Vault](/files/vault-overview).
4. Gardez dosya ouvert dans un onglet visible pendant la lecture. La carte de progression affiche **Read … photos on this device**. Les téléphones peuvent aussi lire en arrière-plan (voir [Personas sur votre téléphone](/files/personas-read-on-phone)) et l’application de bureau lit tant qu’elle est ouverte (voir [Personas sur un ordinateur](/files/personas-read-on-computer)).

Personas ne concerne que vous. L’activer ne l’active pas pour les autres membres de l’espace de travail et ne partage pas vos noms et groupes avec eux.

Utilisez **Suspendre** et **Reprendre** sur la carte de progression pour contrôler la lecture sur cet appareil. Si la page indique **Ce navigateur ne peut pas lire les photos. Vos autres appareils, si.** (ou **This device can't read photos** dans les applications), lisez les photos sur un autre appareil compatible ou suivez [Corriger Personas quand les photos ne sont pas lues](/files/personas-not-reading). Ce navigateur peut toujours afficher les personnes trouvées par vos autres appareils.

Personas lit les images fixes auxquelles vous avez accès. Il exclut les vidéos, les fichiers Vault, les photos masquées ou verrouillées par mot de passe, les dossiers verrouillés, la corbeille et les dossiers que vous excluez.

## Nommer et retrouver une personne

1. Ouvrez une personne dans **Personas**.
2. Sélectionnez **Ajouter un nom** à côté de la personne sans nom.
3. Saisissez un nom de 1 à 60 caractères, puis sélectionnez **Enregistrer** ou appuyez sur Entrée. Choisissez un nom qui n’est pas déjà attribué à une autre personne.
4. Utilisez le champ de recherche en haut de l’application, ou appuyez sur Commande+K sur Mac et Ctrl+K sur Windows. Saisissez le début du nom, puis choisissez la personne sous **Personnes**. [En savoir plus sur la recherche](/files/search-files).

Pour renommer une personne, utilisez le crayon à côté de son nom. Vos noms et corrections sont synchronisés sur vos propres appareils connectés grâce à l’index de personnes chiffré.

## Corriger un groupe

Si une photo montre une autre personne, ouvrez son menu **Options de la photo** et choisissez **Pas cette personne** ou **Pas {name}**. Cela corrige le regroupement sans supprimer la photo.

Si deux groupes représentent la même personne, ouvrez-en un et sélectionnez **Fusionner avec…**. Choisissez la personne correspondante et vérifiez le nom et l’image indiqués dans la boîte de dialogue de fusion.

Sélectionnez **Changer l’image** pour choisir la photo qui illustre la personne, ou utilisez **En faire l’image** dans le menu d’une photo.

## Supprimer une personne ou votre index

Pour supprimer une personne, ouvrez sa page, sélectionnez **Supprimer la personne**, puis confirmez avec **Supprimer la personne**. Les données de son visage et son nom sont supprimés de votre index. Ses photos restent. L’index garde la trace des visages supprimés pour qu’une nouvelle lecture des mêmes photos ne fasse pas revenir aussitôt la personne.

Pour les réglages de l’espace de travail, sélectionnez **Paramètres Personas** :

- **Lire sur cet appareil** suspend ou reprend la lecture sur cet appareil.
- **Dossiers exclus → Ajouter un dossier** exclut de Personas les photos de ce dossier.
- Désactiver **Personas dans cet espace de travail**, ou sélectionner **Supprimer mes personnes de cet espace de travail**, ouvre une confirmation. **Désactiver et supprimer** supprime vos personnes, noms et corrections pour cet espace de travail.

La suppression atteint vos autres appareils lors de leur prochaine synchronisation. Désactiver Personas ne supprime pas les photos.

## Données des visages et confidentialité

Les visages sont lus sur votre appareil. La reconnaissance des visages ne s’exécute pas sur les serveurs de dosya. Votre index de personnes est chiffré avant de quitter l’appareil, et dosya ne peut pas lire les visages, groupes ou noms qu’il conserve pour la synchronisation.

Votre mot de passe du Vault ou votre code de récupération déverrouille la clé de cet index. Si vous perdez les deux, dosya ne peut pas récupérer les noms et groupes. Vos appareils peuvent relire les photos pour créer un nouvel index.

Lisez la [Politique biométrique](https://dosya.dev/biometric-data-policy/) pour l’explication complète sur les données faciales, l’accès, la suppression et vos responsabilités quand les photos montrent d’autres personnes. Selon cette politique, les données chiffrées supprimées peuvent rester jusqu’à 30 jours dans les sauvegardes de récupération.

## Résultat attendu

Une fois les photos admissibles lues par votre appareil, Personas affiche des groupes à nommer et à corriger. Vos propres appareils peuvent synchroniser l’index chiffré sans partager ces noms avec les autres membres de l’espace de travail.

## Guides associés

- [Rechercher des fichiers dans le bon espace de travail](/files/search-files)
- [Comprendre dosya Vault](/files/vault-overview)
- [Trouver des fichiers avec Smart Search](/files/smart-search)
