---
{
  "articleId": "hc-vault-files",
  "locale": "de",
  "revision": 1,
  "title": "Verschlüsselte Vault-Dateien hoch- und herunterladen",
  "summary": "Wählen oder erstellen Sie einen verschlüsselten Bereich. Laden Sie Dateien im Browser verschlüsselt hoch und herunter. Prüfen Sie die Dateien im Rahmen der aktuellen Vault-Grenzen.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Vault-Bereichswahl, verschlüsselter Upload, Dateiliste und Entschlüsselung beim Browser-Download am 2026-10-12 anhand aktueller lokaler Web-/API-Quellen geprüft. Screenshots verwenden isolierte repräsentative Daten. Begrenzte Quellprüfung am 2026-10-23: Navigation verschlüsselter Ordner, Uploads mit currentFolderId und Drop-Filter in apps/web/src/components/e2ee/encrypted-browser.tsx sowie ordnerbezogene Zustandsmethoden in apps/web/src/stores/e2ee.ts geprüft. Browsen vorhandener Ordner vom nicht unterstützten Ordnerbaumimport getrennt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Vault-Aktion in Produktion.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "Vault-Upload",
    "Vault-Download",
    "verschlüsselte Dateien",
    "verschlüsselter Bereich",
    "Upload-Verschlüsselung",
    "Download-Entschlüsselung"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
Vault-Dateien gehören zu einem verschlüsselten Bereich. Der Browser verschlüsselt sie vor dem Upload und entschlüsselt sie nach dem Download. Lassen Sie Vault bis zum Abschluss entsperrt.

## Vor dem Start

- Richten Sie Vault ein und entsperren Sie es.
- Wählen Sie den Bereich für die Datei und bestätigen Sie Ihren Zugriff.
- Halten Sie lokal ausreichend Speicher für das Original und den fertigen Download frei.
- Laden Sie einzelne Dateien in den Bereichsstamm oder einen vorhandenen verschlüsselten Ordner hoch. Der Browser öffnet vorhandene Ordner, importiert aber keinen abgelegten Ordnerbaum.
- Behalten Sie wichtige Originale, bis Sie eine Prüfkopie heruntergeladen und geöffnet haben.

## Verschlüsselte Datei hochladen

1. Öffnen und entsperren Sie **Vault**.
2. Wählen Sie einen Bereich unter **Meine Bereiche** oder **Mit mir geteilt**, oder erstellen Sie einen passenden, falls angeboten. Öffnen Sie vor Upload den gewünschten vorhandenen verschlüsselten Ordner. Prüfen Sie das Ziel in der Pfadnavigation.
3. Wählen Sie **Hochladen** und eine oder mehrere Dateien.
4. Lassen Sie den Tab während Verschlüsselung und Upload jeder Datei offen.
5. Warten Sie, bis die Dateien im Bereich ohne aktiven Übertragungsstatus erscheinen.
6. Prüfen Sie Namen und Größen, bevor Sie lokale Originale entfernen.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Entsperrte dosya-Vault-Dateiliste mit eigenen und gemeinsamen Bereichen, Verschlüsselungsstatus, Hochladen und Dateiaktionen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie vor Upload den gewünschten verschlüsselten Bereich. Der Screenshot enthält isolierte Beispielnamen und Größen. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Datei herunterladen und prüfen

1. Entsperren Sie Vault und öffnen Sie den Dateibereich.
2. Wählen Sie im Dateiaktionsmenü **Herunterladen**.
3. Lassen Sie Vault entsperrt und den Tab offen, während der Browser empfängt und entschlüsselt.
4. Öffnen Sie die heruntergeladene Kopie lokal.
5. Vergleichen Sie bei kritischen Daten Größe, Format und Inhalt mit dem erwarteten Original, bevor Sie die Kopie als geprüft behandeln.

## Erwartetes Ergebnis

Nach dem Hochladen erscheint die Datei im gewählten Bereich und bleibt nach dem Sperren und Entsperren von Vault verfügbar. Ein fertiger Download öffnet sich lokal als lesbares Original. Chiffretext wird nicht als fertiger Download ausgegeben.

## Grenzen und Freigabeumfang

- Der Browser öffnet vorhandene verschlüsselte Ordner. Das Ablegen eines Ordners erstellt aber keine Ordnerstruktur und lädt keine Unterinhalte hoch. Nur daneben abgelegte Einzeldateien gelangen in den aktuellen verschlüsselten Ordner.
- Normale dosya-Freigabelinks geben keinen Entschlüsselungszugriff auf Vault-Dateien. Nutzen Sie Bereichsmitgliedschaften für die gewünschten Personen.
- Das Schließen des Tabs, das Sperren von Vault oder ein Verbindungsverlust können eine laufende Aktion unterbrechen.
- Verfügbare Aktionen hängen von Ihrem Zugriff auf den verschlüsselten Bereich ab.
- Vault-Verschlüsselung prüft oder repariert keine beschädigten Originale. Prüfen Sie das Original vor dem Upload und die lokale Kopie nach dem Download.

## Fehlerbehebung

**Upload stoppte.** Entsperren Sie bei Bedarf Vault und prüfen Sie die Verbindung. Wiederholen Sie mit aktivem Tab. Prüfen Sie vor möglichem Duplikat, ob die Datei schon erscheint.

**Nach Ablegen erscheinen nur Einzeldateien.** Der Browser nimmt einzelne Dateien neben einem Ordner an, überspringt aber dessen Baum und Unterinhalte. Prüfen Sie den aktuellen verschlüsselten Ordner. Laden Sie benötigte Einzeldateien direkt hoch. Werten Sie die übersprungene Hierarchie nicht als fertigen Upload.

**Download öffnet sich nicht.** Warten Sie den Browser-Download ab und wiederholen Sie bei entsperrtem Vault. Vergleichen Sie Größe mit dem Listeneintrag. Prüfen Sie eine passende lokale App für diesen Dateityp.

**Ein Teammitglied sieht die Datei nicht.** Prüfen Sie Zugriff auf denselben verschlüsselten Bereich. Normale Workspace-Mitgliedschaft oder ein gewöhnlicher Freigabelink gewährt allein keinen Vault-Entschlüsselungszugriff.

## Weitere Anleitungen

- [dosya Vault verstehen](/files/vault-overview)
- [dosya Vault einrichten und entsperren](/files/vault-setup)
- [Vault-Zugriff wiederherstellen](/files/vault-recovery)
- [Dateien aus normalem Speicher herunterladen](/uploading/download-files)
