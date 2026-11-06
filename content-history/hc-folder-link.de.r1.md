---
{
  "articleId": "hc-folder-link",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Ordner mit einem Link freigeben",
  "summary": "Erstellen und testen Sie eine URL für einen Cloud-Ordner. Berücksichtigen Sie aktuelle Unterordner, verborgene oder gesperrte Inhalte, reine Ansicht und ZIP-Grenzen.",
  "category": "sharing",
  "articleSlug": "folder-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/folders/[id]/share.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/visibility.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/archive-entries.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/download-session.ts und gezielten Ordnerfreigabetests geprüft. Bestätigt: Rollen-/Unterbaumregeln, dynamischer Inhalt, Ausschlusszählung, verborgene und gesperrte Wurzeln/Nachfahren, Wirkungslosigkeit persönlicher Entsperrung, reine Ansicht, 10.000 Einträge/5 GiB je Archiv, 10 ZIP-Versuche je Stunde, je ein Zählplatz für Archiv und Vorschau-Datensitzung, Free-Grenzen und getrennte Ergebnisse für Linkerstellung und E-Mail-Versand. Aktuelle Ordnerfreigabe-Aufnahme weiterhin zutreffend.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-share-disable-downloads",
    "hc-revoke-link",
    "hc-file-request"
  ],
  "keywords": [
    "Cloud-Ordner per Link freigeben",
    "URL zur Ordnerfreigabe",
    "freigegebenen Ordner als ZIP herunterladen",
    "Ordnerlink nur ansehen",
    "Unterordner sicher freigeben",
    "Cloud-Ordner zustellen"
  ],
  "sourceRevision": 4,
  "sourceHash": "0a8e505791c81482dfc709322f2a988969c19c29da6fd4a47150f4529e9db98e"
}
---
Ein Freigabelink für einen Ordner gibt Empfängern eine Adresse zu zulässigen Dateien und Unterordnern des Cloud-Ordners. Er zeigt den aktuellen Inhalt, kein festes Abbild. Spätere Ergänzungen können erscheinen. Verborgene und vollständig gesperrte Nachfahren bleiben bei jedem Aufruf oder Download ausgeschlossen.

## Vor dem Start

- Wählen Sie den gewünschten Workspace und laden Sie alle Zustellinhalte vollständig hoch.
- Nutzen Sie möglichst einen eigenen Zustellordner. Ein Arbeitsordner kann später hinzugefügte zulässige Dateien über dieselbe URL offenlegen.
- Ihre Rolle braucht **Freigabelinks erstellen** und Ordnerzugriff. Ein ordnerbeschränktes Mitglied darf nur ein Ziel im zugewiesenen Unterbaum freigeben.
- Ein Link betrifft einen Ordnerbaum. Der Dialog kombiniert weder mehrere Ordner noch einen Ordner mit einzeln gewählten Dateien.
- Entscheiden Sie über öffentlichen Zugriff, Passwort, benannte E-Mail-Empfänger oder reine Ansicht.

## Schritte

1. Öffnen Sie **Dateien** und suchen Sie den Ordner in seinem übergeordneten Ordner. Wählen Sie über Zeilen-/Kartenmenü oder Rechtsklick **Teilen**.
2. Prüfen Sie den Ordnernamen. Der Dialog öffnet **Per E-Mail**. Wählen Sie **Per Link**, wenn alle Personen mit URL öffnen dürfen.
3. Prüfen Sie **Gültig für**. Wählen Sie **1 Stunde**, **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage**, **Eigenes Datum …** oder **Nie**. Workspace- und Free-Obergrenzen können die gespeicherte Frist verkürzen.
4. Öffnen Sie bei Bedarf **Weitere Einstellungen**:
   - **Link-Passwort (optional)** verlangt mindestens acht Zeichen.
   - **Nur ansehen.** erlaubt Ordnernavigation und zulässige Vorschauen ohne Ordner-ZIP oder normalen Dateidownload.
   - **Fotometadaten entfernen.** entfernt Position, Kamera und Aufnahmezeit aus ausgelieferten Fotos. Originale bleiben unverändert.
   - **Download-Obergrenze (optional)** erlaubt ganze Zahlen von 1 bis 10.000. Eine erfolgreiche ZIP über **Download all** verbraucht einen Zählplatz, nicht einen je Datei. Auch die erste Datensitzung einer zulässigen Dateivorschau verbraucht einen Platz, selbst bei reiner Ansicht. Spätere Range-Abrufe derselben Datei in der signierten einstündigen Sitzung nutzen denselben Platz.
5. Lesen Sie den Ausschlusshinweis. Er zählt verborgene oder vollständig gesperrte Elemente je einmal. Ein ausgeschlossener Ordner wird nicht in alle Nachfahren aufgelöst.
6. Schließen Sie den gewählten Versandweg ab:
   - Bei **Per Link**: **Link erstellen** wählen, auf **Freigabelink erstellt** warten, URL über Kopiersymbol sichern und **Fertig** wählen.
   - Bei **Per E-Mail**: höchstens 50 Adressen eingeben, über **Nur diese Personen können den Link öffnen.** entscheiden und **Senden** wählen. Lesen Sie Versandanzahl und nicht erreichte Adressen. Der Dialog setzt sich zurück und schließt ohne URL-Ergebnis.
