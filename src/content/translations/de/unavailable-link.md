---
{
  "articleId": "hc-unavailable-link",
  "locale": "de",
  "revision": 1,
  "title": "Nicht verfügbaren Freigabelink prüfen",
  "summary": "Ordnen Sie die Freigabemeldung ihrer Ursache zu: Gültigkeit, Widerruf, Löschung, Sperren, Empfänger- oder Passwortprüfung, Download-Regeln, Länderregeln oder Übertragungskontingent.",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von src/components/share/ShareShell.astro, src/lib/share-viewers/util.ts, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/pages/api/files/[id]/lock.ts geprüft. Bestätigt: öffentliche Meldungen, Prüfreihenfolge, 30-Minuten-Passwort- und Empfängerfreigaben, Sperren bei falschem Passwort, Wiederzugriff erst nach Entfernung/Änderung der konfigurierten vollständigen Sperre, keine Wirkung der persönlichen einstündigen Mitgliedsfreigabe auf öffentliche Links, unterschiedliche Aktionen bei widerrufenen/abgelaufenen Links, endgültiger Widerruf, Download-Obergrenze, reine Ansicht, 10 GB je UTC-Tag im Free-Tarif und Ordnerarchivgrenzen. Vorhandene Aufnahmen zu ungültigen und widerrufenen Links geprüft und weiterhin zutreffend.",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "Freigabelink nicht verfügbar",
    "Freigabelink abgelaufen",
    "Freigabelink widerrufen",
    "Passwortfehler bei Dateifreigabe",
    "privaten Empfänger bestätigen",
    "Download-Obergrenze erreicht",
    "Freigabelink nur ansehen"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
Öffnen Sie die genaue URL in einem privaten Browserfenster. Wählen Sie anhand der Überschrift oder Download-Meldung die Abhilfe. Eine verfügbare Freigabeseite kann Downloads absichtlich sperren. Unterscheiden Sie deshalb „Link nicht zu öffnen“ von „Element nicht herunterzuladen“.

## Schritte

### Erste Prüfungen als Empfänger

1. Kopieren Sie die vollständige URL erneut. Lange Freigabeadressen können in E-Mail oder Chat über Zeilen umbrechen.
2. Öffnen Sie ein privates Fenster, damit alte Passwort- oder Empfänger-Cookies die aktuelle Prüfung nicht überspringen.
3. Notieren Sie genaue Überschrift, Meldung und Zeit. Veröffentlichen Sie die private URL nicht.
4. Bestätigen Sie Absender und gewünschte Datei über einen vertrauten Kanal.

### Meldung und Ursache zuordnen

| Sichtbare Meldung | Bedeutung | Nächster Schritt |
| --- | --- | --- |
| **Link expired** | Die Gültigkeitsfrist ist vorbei | Der Inhaber öffnet das Ziel unter **Dateien** und erstellt über **Teilen** einen Ersatz |
| **Link revoked** | Der Inhaber hat dieses Token endgültig beendet | Erfragen Sie eine neue Freigabe-URL |
| **File deleted** | Das Ziel besteht nicht mehr als aktive Datei | Der Inhaber muss es wiederherstellen oder erneut freigeben |
| **Region restricted** | Die Länderregel des Workspaces lehnt den Anfrageort ab | Der Inhaber muss die Liste erlaubter oder gesperrter Länder prüfen |
| **This file was shared privately** | Nur benannte Empfängeradressen sind erlaubt | Geben Sie die genau eingeladene Adresse ein und bestätigen Sie den E-Mail-Einmalcode |
| **This file is password protected** | Ein separates Freigabelink-Passwort ist nötig | Geben Sie das Passwort des Absenders ein |
| **This content has been locked by its owner** | Ziel oder übergeordneter Ordner wurden nach der Freigabe vollständig gesperrt | Ein berechtigter Inhaber muss die konfigurierte Einstellung **Full lock** entfernen oder ändern |
| **Link unavailable** | Token, verborgenes Ziel oder anderer gesperrter Zustand werden nicht näher offengelegt | Bitten Sie den Inhaber, Link und Element unter **Freigabe → Von mir** zu prüfen |

Empfängerbeschränkte Links mit Passwort verlangen zuerst E-Mail-Bestätigung und danach das Passwort. Jede erfolgreiche Freigabe gilt in diesem Browser 30 Minuten. In einem anderen Browser oder nach Ende der Freigabe wird die jeweilige Prüfung wiederholt.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="Öffentliche dosya-Freigabeseite mit Link revoked: Der Inhaber hat diese Freigabe-URL widerrufen." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong> ist für diese URL endgültig. Soll wieder Zugriff möglich sein, muss der Absender einen anderen Link erstellen und verteilen. <a href="/screenshots/share-link-revoked-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

### Als Inhaber unter Freigabe prüfen

1. Öffnen Sie **Freigabe**, wählen Sie **Von mir** und filtern Sie nach **Alle**, damit beendete Zeilen sichtbar bleiben.
2. Suchen Sie das Element und öffnen Sie seine Linkdetails. Vergleichen Sie die angezeigte URL mit der vom Empfänger genutzten.
3. Lesen Sie **Status**, **Gültig bis**, **Zugriff**, **Passwort** und **Downloads**. Mehrere unabhängige Links können dieselbe Datei oder denselben Ordner betreffen.
4. Öffnen Sie das Ziel unter **Dateien**. Es muss aktiv, für den Linkersteller sichtbar und ohne vollständige Sperre auf Ziel oder übergeordnetem Ordner sein.
5. Prüfen Sie bei beschränktem Link die Einladungsliste. Der Empfänger muss eine gelistete Adresse nutzen. Weiterleitung allein fügt ihn nicht hinzu.
6. Nutzen Sie **Link kopieren** nur bei aktiver Zeile. Widerrufene Details bieten **Neuen Link erstellen**. Abgelaufene Details bieten weder Gültigkeitseditor noch Ersatzschaltfläche. Suchen Sie das Ziel unter **Dateien**, nutzen Sie **Teilen** und testen Sie die neue URL vertraulich vor Versand.

Entfernen oder Ändern von **Full lock** auf Ziel oder übergeordnetem Ordner oder erneutes Sichtbarmachen kann einen noch aktiven Link reaktivieren: Öffentlicher Zugriff wird je Anfrage neu geprüft. Entsperren durch ein Mitglied gewährt nur diesem angemeldeten Mitglied eine Stunde Zugriff. Es ändert weder die konfigurierte Sperre noch anonymen öffentlichen Zugriff. Widerruf ist endgültig. Widerrufene Details bieten **Neuen Link erstellen**, abgelaufene Links erfordern Ersatz vom Ziel unter **Dateien** aus.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Öffentliche dosya-Freigabeseite mit Link expired: Die Freigabe-URL ist nicht mehr verfügbar." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Eine abgelaufene URL bedient keine neuen Anfragen. Die Datei bleibt im Workspace gespeichert, sofern der Inhaber sie nicht separat löscht. <a href="/screenshots/share-link-expired-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Seite öffnet sich, Download scheitert

**`This file is view-only. Downloads are not allowed.`** Der Absender erlaubt nur Ansicht. Unterstützte Inhalte können im Browser öffnen, die Originaldatei bleibt zurückgehalten. Bitten Sie für eine lokale Kopie um einen Link mit Download-Freigabe.

**`This folder is view-only. Downloads are not allowed.`** Der Ordner lässt sich durchsuchen. Seine Archivaktion ist durch die Linkeinstellung des Absenders deaktiviert.

**`This link has reached the number of downloads its sender allowed.`** Die Download-Obergrenze ist erreicht. Zähler werden atomar durchgesetzt. Der Inhaber muss Zugriff neu erstellen oder ändern, statt den Empfänger weiter versuchen zu lassen.

**`This link's owner has reached their free plan's daily share-transfer allowance.`** Im Free-Tarif gelten für jeden Inhaber insgesamt 10 GB ausgehende Übertragungen je UTC-Tag über alle seine öffentlichen Freigabelinks. Empfänger können nach Zurücksetzen erneut versuchen. Ein Upgrade erlaubt ungezählte Freigabeübertragungen.

**`Too many files to archive at once (max 10000)` oder `Archive too large (max 5 GiB)`.** Der Ordner ist erreichbar, aber sein aufgeklappter Inhalt passt nicht in eine ZIP-Datei. Bitten Sie um kleinere freigegebene oder gepackte Ordner.

Ein erfolgreicher Aufruf garantiert keinen Download. Passwort-, Empfänger- und Linkprüfungen erlauben die Seite. Reine Ansicht, Download-Obergrenze und tägliches Übertragungskontingent bestimmen, ob Bytes heruntergeladen werden dürfen.

## Passwort- und Empfängerzugriff wiederherstellen

- Ein falsches Linkpasswort meldet **Incorrect password**. Entsperren erlaubt fünf Versuche je Token und IP in 15 Minuten. Zusätzlich sperrt der Link nach aufeinanderfolgenden Fehlern. Raten Sie nicht weiter. Erfragen Sie das aktuelle Passwort.
- E-Mail-Bestätigung und Passwortzugriff sind unabhängig. Keine Prüfung ersetzt die andere.
- Die Adresse muss eingeladen sein. Ein Einmalcode belegt Postfachzugriff, ohne ein dosya-Konto zu verlangen.
- Empfänger- oder Passwortfreigaben enden nach 30 Minuten. Während längerer Nutzung kann die Prüfung erneut erscheinen, ohne dass der Link widerrufen wurde.

## Erwartetes Ergebnis

Der Empfänger erhält den vorgesehenen Zugriff über eine aktive getestete URL oder den genauen Grund, den nur der Inhaber beheben kann. Der Inhaber weiß, ob die alte URL wieder nutzbar werden kann oder Ersatz verteilt werden muss.

## Grenzen der Wiederherstellung

Ende der Gültigkeit oder Widerruf löschen die Quelldatei nicht. Ein beendeter Link beendet keine anderen aktiven Links zum selben Ziel. Bereits heruntergeladene, exportierte oder aufgenommene Kopien lassen sich nicht zurückholen. Prüfen Sie unerwarteten Zugriff über Linkaktivität und vertrauliche Supportangaben. Ersetzen oder widerrufen Sie Zugangsdaten zeitnah, wenn die URL den vorgesehenen Empfängerkreis verlassen hat.

## Weitere Anleitungen

- [Sicheren Freigabelink erstellen](/sharing/create-link)
- [Gültigkeit eines Links festlegen](/sharing/link-expiry)
- [Freigabe-URL widerrufen](/sharing/revoke-link)
- [Für benannte Empfänger freigeben](/sharing/named-recipients)
- [Downloads eines Links deaktivieren](/sharing/share-disable-downloads)
- [Linkaktivität prüfen](/sharing/link-activity)
- [Freigabelink-Passwort ändern](/sharing/share-change-password)
