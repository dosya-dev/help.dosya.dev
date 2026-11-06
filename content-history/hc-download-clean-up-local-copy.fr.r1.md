---
{
  "articleId": "hc-download-clean-up-local-copy",
  "locale": "fr",
  "revision": 1,
  "title": "Retirez un fichier téléchargé d’un ordinateur partagé",
  "summary": "Supprimez les fichiers téléchargés, copies extraites et traces du navigateur sur un ordinateur partagé, tout en gardant l’original cloud dans dosya.",
  "category": "uploading",
  "articleSlug": "download-clean-up-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/web/src/components/layout/profile-menu.tsx et apps/web/src/lib/logout.ts, pour le téléchargement et la déconnexion dosya. La suppression locale et les étapes de corbeille Trash et Recycle Bin relèvent du système d’exploitation et sont indiquées comme telles. Vérification : les téléchargements dosya créent des données locales distinctes et leur suppression locale n’appelle pas de route de suppression cloud. Capture du fichier unique examinée, aucun visuel modifié.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-sessions"
  ],
  "keywords": [
    "retirer un fichier téléchargé d’un ordinateur partagé",
    "supprimer la copie locale après téléchargement cloud",
    "nettoyer un ordinateur partagé",
    "effacer les fichiers téléchargés",
    "confidentialité des téléchargements dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "e95acfa449f1ee588646d9751e7be1a2ae5eeee6d027c240908df6a5b8d8311b"
}
---
Télécharger un fichier cloud crée une copie distincte sur l’ordinateur. La supprimer n’efface pas l’original dans dosya. Sur un ordinateur partagé ou public, vérifiez le fichier téléchargé, le contenu des archives extraites et la session connectée du navigateur avant de partir.

## Avant de commencer

- Préférez un appareil personnel fiable pour les fichiers confidentiels. Un ordinateur public peut être géré ou surveillé sans que vous puissiez le vérifier.
- Notez la destination de téléchargement du navigateur. La plupart utilisent **Downloads**, mais peuvent demander un autre dossier ou mémoriser un autre emplacement.
- Téléchargez seulement l’élément nécessaire. Sélectionner plusieurs fichiers dosya peut créer une archive ZIP et laisser à la fois l’archive et les copies extraites sur l’ordinateur.
- Si l’ordinateur appartient à quelqu’un d’autre ou à une organisation, suivez sa politique de conservation et de suppression sécurisée.

## Étapes : téléchargez et repérez la copie locale

1. Dans dosya, ouvrez **Fichiers** dans le bon espace de travail.
2. Ouvrez le menu à trois points du fichier ou faites un clic droit, puis sélectionnez **Télécharger**.
3. Attendez la confirmation de fin du navigateur. Un nom dans sa liste de téléchargements ne prouve pas que le fichier complet est disponible avant la fin du transfert.
4. Ouvrez le dossier contenant le fichier depuis cette liste. Confirmez nom, extension, taille et date de modification pour identifier précisément l’élément local à supprimer.
5. Pour un ZIP, notez son nom et le dossier où vous l’extrayez.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Page Fichiers de dosya : menu contextuel d’un PDF d’exemple ouvert, action Télécharger visible sous Afficher." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’action <strong>Télécharger</strong> de dosya crée une copie locale. La supprimer ensuite n’efface pas le fichier cloud. <a href="/screenshots/download-single-action-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Supprimez les données téléchargées