7. Öffnen Sie **Freigabe → Von mir** und die gespeicherte Ordnerzeile. Prüfen Sie als Inhaber die erfassten Einstellungen und URL. E-Mail-Empfänger haben ihre Einladungen schon erhalten.
8. Öffnen Sie die URL privat. Prüfen Sie jeden gewünschten Unterordner und das Fehlen verborgener oder vollständig gesperrter Zweige. Bestätigen Sie konfigurierte Passwort- oder E-Mail-Codeprüfungen.
9. Laden Sie bei erlaubten Downloads eine Beispieldatei herunter. Nutzen Sie **Download all** nur, wenn Archivgröße und Verbrauch eines Zählplatzes vertretbar sind. Testen Sie bei nur einem Platz weder Dateivorschau noch Archiv. Erhöhen Sie die Grenze zum Test oder lassen Sie die einzige Datensitzung dem Empfänger.
10. Stellen Sie bei **Per Link** die geprüfte URL manuell und das Passwort möglichst getrennt zu. Korrigieren Sie bei **Per E-Mail** gescheiterte Adressen und wiederholen Sie den Versand. Erwarten Sie dort kein Kopieren-und-Fertig-Ergebnis.

<figure class="help-screenshot">
  <a href="/screenshots/folder-share-2026-10-10.webp">
    <img src="/screenshots/folder-share-2026-10-10.webp" alt="Teilen-Dialog für den Ordner Client delivery: Per Link ausgewählt, ein verborgener oder gesperrter Inhalt ausgeschlossen und Link erstellen bereit." width="454" height="442" loading="lazy" decoding="async" />
  </a>
  <figcaption>Diese Ordnerfreigabe lässt einen verborgenen oder vollständig gesperrten Nachfahren aus. Prüfen Sie die Anzahl vor <strong>Link erstellen</strong> und testen Sie den erhaltenen Baum privat. <a href="/screenshots/folder-share-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die getestete URL zeigt den gewünschten aktuellen Ordnerbaum ohne die im Hinweis gezählten verborgenen oder vollständig gesperrten Nachfahren. Sie bietet nur Vorschauen und Downloads gemäß Freigabelink- und Zieleinstellungen. Der Empfänger tritt dem Workspace nicht bei.

## Inhalt für Empfänger

Die öffentliche Ordnerseite listet zulässige Nachfahren, ohne Besucher als Workspace-Mitglieder aufzunehmen. Neue zulässige Inhalte unter dem freigegebenen Stammordner können über dieselbe aktive URL erscheinen. Umbenennen und Verschieben im Baum werden bei erneuter Auflösung berücksichtigt.

Folgende Inhalte werden nicht regulär ausgeliefert:

- Verborgene Dateien und Ordner sowie der Zweig unter einem ausgeschlossenen verborgenen Ordner.
- Elemente mit **Full lock**, auch Nachfahren unter vollständig gesperrten Vorfahren.
- Aus dem aktiven Workspace-Baum gelöschte Elemente.
- Normale Downloads eines Nachfahren mit **Nur ansehen**. Er kann weiter Vorschauen erlauben, entfällt aber aus dem ZIP-Archiv.

Wird der freigegebene Stammordner für den Linkersteller verborgen oder später mit **Full lock** gesperrt, fällt die gesamte URL aus. Entfernen dieses Zustands kann einen noch gültigen, nicht widerrufenen Link wiederherstellen. Persönliches einstündiges Entsperren eines Mitglieds stellt öffentlichen Zugriff nicht her. Diese persönliche Freigabe gilt nicht für die URL.

## Grenzen für Ordner-ZIPs

**Download all** streamt eine ZIP-Datei mit den aktuell über den Link zulässigen Nachfahren.

- Höchstens 10.000 Archiveinträge.
- Höchstens 5 GiB Gesamtgröße der Quelldateien.
- Höchstens 10 Ordner-ZIP-Anfragen je Stunde für denselben Link und dieselbe Client-IP.
- Ohne zulässige Inhalte folgt **There is nothing in this folder to download**.
- Zu viele Einträge melden **Too many files to archive at once (max 10000)**.
- Übergröße meldet **Archive too large (max 5 GiB)**.
- Reine Ordneransicht meldet **This folder is view-only. Downloads are not allowed.**.

Die vollständige Quellgröße des Archivs wird vor Streaming gegen das tägliche öffentliche Freigabekontingent des Free-Inhabers geprüft. Free-Konten erhalten je 10 GiB pro UTC-Tag über alle eigenen öffentlichen Links. Eine Link-Download-Obergrenze wird einmal für die ganze ZIP beansprucht. Ein vor Beginn abgelehntes Archiv zählt nicht als erfolgreiche Zustellung. Ordnerauflistung allein beansprucht keinen Datenplatz, eine zulässige Nachfahrenvorschau dagegen schon.

