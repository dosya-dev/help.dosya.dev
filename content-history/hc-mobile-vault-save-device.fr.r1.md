---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer un fichier Vault sur l’appareil mobile",
  "summary": "Exportez un fichier Vault déchiffré vers une destination mobile de confiance. Comprenez les règles de plateforme et de taille, puis supprimez les copies en clair devenues inutiles.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources examinées localement : apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts et apps/mobile/src/files/saveToDevice.ts. Comportement en production non testé pendant cette mise à jour documentaire.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "enregistrer Vault sur appareil mobile",
    "Vault dans l’application mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Enregistrer sur l’appareil** franchit la limite de confidentialité de Vault. dosya déchiffre le fichier dans le cache de session, puis exporte son contenu en clair vers un emplacement contrôlé par le téléphone ou une autre application. Verrouiller Vault ne peut effacer cette copie.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Export Vault mobile d’un fichier d’espace chiffré vers une destination de confiance sur l’appareil." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez la destination avant de laisser le contenu Vault déchiffré quitter le cache privé de dosya. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Déverrouillez Vault et ouvrez le fichier dans son espace. Tout membre actuel capable de le déchiffrer peut utiliser l’export mobile. La table des rôles d’espace de travail ordinaires n’est pas consultée.
- Vérifiez que la politique autorise une copie non chiffrée sur l’appareil. Photos, Fichiers, Téléchargements, fournisseurs tiers et sauvegardes peuvent la conserver indépendamment.
- Réservez assez d’espace pour le fichier du cache Vault déchiffré et l’export final.
- Android n’écrit directement un fichier non multimédia que si sa taille déclarée ne dépasse pas 64 Mio. Les documents plus gros passent par la feuille de partage en flux.

## Étapes

1. Dans un dossier de l’espace, ouvrez le fichier et attendez le téléchargement et le déchiffrement réussis de ses blocs.
2. Touchez **Enregistrer sur l’appareil** dans la barre inférieure. Pour un document sans aperçu, la vue propose aussi **Enregistrer sur l’appareil** quand le fichier local est prêt.
3. Terminez le **parcours de destination** natif :
   - Une image ou vidéo demande l’autorisation et s’enregistre dans Photos ou la galerie.
   - Un document Android de 64 Mio au plus demande un dossier accessible en écriture.
   - Un document iOS ouvre la feuille de partage système, avec **Save to Files**.
   - Un document Android de plus de 64 Mio ouvre le partage en flux. Choisissez-y sa destination finale.
4. Vérifiez la notification : **Enregistré dans la galerie**, **Enregistré sur le téléphone**, **Choisir où l’enregistrer** ou **Fichier trop volumineux pour l’enregistrement direct. Choisissez sa destination.**
5. Ouvrez et validez l’export, puis supprimez-le de sa destination externe quand sa copie en clair n’est plus nécessaire.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble Vault et action Verrouiller après export et vérification d’une copie mobile déchiffrée." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Verrouillez Vault après l’export pour vider le cache de session dosya. Supprimez séparément toute copie enregistrée hors de l’application. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La destination reçoit un fichier autonome en clair. L’élément Vault chiffré reste dans son espace, occupe le même stockage et reste accessible aux autres membres. Aucun verrouillage, retrait d’adhésion ou suppression de Vault ultérieurs ne peut rappeler une copie déjà exportée.

## Dépannage

**Vous voyez « Impossible de télécharger filename. »** L’export attend la fin du déchiffrement local. Rétablissez la connexion et libérez du stockage, puis rouvrez le fichier. Le client réessaie trois fois les erreurs réseau et 5xx des blocs, après 500 ms, 1,5 et 4 secondes.

**Le sélecteur se ferme sans fichier enregistré.** Annuler est un choix, sans erreur sur cet écran. Relancez **Enregistrer sur l’appareil** et terminez l’étape système.

**L’accès à la photothèque est bloqué.** La fonction d’enregistrement génère le message **dosya doit avoir l’autorisation d’ajouter des photos à votre galerie.** Cet écran Vault traite le résultat `SaveCancelled` comme une fermeture du sélecteur, sans notification. Si rien n’est enregistré et si aucune erreur n’apparaît, autorisez dosya à ajouter des éléments à la photothèque dans les paramètres système, puis relancez **Enregistrer sur l’appareil**.

**Le partage remplace le sélecteur de dossier Android.** Le fichier non multimédia est déclaré au-delà de 64 Mio. dosya évite donc de charger en mémoire JavaScript sa représentation base64, environ un tiers plus volumineuse.

**Verrouiller n’a pas supprimé l’export.** C’est normal. Verrouiller efface `/vault` du cache dosya et interrompt les transferts Vault en cours. Il n’a aucun contrôle sur Photos, Fichiers, Téléchargements, cartes SD ou autres fournisseurs.

## Guides associés

- [Configurer Vault](/files/vault-setup)
- [Gérer les membres de Vault](/files/vault-member-access)
