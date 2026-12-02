---
{
  "articleId": "hc-personas",
  "locale": "de",
  "revision": 4,
  "title": "Personen mit Personas finden und benennen",
  "summary": "Personas auf Ihrem Gerät aktivieren, Personen auf Fotos benennen, Gruppen korrigieren oder entfernen und verschlüsselte Gesichtsdaten und Workspace-Einstellungen verwalten.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-08 lokal anhand des Quellcodes geprüft: apps/web/src/pages/personas/index.tsx, apps/web/src/pages/personas/first-run.tsx, apps/web/src/pages/personas/persona.tsx, apps/web/src/pages/settings/personas.tsx, apps/web/src/components/personas/name-field.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/i18n/messages/en.json und src/pages/biometric-data-policy.astro. Nicht getestet wurden das Lesen von Gesichtern auf Geräten, die Synchronisierung zwischen Geräten, die Weitergabe von Löschungen und die Erkennungsgenauigkeit. Die verlinkte Richtlinie ist die Repository-Fassung vom 2026-11-01.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas",
    "Personen auf Fotos",
    "Gesichtserkennung",
    "Personen benennen",
    "biometrische Daten",
    "auf dem Gerät"
  ],
  "sourceRevision": 2,
  "sourceHash": "92f6dcc09e7d2fc39a5bff146320bd92eac1bf2e9d81f4bf12f2fd1df408a8c5"
}
---
Personas gruppiert Fotos nach den Personen, die darauf zu sehen sind. Sie können den Gruppen Namen geben und ihre Fotos später finden. Die Funktion ist in allen Tarifen einschließlich Kostenlos verfügbar. Sie bleibt aus, bis Sie sie selbst in einem Workspace aktivieren.

## Schritte: Personas aktivieren

1. Wählen Sie den Workspace und öffnen Sie **Personas** in der Seitenleiste unter Dateien. In der Mobil-App finden Sie es im Seitenmenü des Tabs **Dateien**.
2. Wählen Sie **Lesen auf diesem Gerät starten**.
3. Richten Sie eine Vault-Passphrase ein, wenn Sie dazu aufgefordert werden, oder entsperren Sie Vault mit Ihrer vorhandenen Passphrase. Bewahren Sie Ihren Notfallcode sicher auf. [Mehr über Vault](/files/vault-overview).
4. Lassen Sie dosya während des Lesens in einem sichtbaren Browser-Tab geöffnet. Die Fortschrittskarte zeigt **Read … photos on this device**. Smartphones können auch im Hintergrund lesen, siehe [Personas auf dem Smartphone](/files/personas-read-on-phone), und die Desktop-App liest, solange sie geöffnet ist, siehe [Personas am Computer](/files/personas-read-on-computer).

Das Ergebnis gehört Ihnen. Ihre Aktivierung schaltet Personas nicht für andere Workspace-Mitglieder ein und teilt Ihre Namen und Gruppen nicht mit ihnen.