Teilen Sie einen zu großen Ordner auf oder lassen Sie Empfänger erlaubte Dateien einzeln abrufen. Ein durchsuchbarer großer Baum passt nicht zwingend in eine ZIP-Datei.

## Tarif-, Richtlinien- und Zugriffsregeln

- Im Free-Tarif sind fünf aktive Links und höchstens sieben Tage je Link erlaubt. Widerrufene und abgelaufene Zeilen geben einen Platz frei.
- Workspace-Einstellungen können Freigaben sperren, Passwörter verlangen, Standardgültigkeit setzen oder eine kürzere Höchstfrist vorgeben.
- **Per Link** ist für jede Person mit URL öffentlich. **Per E-Mail** mit **Nur diese Personen können den Link öffnen.** verlangt von jeder eingeladenen Adresse einen E-Mail-Einmalcode.
- Ziele außerhalb des erlaubten Bereichs melden **This folder is outside the folder you're confined to**.
- Verborgene Wurzeln melden **Folder not found**. Ein konfigurierter gesperrter Vorfahr meldet **This folder is inside a locked folder and cannot be shared**, eine gesperrte Wurzel **This folder is fully locked and cannot be shared**.
- Persönliches Entsperren erfüllt keine dieser öffentlichen Linksperrprüfungen.

## Widerruf und spätere Ordneränderungen

Öffnen Sie **Freigabe → Von mir** und widerrufen Sie die Zeile des betreffenden Ordner-Freigabelinks, um die Zustellung zu beenden. Der Widerruf wirkt sofort und ist für dieses Token endgültig. Er löscht weder Ordner noch andere Ziel-URLs und holt keine heruntergeladenen ZIP-Dateien zurück.

Wird der Ordner aus dem für den Freigabelink auflösbaren Ziel verschoben oder gelöscht, endet die Zustellung. Ergänzte Inhalte können automatisch erscheinen. Widerrufen Sie den Freigabelink daher, bevor Sie den Ordner für andere Arbeit nutzen.

## Fehlerbehebung

**Link erstellen** meldet einen gesperrten Ordner. Ein konfiguriertes **Full lock** auf Stammordner oder Vorfahr sperrt den öffentlichen Zugriff. Persönliches Entsperren umgeht die Sperre nicht. Bitten Sie den berechtigten Inhaber, sie zu ändern oder eine genehmigte Zustellkopie an anderer Stelle bereitzustellen.

**Der Empfänger sieht weniger Nachfahren als der Inhaber.** Vergleichen Sie private Empfängeransicht mit Ausblendungs- und Sperreinstellungen. Die Vorprüfung zählt ausgeschlossene verborgene oder vollständig gesperrte Elemente, verrät Besuchern aber absichtlich keine Namen.

**Download all** fehlt. Prüfen Sie zuerst **Nur ansehen**. Reine Ansicht auf Zielebene kann die betroffene Datei auch sperren, wenn der Ordnerlink selbst Downloads erlaubt.

**Die ZIP-Erstellung scheitert, einzelne Dateien lassen sich öffnen.** Ordnen Sie die Meldung der Grenze für 10.000 Einträge, 5 GiB, stündliche Versuche, Link-Downloadanzahl oder Free-Übertragung zu. Wiederholen Sie abgelehnte Größen nicht ständig. Teilen Sie die Zustellung auf.

**Eine neue Datei erscheint unerwartet.** Ordnerlinks lösen Inhalte dynamisch auf. Verschieben Sie fremdes Material außerhalb des freigegebenen Stammordners oder widerrufen Sie die URL und erstellen Sie einen eigenen Zustellordner.

## Häufige Fragen

### Kann ich nur ausgewählte Dateien eines Ordners freigeben?

Nutzen Sie einen Freigabelink für bis zu 100 ausgewählte Dateien oder einen eigenen Ordner für die gewünschte Auswahl. Eine Ordner-URL bildet ihren zulässigen aktuellen Baum ab.

### Kann ich den Ordner auf E-Mail-Adressen beschränken?

Ja. Wählen Sie **Per E-Mail**, fügen Sie höchstens 50 Empfänger hinzu und lassen Sie **Nur diese Personen können den Link öffnen.** aktiv. Jeder bestätigt den Zugriff mit einem E-Mail-Code.

### Löscht der Widerruf des Freigabelinks den Ordner?

Nein. Nur dieser öffentliche Freigabelink endet. Quellordner und Workspace-Zugriff bleiben bis zu einer gesonderten Änderung bestehen.

## Weitere Anleitungen

- [Sicheren Freigabelink erstellen](/sharing/create-link)
- [Freigabelink-Passwort hinzufügen](/sharing/password-link)
- [Ordnerdownloads deaktivieren](/sharing/share-disable-downloads)
- [Ordner-Freigabelink widerrufen](/sharing/revoke-link)
- [Dateien über eine Ordneranfrage sammeln](/sharing/file-request)