1. Fermez le fichier téléchargé dans le navigateur, l’application d’aperçu, l’éditeur ou le lecteur multimédia. Une application ouverte peut garder le fichier verrouillé.
2. Supprimez-le dans son dossier réel. Si vous avez extrait une archive, supprimez le ZIP original et le dossier extrait, sauf si vous pouvez en garder l’un ou l’autre.
3. Vérifiez chaque **destination de téléchargement** utilisée volontairement : bureau, documents, clé USB ou dossier de travail temporaire.
4. Videz **Trash** sur macOS ou **Recycle Bin** sur Windows si la politique de l’appareil le permet. Y déplacer un élément est réversible et ne retire pas immédiatement la copie locale.
5. Retirez l’entrée de la liste de téléchargements si le prochain utilisateur ne doit pas voir le nom. Cela efface seulement un enregistrement du navigateur, sans toucher au fichier sur disque.
6. Ouvrez le menu du compte et choisissez **Se déconnecter**. Fermez tous les onglets dosya pour empêcher le prochain utilisateur de retrouver une page authentifiée par l’historique.
7. Si vous avez utilisé un profil normal sur un appareil que vous ne contrôlez pas, effacez les cookies et données du site dosya dans les paramètres de confidentialité du navigateur. Le profil est déconnecté, mais les fichiers téléchargés restent.

## Résultat attendu

Rouvrez le dossier du téléchargement et cherchez le nom exact sur l’ordinateur. Vérifiez l’absence du fichier, de son ZIP et de tout dossier extrait. Vérifiez aussi la corbeille du système. Ouvrez ensuite dosya depuis un appareil fiable et confirmez que l’original cloud reste dans l’espace de travail voulu.

Selon le navigateur, une fenêtre privée peut mettre fin à sa session une fois toutes les fenêtres privées fermées. Elle ne supprime pas automatiquement les fichiers enregistrés dans le dossier de téléchargements, un autre dossier ou un disque connecté.

## Limites et précisions importantes

- Effacer l’historique de téléchargements du navigateur ne supprime pas le fichier téléchargé.
- Se déconnecter de dosya met fin à l’accès dans ce navigateur, sans retirer les fichiers déjà enregistrés sur l’ordinateur.
- Vider la corbeille du système est irréversible par l’action normale de restauration. Sauvegardes, instantanés ou systèmes de surveillance d’un appareil géré peuvent garder d’autres copies hors de votre contrôle.
- Si le fichier a été téléchargé dans un dossier local synchronisé, un autre service de stockage peut déjà l’avoir copié. Suivez aussi son processus approuvé de suppression.
- N’utilisez pas **Supprimer** dans dosya pour cette tâche. Cela modifie l’élément cloud et peut affecter les collaborateurs.

## Dépannage

**Le fichier ne se supprime pas.** Fermez toutes les applications et onglets qui l’utilisent, attendez la fin d’une extraction ou analyse antivirus, puis réessayez. Si un autre processus détient le fichier, demandez de l’aide à l’administrateur de l’appareil au lieu d’installer un logiciel de nettoyage.

**Vous ne trouvez pas le fichier téléchargé.** Ouvrez le panneau de téléchargements du navigateur et utilisez **Show in folder** ou l’équivalent. Vérifiez aussi la destination configurée et cherchez le nom exact.

**L’entrée du navigateur a disparu, mais le fichier s’ouvre encore.** L’historique et le fichier sur disque sont distincts. Repérez le fichier dans Finder ou l’Explorateur de fichiers, supprimez-le, puis videz la corbeille du système si nécessaire.

**Le nom reste dans les éléments récents.** Fermez l’application ayant ouvert le fichier et effacez son entrée récente si la politique le permet. Ce raccourci est distinct des octets téléchargés.

**Le fichier a été enregistré dans un dossier synchronisé.** Suivez le processus de suppression et conservation du service sur le compte ayant reçu la copie. Supprimer seulement l’espace réservé local peut laisser sa copie distante intacte.

**Vous avez supprimé l’original dosya par erreur.** Arrêtez de modifier les copies locales et utilisez au plus vite le processus de récupération de la Corbeille dosya.

## Guides associés

- [Téléchargez un ou plusieurs fichiers](/uploading/download-files)
- [Vérifiez une archive téléchargée](/uploading/verify-downloaded-archive)
- [Examinez et révoquez les sessions du compte](/account/sessions)
