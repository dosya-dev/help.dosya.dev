---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "de",
  "revision": 1,
  "title": "dosya in der Dateien-App auf dem iPhone nutzen",
  "summary": "dosya.dev unter Orte in der Dateien-App finden, dort Workspace-Dateien öffnen und speichern und sehen, was sich bei eingeschalteter App-Sperre ändert.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts und apps/mobile/app.config.ts quellengeprüft. Nicht auf einem echten iPhone getestet: Die Bezeichnungen der Menüs in der Dateien-App (Durchsuchen, Bearbeiten, Download entfernen) stammen von iOS, nicht aus dem dosya-Code, und wie schnell Änderungen von anderen Geräten erscheinen, hängt davon ab, wann iOS nach Aktualisierungen fragt.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya iPhone Dateien-App",
    "dosya.dev unter Orte",
    "dosya-Dateien in anderen Apps öffnen",
    "vom iPhone in dosya speichern",
    "File Provider dosya",
    "dosya.dev fehlt in Dateien",
    "dosya.dev is locked Dateien-App"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
Auf einem iPhone mit iOS 16 oder neuer fügt die dosya-App der Dateien-App von Apple einen Ort namens **dosya.dev** hinzu. Darüber können andere Apps Ihre Workspace-Dateien öffnen, und Sie können sie speichern, umbenennen, verschieben und löschen, ohne vorher dosya zu öffnen. In dosya müssen Sie nichts einschalten: Die Anmeldung fügt den Ort hinzu, die Abmeldung entfernt ihn.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Vier Schritte: in dosya anmelden, dosya.dev unter Orte in Dateien finden, einen Workspace öffnen und eine gespeicherte Datei in der dosya-App prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dateien liest und schreibt dieselben Workspaces, die Sie in der dosya-App sehen, mit Ausnahme von Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was Sie sehen

In **dosya.dev** ist jeder Workspace, dem Sie angehören, ein Ordner auf oberster Ebene. Vault-Workspaces erscheinen nie, weil ihre Dateien auf Ihrem Gerät verschlüsselt sind und Dateien sie nicht entsperren kann. Tragen zwei Workspaces denselben Namen, bekommt einer ein kurzes Kürzel in Klammern, damit Dateien sie unterscheiden kann.

- Ordner unter einer Ordnersperre fehlen. Eine Datei mit eigener Sperre wird aufgeführt, doch beim Öffnen erscheint, dass sie gesperrt ist und Sie die dosya.dev-App nutzen sollen.
- Workspaces selbst lassen sich in Dateien weder umbenennen noch verschieben oder löschen, und neben ihnen lassen sich keine Elemente ablegen. Wählen Sie zuerst einen Workspace.

## Was Sie tun können

- **Öffnen:** Eine Datei wird beim Antippen heruntergeladen. iOS behält diese Kopie auf dem Handy, bis Sie den Download entfernen oder sich abmelden.
- **Speichern und bearbeiten:** Dateien, die Sie in einem Workspace-Ordner speichern, werden zu dosya hochgeladen. Bearbeitungen in einer anderen App werden als neue Version hochgeladen. Hat jemand die Datei geändert, nachdem Sie sie geöffnet haben, wird Ihre Bearbeitung als „name (conflicted copy)“ daneben gespeichert, statt die Arbeit der anderen Person zu ersetzen.
- **Namenskonflikte:** Eine neue Datei mit vergebenem Namen wird zum Beispiel als „Report 2.pdf“ gespeichert.
- **Verschieben:** Verschieben funktioniert innerhalb eines Workspaces. Verschieben zwischen Workspaces wird abgelehnt. Kopieren Sie das Element stattdessen.
- **Löschen:** Löschen in Dateien verschiebt das Element in dosya nach Gelöscht, wo Sie es wiederherstellen können.
- Ordnernamen dürfen weder / noch \\ enthalten. App-Pakete und Aliasse werden abgelehnt. Komprimieren Sie sie vorher zu einer .zip-Datei.

## Schritte

1. Melden Sie sich auf Ihrem iPhone in der dosya-App an und lassen Sie sie einen Moment geöffnet, damit sie den Ort einrichten kann.
2. Öffnen Sie die Dateien-App und tippen Sie auf **Durchsuchen**. Suchen Sie **dosya.dev** unter Orte.
3. Fehlt der Eintrag, tippen Sie oben in Durchsuchen auf die Schaltfläche „Mehr“, wählen Sie **Bearbeiten**, schalten Sie **dosya.dev** ein und tippen Sie auf **Fertig**.
4. Tippen Sie auf **dosya.dev**, dann auf den gewünschten Workspace, und gehen Sie zu einem Ordner.
5. Tippen Sie auf eine Datei, um sie zu öffnen, oder speichern Sie eine Datei aus einer anderen App in diesem Ordner.
6. Öffnen Sie denselben Ordner in der dosya-App und prüfen Sie, dass die Datei mit der erwarteten Größe dort ist.

## Mit eingeschalteter App-Sperre

Nutzen Sie in dosya die **App-Sperre**, folgt Dateien ihr. Sobald die Sperre greift, zeigt der Ort „dosya.dev is locked. Open the dosya.dev app and unlock it.“, und nichts wird aufgelistet, geöffnet oder hochgeladen. Ein Löschen im gesperrten Zustand wird abgelehnt, und das Element erscheint wieder. Ein Upload, der vor der Sperre begonnen hat, wird abgeschlossen. Entsperren Sie dosya und kehren Sie zu Dateien zurück, um weiterzumachen.

## Erwartetes Ergebnis

**dosya.dev** zeigt Ihre Workspaces unter Orte. Dateien öffnen sich in den Apps Ihrer Wahl, und alles, was Sie dort speichern, erscheint im selben Ordner in der dosya-App.

## Weitere Anleitungen

- [dosya in der Android-Dateiauswahl nutzen](/files/mobile-android-file-picker)
- [Mobile App mit PIN und Biometrie sperren](/account/mobile-biometric-lock)
- [Dateien und Ordner offline auf dem Smartphone speichern](/files/mobile-offline-files)
- [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted)
- [Mobil abmelden und Kontodaten entfernen](/account/mobile-signout)
