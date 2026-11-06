---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "de",
  "revision": 1,
  "title": "Stockende Vault-Übertragung untersuchen",
  "summary": "Prüfen Sie stockende Vault-Uploads und Downloads. Beachten Sie Speicherverarbeitung und sequenzielle Übertragungen. Prüfen Sie vor Wiederholung auf Erfolg, um Duplikate zu vermeiden.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx und packages/e2ee-client/src/file.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: fileDeps in apps/web/src/stores/e2ee.ts hält für jede asynchrone Übertragung Sitzungs- und Bereichsreferenzen fest. Sperren entfernt aktive Engine-/Zustandsreferenzen ohne Abbruchsignal. Sperren von garantiertem Übertragungsabbruch unterschieden. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Aktion in Produktion.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault-Übertragung stockt",
    "Vault-Wiederherstellung und Diagnose",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
Die Vault-UI zeigt einen gemeinsamen Ladestatus statt Fortschritt je Datei. Sie liest jeden gewählten Upload in den Browserspeicher, verschlüsselt und lädt Dateien nacheinander hoch. Danach lädt sie den Ordner neu und zeigt eine Erfolgs- oder Fehlermeldung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Vier Schritte in beiden Designs: auf Vault-Ladestatus warten, Verbindung und Speicher prüfen, genauen Fehler lesen und eine Datei erneut versuchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt den gemeinsamen Ladestatus aktueller Übertragungen. Eine eigene Warteschlange gibt es nicht. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lassen Sie den Vault-Tab bei sichtbarem Ladeskelett offen. Neuladen oder das Löschen von Websitedaten kann die Übertragung unterbrechen. Eine Warteschlange zum Fortsetzen gibt es nicht. **Sperren** leert die aktive UI-Sitzung, garantiert aber keinen Abbruch der Übertragung: Arbeit mit bereits erfasstem Verschlüsselungszustand oder laufende Anfragen können noch enden. Entsperren Sie Vault und laden Sie das Ziel vor einer Wiederholung neu.
2. Lassen Sie bei Mehrfach-Uploads frühere Dateien fertig werden, bevor Sie die letzte für festgefahren halten. `uploadFiles` verarbeitet Dateien einzeln und meldet Erfolg erst nach dem Neuladen des Ordners.
3. Prüfen Sie Browserverbindung, verfügbaren Speicher des aktiven Workspace, Upload-Richtlinie und Zuordnung des Bereichs zu einem bestehenden Workspace. Verlangt eine Ablehnung die Workspace-Zuordnung, ergänzt der Webclient sie für den aktiven Workspace und wiederholt den Versuch einmal.
4. Lesen Sie den roten Vault-Fehler und die Meldung. Upload-Fehler zeigen **Upload nicht möglich.** mit **Meldung**, Download-Fehler **Download nicht möglich.**. Ersatzmeldungen sind **Hochladen nicht möglich.** und **Download nicht möglich.**
5. Laden Sie vor einer Wiederholung den Ordner neu. Die Aktion kann bereits gespeichert sein, obwohl das abschließende Neuladen oder die Meldung scheiterte. Prüfen Sie, ob der Dateiname existiert.
6. Wiederholen Sie jeweils eine kleine Datei oder einen Download. Vault teilt Klartext in Blöcke von höchstens 4 MiB. Der Webzustand hält die gewählte Datei oder den rekonstruierten Download trotzdem im Speicher.

**Bei gleichzeitigen Änderungen.** Rotiert das Workspace-Schlüsselmaterial, kann der verschlüsselte Client den Dateicommit bis zu fünfmal neu versiegeln und wiederholen. Bei fortlaufenden Änderungen im Workspace kann ein Fehler folgen, statt unbegrenzt zu warten.

**Keine Hintergrundgarantie.** Der Browser-Vault verspricht keine weitere Übertragung nach Tab-Schließung oder Geräteschlaf. Halten Sie bei großen Dateien den Browser aktiv. Vermeiden Sie Speicherknappheit durch viele gleichzeitige Tabs.

## Erwartetes Ergebnis

Das erneut versuchte Element erscheint genau einmal im neu geladenen verschlüsselten Ordner oder meldet einen konkreten Fehler zum Melden. Verlassen Sie sich weder auf Fortschrittsprozente noch eine fortsetzbare Warteschlange, die diese Vault-UI nicht bietet.

## Weitere Anleitungen

- [Vault-Identität wiederherstellen und öffnen](/files/vault-recovery)
- [Passphrase- und Wiederherstellungsfehler beheben](/troubleshooting/vault-unlock)
