---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "de",
  "revision": 1,
  "title": "dosya in der Android-Dateiauswahl nutzen",
  "summary": "In der Dateiauswahl des Android-Systems dosya.dev wählen, um Workspace-Dateien aus anderen Apps zu öffnen, zu speichern und zu bearbeiten, und sehen, wie sich die App-Sperre auswirkt.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml und java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts und apps/mobile/src/auth/authStore.ts quellengeprüft. Nicht auf einem echten Android-Handy getestet: Die Menüs der Dateiauswahl unterscheiden sich je nach Android-Version und Hersteller, und ob eine App Umbenennen, Verschieben oder Löschen anbietet, hängt von dieser App ab.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya Android-Dateiauswahl",
    "dosya-Datei aus anderer App öffnen Android",
    "in dosya speichern Android",
    "dosya.dev in Dateien Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
Auf Android fügt die dosya-App der Dateiauswahl des Systems den Eintrag **dosya.dev** hinzu. Das ist der Bildschirm, den andere Apps zeigen, wenn Sie ein Dokument öffnen oder speichern. Von dort kann eine App eine Datei aus Ihren Workspaces lesen, eine neue darin speichern oder Änderungen zurückschreiben. Einschalten müssen Sie nichts: Der Eintrag erscheint, sobald die dosya-App installiert ist, und funktioniert, solange Sie angemeldet sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Vier Schritte: in einer anderen App die Dateiauswahl öffnen, dosya.dev wählen, einen Workspace durchsuchen und die gespeicherte Datei in dosya prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Andere Apps erreichen Ihre Workspaces über die Dateiauswahl, jeweils ein Dokument auf einmal. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Dateiauswahl zeigt

Unter **dosya.dev** erscheint jeder Workspace, dem Sie angehören, als Ordner. Vault-Workspaces fehlen, weil nur die dosya-App sie entschlüsseln kann. Sind Sie abgemeldet, lautet der Eintrag „Open the dosya.dev app to sign in“.

- Ordner unter einer Ordnersperre sind verborgen. Eine Datei mit eigener Sperre wird aufgeführt, lässt sich aber aus einer anderen App weder öffnen noch bearbeiten.
- Workspaces lassen sich hier weder anlegen noch umbenennen oder entfernen. Öffnen Sie einen Workspace, bevor Sie speichern.

## Lesen, speichern und bearbeiten

- **Öffnen:** Beim ersten Mal wird die Datei in den Cache der dosya-App heruntergeladen. Bis sich die Datei ändert, öffnet sie sich aus dieser Kopie. Beim Abmelden wird der Cache geleert.
- **Neu speichern:** Speichern in einem Workspace-Ordner lädt die Datei hoch. Ist der Name vergeben, ergänzt dosya eine Zahl, etwa „Notes 2.txt“.
- **Bearbeiten:** Änderungen werden hochgeladen, nachdem die andere App die Datei geschlossen hat. Hat in der Zwischenzeit jemand eine neuere Version gespeichert, bleibt Ihre Bearbeitung als separate Konfliktkopie daneben erhalten.
- **Fehlgeschlagene Uploads:** Lässt sich eine Bearbeitung nicht hochladen, erhalten Sie eine Benachrichtigung mit dem Titel „name was not saved to dosya.dev“. Ab Android 13 braucht dosya dafür die Berechtigung für Benachrichtigungen. Speichern Sie die Datei erneut, sobald Sie wieder online sind.
- **Umbenennen, verschieben und löschen:** Dateimanager, die das anbieten, können es nutzen. Verschieben bleibt innerhalb eines Workspaces, und Löschen verschiebt das Element in dosya nach Gelöscht.

## Schritte

1. Melden Sie sich auf Ihrem Android-Handy in der dosya-App an.
2. Starten Sie in einer anderen App das Öffnen, Anhängen oder Speichern einer Datei, damit die Dateiauswahl des Systems erscheint.
3. Öffnen Sie das Seitenmenü der Dateiauswahl und wählen Sie **dosya.dev**.
4. Wählen Sie einen Workspace und gehen Sie zum gewünschten Ordner.
5. Wählen Sie eine Datei, um sie zu öffnen, oder speichern Sie Ihr Dokument in diesem Ordner.
6. Öffnen Sie in der dosya-App denselben Ordner und prüfen Sie, dass die Datei dort ist.

## Mit eingeschalteter App-Sperre

Ist in dosya die **App-Sperre** eingerichtet, beachtet die Dateiauswahl sie. Solange dosya gesperrt ist, bleibt der Eintrag dosya.dev mit der Zeile „Unlock the dosya.dev app to continue“ im Menü, und nichts lässt sich auflisten, öffnen, speichern, umbenennen, verschieben oder löschen. Ein bereits übergebener Upload wird abgeschlossen. Entsperren Sie die dosya-App und kehren Sie dann zur Dateiauswahl zurück.

## Erwartetes Ergebnis

Die Dateiauswahl listet **dosya.dev** mit Ihren Workspaces. Die andere App öffnet oder speichert die gewählte Datei, und die dosya-App zeigt dieselbe Datei in diesem Ordner.

## Weitere Anleitungen

- [dosya in der Dateien-App auf dem iPhone nutzen](/files/mobile-files-app-iphone)
- [Mobile App mit PIN und Biometrie sperren](/account/mobile-biometric-lock)
- [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted)
- [Mobil abmelden und Kontodaten entfernen](/account/mobile-signout)
