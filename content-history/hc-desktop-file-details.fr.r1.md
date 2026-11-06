---
{
  "articleId": "hc-desktop-file-details",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir les détails d’un fichier dans l’application de bureau",
  "summary": "Consultez les métadonnées du fichier, distinguez la boîte d’informations compacte du panneau d’actions et comprenez les verrous, versions, partages et identifiants.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Libellés et conditions d’accès aux actions vérifiés dans `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` et `main/menu-template.ts` le 2026-10-14. L’environnement de production n’a pas été ouvert.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "détails des fichiers sur ordinateur",
    "visionneuse de fichiers sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
dosya propose deux vues d’information. **Voir → Afficher les détails du fichier** ouvre le panneau latéral droit **Détails du fichier** pour un seul fichier sélectionné et refuse les dossiers. La commande **Voir les informations** du menu contextuel d’un fichier ou dossier ouvre une boîte de métadonnées compacte en lecture seule.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Processus de consultation des détails sur ordinateur : sélection d’un fichier, examen des métadonnées et distinction entre consultation et modification du fichier." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Sélectionnez un seul fichier, ouvrez ses informations et vérifiez son nom et son ID avant toute action. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Avant de commencer

- Ouvrez **Fichiers** dans le bon espace de travail et repérez le fichier voulu.
- Sélectionnez un seul fichier avant d’utiliser le menu de l’application. **Afficher les détails du fichier** est activé dans Fichiers si la sélection compte un seul élément, fichiers et dossiers confondus. Mais le panneau ne s’ouvre que si cet élément est un fichier et qu’aucun dossier n’est sélectionné.
- Ouvrir **Voir les informations** ne modifie, ne télécharge ni ne supprime l’élément. Les actions du panneau latéral peuvent modifier son état dans le cloud. Vérifiez donc d’abord le nom du fichier.
- Les membres doivent avoir accès à la liste des fichiers. Supprimer, partager, restaurer et commenter restent soumis aux règles de rôle, de propriété, de périmètre des dossiers et de verrouillage.

## Étapes

1. Sélectionnez un seul fichier dans **Fichiers**, puis choisissez **Voir → Afficher les détails du fichier** ou appuyez sur **Command-I** sous macOS / **Ctrl-I** sous Windows ou Linux. Le panneau droit **Détails du fichier** s’ouvre, mais pas si vous sélectionnez un dossier.
2. Dans l’onglet **Détails**, consultez l’aperçu, l’historique des versions, **Propriétés**, les **Liens de partage** actifs et les actions disponibles : **Afficher le fichier**, **Télécharger**, **Partager**, **Copier le fichier** et **Supprimer le fichier**. L’onglet **Commentaires** affiche la discussion du fichier.
3. Pour ouvrir la boîte de métadonnées compacte, faites un clic droit sur un fichier ou dossier et choisissez **Voir les informations**. Vérifiez le nom et le type dans l’en-tête avant de lire les lignes.
4. Pour un fichier, la boîte peut afficher **Type**, **Taille**, **Emplacement** si renseigné, **Créé**, **Modifié**, **Versions**, **Importé par**, **Région**, **Partage**, **Statut** et **ID**. Pour un dossier, elle indique le nombre d’éléments, la taille totale et les métadonnées du dossier. La taille comprend une valeur lisible et le nombre exact d’octets.
5. Lisez bien **Statut**. Un élément visible sans restriction affiche **Normal**. Les autres badges possibles sont **Verrouillé**, **Verrou** ou **Masqué**. Sélectionnez la ligne ID, dont l’infobulle est **Copier l’ID**, si l’assistance ou un processus API exige l’identifiant stable. Choisissez **Fermer** pour finir. **Voir les informations** ne permet aucun enregistrement.
6. Pour un fichier `full_lock`, saisissez son mot de passe dans **Saisir le mot de passe**, puis sélectionnez **Déverrouiller**. Tant que le serveur n’a pas renvoyé de jeton de déverrouillage, le panneau masque les versions et liens de partage et affiche **Ce fichier est verrouillé**. Une tentative invalide peut afficher l’erreur du serveur ou **Mot de passe incorrect**. Un problème de connexion affiche **Serveur inaccessible. Vérifiez votre connexion, puis réessayez.**

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface de l’application de bureau dosya pour accéder à Files et consulter les métadonnées d’un seul élément sélectionné." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Utilisez l’espace de travail actif dans l’application de bureau, puis examinez un seul fichier à la fois pour que la boîte et le panneau latéral correspondent à l’élément voulu. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Le nom et l’identifiant du fichier sélectionné concordent entre la ligne dans Fichiers et la vue ouverte. **Voir les informations** présente les métadonnées enregistrées d’un fichier ou dossier sans le modifier. **Afficher les détails du fichier** ne présente que les informations et opérations disponibles pour le seul fichier sélectionné. Un fichier entièrement verrouillé reste bloqué jusqu’à l’acceptation du bon mot de passe.

Restaurer une version, révoquer un partage et supprimer sont des modifications distinctes. Une restauration réussie affiche **Restauration terminée** et **Restored to vN.** La révocation peut échouer avec **Révocation impossible** / **Impossible de révoquer le lien de partage.** La suppression suit le processus habituel de mise à la corbeille. Elle n’est pas déclenchée par la simple ouverture du panneau de détails.

## Dépannage

**Afficher les détails du fichier est désactivé.** Revenez dans Fichiers et sélectionnez un seul élément. La commande est désactivée ailleurs, sans sélection ou avec plusieurs éléments.

**Un dossier est sélectionné, mais aucun panneau latéral ne s’ouvre.** Le décompte qui active la commande inclut les dossiers, mais celle-ci refuse toute sélection de dossier. Faites un clic droit sur le dossier et choisissez **Voir les informations** pour ouvrir sa boîte de métadonnées compacte.

**Emplacement est absent.** Cette ligne est conditionnelle. Utilisez le fil d’Ariane de Fichiers ou le chemin du dossier. Son absence ne signifie pas que le fichier est à la racine de l’espace de travail.

**Les versions ou liens de partage n’apparaissent pas.** Un fichier à version unique n’affiche aucun historique. Les liens révoqués sont exclus. Un fichier entièrement verrouillé ne charge aucune des deux listes avant son déverrouillage.

**Les métadonnées semblent périmées.** Fermez le panneau ou la boîte, actualisez la liste des fichiers, puis rouvrez le fichier ayant le même ID. Utilisez l’ID plutôt que le nom pour distinguer les copies portant le même nom.

## Guides associés

- [Installer l’application de bureau](/desktop/install-and-sign-in)
- [Afficher un aperçu des fichiers](/files/preview-files)