Mit **Pausieren** und **Fortsetzen** auf der Fortschrittskarte steuern Sie das Lesen auf diesem Gerät. Zeigt die Seite **Dieser Browser kann keine Fotos lesen. Ihre anderen Geräte schon.** (oder in den Apps **This device can't read photos**), verwenden Sie ein anderes unterstütztes Gerät zum Lesen oder folgen Sie [Personas reparieren, wenn keine Fotos gelesen werden](/files/personas-not-reading). Personen, die Ihre anderen Geräte gefunden haben, kann dieser Browser trotzdem anzeigen.

Personas liest Standbilder, auf die Sie zugreifen dürfen. Videos, Vault-Dateien, ausgeblendete oder passwortgeschützte Fotos, gesperrte Ordner, der Papierkorb und von Ihnen ausgenommene Ordner bleiben außen vor.

## Person benennen und finden

1. Öffnen Sie eine Person in **Personas**.
2. Wählen Sie **Benennen** neben einer unbenannten Person.
3. Geben Sie einen Namen mit 1 bis 60 Zeichen ein. Wählen Sie **Speichern** oder drücken Sie die Eingabetaste. Verwenden Sie keinen Namen, der bereits einer anderen Person zugewiesen ist.
4. Verwenden Sie das Suchfeld oben in der App oder drücken Sie Command+K auf dem Mac beziehungsweise Ctrl+K unter Windows. Geben Sie den Anfang des Namens ein und wählen Sie die Person unter **Personen**. [Mehr zur Suche](/files/search-files).

Zum Umbenennen wählen Sie den Stift neben dem Namen. Ihre Namen und Korrekturen werden über den verschlüsselten Personenindex mit Ihren eigenen angemeldeten Geräten geteilt.

## Gruppe korrigieren

Wenn ein Foto der falschen Person zugeordnet ist, öffnen Sie sein Menü **Fotooptionen** und wählen Sie **Nicht diese Person** oder **Nicht {name}**. Das korrigiert die Gruppierung, ohne das Foto zu löschen.

Wenn zwei Gruppen dieselbe Person zeigen, öffnen Sie eine und wählen Sie **Vereinen mit …**. Wählen Sie die passende Person und prüfen Sie im Dialog zum Vereinen die Angaben zu Name und Titelbild.

Mit **Titelbild ändern** wählen Sie ein anderes Foto für die Person. Alternativ wählen Sie **Als Titelbild** im Menü eines Fotos.

## Person entfernen oder Index löschen

Um eine Person zu entfernen, öffnen Sie ihre Seite, wählen Sie **Person entfernen** und bestätigen Sie mit **Person entfernen**. Gesichtsmerkmale und Name werden aus Ihrem Index entfernt. Ihre Fotos bleiben erhalten. Der Index merkt sich die entfernten Gesichter, damit dieselbe Person beim erneuten Lesen der Fotos nicht gleich wieder auftaucht.

Die Einstellungen für den Workspace finden Sie unter **Personas-Einstellungen**:

- **Auf diesem Gerät lesen** pausiert oder setzt das Lesen hier fort.
- **Ausgenommene Ordner → Ordner hinzufügen** lässt die Fotos des gewählten Ordners in Personas aus.
- Wenn Sie **Personas in diesem Workspace** ausschalten oder **Meine Personen in diesem Workspace löschen** wählen, erscheint eine Bestätigung. **Ausschalten und löschen** entfernt Ihre Personen, Namen und Korrekturen für diesen Workspace.

Die Löschung erreicht Ihre anderen Geräte bei deren nächster Synchronisierung. Das Ausschalten von Personas löscht keine Fotos.

## Gesichtsdaten und Datenschutz

Gesichter werden auf Ihrem Gerät gelesen. Die Gesichtserkennung läuft nicht auf den Servern von dosya. Ihr Personenindex wird vor dem Verlassen des Geräts verschlüsselt. dosya kann die für die Synchronisierung gespeicherten Gesichter, Gruppen und Namen nicht lesen.

Ihre Vault-Passphrase oder Ihr Notfallcode entsperrt den Indexschlüssel. Wenn Sie beides verlieren, kann dosya Namen und Gruppen nicht wiederherstellen. Ihre Geräte können die Fotos erneut lesen und einen neuen Index erstellen.

Die [Biometrie-Richtlinie](https://dosya.dev/biometric-data-policy/) erläutert Gesichtsdaten, Zugriff, Löschung und Ihre Verantwortung bei Fotos anderer Personen. Laut dieser Richtlinie können gelöschte verschlüsselte Daten bis zu 30 Tage in Wiederherstellungssicherungen verbleiben.

## Erwartetes Ergebnis

Nachdem Ihr Gerät geeignete Fotos gelesen hat, zeigt Personas Gruppen zum Benennen und Korrigieren. Ihre eigenen Geräte können den verschlüsselten Index synchronisieren, ohne die Namen mit anderen Workspace-Mitgliedern zu teilen.

## Weitere Anleitungen

- [Dateien im richtigen Workspace suchen](/files/search-files)
- [dosya Vault verstehen](/files/vault-overview)
- [Dateien mit Smart Search finden](/files/smart-search)
