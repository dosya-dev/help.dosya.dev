---
{
  "articleId": "hc-file-request",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage für Kunden erstellen",
  "summary": "Erstellen Sie eine Dateianfrage für Kunden. Legen Sie Ziel und Grenzen fest, testen Sie die öffentliche Seite und prüfen Sie jede erhaltene Datei im Workspace.",
  "category": "sharing",
  "articleSlug": "file-request",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/lib/upload-request/title-folder.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/files.purge.unit.test.ts, Routen für mehrteilige Anfragen, src/pages/upload-request/[token].astro und gezielten Anfragetests am Quellcode geprüft. Bestätigt: aktuelle Beschriftungen für Inhaber und Gäste, Rollen, Link-/E-Mail-Modi, Einladungen an 100 Adressen, standardmäßig eigene Ordner pro hochladender Person, Titelordner, Zielbeschränkungen, Passwörter, Gültigkeit, Anfrage-/Workspace-Grenzen, öffentliche Fehlermeldungen, Empfangsbelege, endgültige Löschung beim öffentlichen Zurückziehen und endgültiger Anfragewiderruf. Vorhandene Aufnahmen des gesamten Vorgangs sind weiterhin korrekt. Begrenzte Korrektur der Übergabe an Gäste am 2026-10-26 anhand von src/pages/upload-request/[token].astro (Identitätsfelder, addFiles, preflight, showClosed und Belegdarstellung), apps/api/src/pages/api/upload-request/[token]/files.ts und der aktuellen Anleitung request-upload geprüft. Der Upload angenommener Dateien beginnt beim Hinzufügen automatisch; optionale Identitätsangaben erfolgen vorher. Der Empfang wird durch den ausgestellten Beleg bestätigt. Frühere Einreichungen werden über Browser oder Empfänger-Token erkannt. Veraltete Screenshots vorgemerkter Dateien und Received-Zeilen entfernt. Die Belegabbildung vom 2026-10-12 wurde geprüft und nur für den passenden Belegzustand wiederverwendet. Aussagen zu Ablehnungen durch Browser/Server und Testplätzen korrigiert. Das lastReviewed-Datum des Gesamtartikels bleibt unverändert. Es wurde weder eine echte Anfrage noch ein echter Upload durchgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-recipients",
    "hc-request-manage",
    "hc-create-link"
  ],
  "keywords": [
    "Dateianfrage für Kunden erstellen",
    "Dateien ohne Konto empfangen",
    "Upload-Link für Kunden",
    "Dateianfrage Cloud",
    "Dokumente von Kunden sammeln",
    "Zielordner Dateianfrage"
  ],
  "sourceRevision": 6,
  "sourceHash": "d457e1879b513448645663fb48f1a2b81d60191c044fd89389e0340968fbefc3"
}
---
Mit einer Dateianfrage können Kunden Dateien in das von Ihnen festgelegte Ziel hochladen, ohne Ihrem dosya-Workspace beizutreten. Wählen Sie in **Dateianfragen** die Aktion **Neue Anfrage**, dann **Per Link** oder **Per E-Mail**. Legen Sie Annahmeregeln fest und testen Sie die Empfängerseite vor wichtigen Lieferungen.

Ein Freigabelink gibt vorhandene Dateien nach außen weiter. Nutzen Sie [Freigabelink erstellen](/sharing/create-link), wenn Empfänger Dateien aus Ihrem Workspace öffnen sollen.

## Bevor Sie beginnen

- Wählen Sie den Workspace für eingehende Dateien. Eine Anfrage benötigt die Berechtigung **Dateien hochladen**, da ihre URL diese an Personen außerhalb des Workspaces weitergibt.
- Wählen Sie ein vorhandenes, sichtbares Ziel innerhalb Ihres erlaubten Ordnerbaums. **Full lock** am Ordner oder einem übergeordneten Ordner blockiert öffentliche Uploads, auch wenn Sie ihn persönlich für eine Stunde entsperrt haben.
- Prüfen Sie den noch verfügbaren Speicher im Tarif des Inhaberkontos und die Workspace-Speichergrenze. Dateianfragen haben keinen eigenen Speicher. Angenommene Daten werden auf das normale Speicherkontingent des Workspaces angerechnet.
- Wählen Sie eine öffentlich nutzbare URL oder Einladungen per E-Mail. **Per Link** erfordert kein Konto. **Per E-Mail** akzeptiert bis zu 100 gültige Adressen pro Anfrage und sendet Einladungen.
- Bereiten Sie eine harmlose Testdatei vor. Ein erfolgreicher Test belegt Speicher und einen Platz unter **Max. Dateien**. Planen Sie Platz für Test- und Kundendateien ein. Normales Löschen durch den Inhaber gibt den Dateiplatz der Anfrage nicht wieder frei.

## Schritte

### Anfrage erstellen

1. Öffnen Sie **Dateianfragen** und wählen Sie **Neue Anfrage**. Auf einer leeren Seite öffnet **Anfrage erstellen** denselben Dialog **Dateianfrage**.
2. Wählen Sie unter **Dateianfrage** den passenden Reiter:
   - **Per Link** erstellt eine URL zum Kopieren und Weitergeben.
   - **Per E-Mail** benötigt mindestens einen Eintrag unter **E-Mail-Adressen** und sendet eine Einladung. Verteilen Sie mehr als 100 Adressen auf mehrere Anfragen.
3. Geben Sie unter **Titel (optional)** und **Nachricht (optional)** genau an, welche Dokumente Sie benötigen, wie sie benannt sein sollen und welche Frist gilt. Tragen Sie keine Kontozugangsdaten ein.
4. Legen Sie unter **Passwort (optional)** ein gemeinsames Passwort für die URL fest, falls nötig. Nach Entfernen äußerer Leerzeichen muss es mindestens acht Zeichen haben.
5. Setzen Sie **Gültig bis** auf **Nie**, **1 Tag**, **7 Tage**, **30 Tage** oder **90 Tage**. Voreingestellt ist **7 Tage**. Das Gültigkeitsende stoppt neue Uploads und löscht keine erhaltenen Dateien.
6. Wählen Sie **Upload-Ziel**. **Hauptebene des Workspaces** bedeutet für uneingeschränkte Mitglieder die Workspace-Hauptebene, für Rollen mit Ordnerbeschränkung deren zugewiesenen Ausgangsordner.
7. Prüfen Sie **Eigener Ordner pro hochladender Person**. Die Einstellung ist standardmäßig aktiv:
   - Bei vorhandenem Titel erstellt dosya im Ziel zunächst einen neuen Ordner mit diesem Namen, nötigenfalls mit einem Zusatz wie „(2)“.
   - Jeder Browser erhält einen eigenen Unterordner. Der Name wird in dieser Reihenfolge bestimmt: eingegebener Name, eingeladene Adresse der Empfänger-URL, eingegebene E-Mail-Adresse, Name des abgelegten Ordners oder sechsstellige Gastreferenz.
   - Ist die Einstellung deaktiviert, werden eingereichte Pfade direkt im Ziel abgelegt. Diese Einstellung lässt sich im Web-Editor nach der Erstellung nicht mehr ändern. Erstellen Sie für eine andere Ordnerstruktur eine neue Anfrage.
8. Öffnen Sie für strengere Regeln **Weitere Einstellungen**:
   - **Erlaubte Dateiendungen** akzeptiert eine kommagetrennte Liste wie `.pdf, .docx, .jpg`. Der Browser lehnt fehlende oder unzulässige Endungen ab. Geprüft wird der Name, nicht der Inhalt.
   - **Max. Dateigröße (MB)** begrenzt jede Datei, nicht die gesamte Einreichung.
   - **Max. Dateien** zählt angenommene Dateien aller Personen. Gleichzeitige Versuche reservieren Plätze atomar, damit auch zwei gleichzeitige Zugriffe auf den letzten Platz die Grenze nicht überschreiten.
9. Wählen Sie bei **Per Link** die Aktion **Link erstellen**, speichern Sie die URL unter **Anfragelink** und wählen Sie **Fertig**. Wählen Sie bei **Per E-Mail** die Aktion **Anfrage senden** und warten Sie auf **Anfrage gesendet**.

<figure class="help-screenshot">
  <a href="/screenshots/request-settings-2026-10-10.webp">
    <img src="/screenshots/request-settings-2026-10-10.webp" alt="Dialog Request files zum Erstellen eines Kundenlinks: By link, Root als Workspace-Ziel und Generate link sind markiert." width="454" height="604" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie <strong>By link</strong>. Prüfen Sie Ziel und Anfrageregeln, bevor Sie <strong>Generate link</strong> wählen. <a href="/screenshots/request-settings-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-created-2026-10-10.webp">
    <img src="/screenshots/request-created-2026-10-10.webp" alt="Erstellte Dateianfrage für Kunden mit Request link, Copy und Done." width="454" height="298" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sichern Sie die vollständige Anfrage-URL mit <strong>Copy</strong>. Wählen Sie erst danach <strong>Done</strong>, um das Ergebnis zu schließen. <a href="/screenshots/request-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

### Öffentliche Upload-Seite testen

1. Fügen Sie die erzeugte Kunden-URL in ein privates Browserfenster ein. Vergleichen Sie die Workspace-Identität, Titel, Nachricht, Frist und freie Dateiplätze mit dem Formular des Inhabers.
2. Geben Sie bei Bedarf das Anfragepasswort ein und wählen Sie **Entsperren**. Die Zugriffsfreigabe gilt für diese Anfrage 30 Minuten. Das Anfragepasswort ist vom dosya-Kontopasswort unabhängig.
3. Füllen Sie vor dem Hinzufügen von Dateien optional **Your name (optional)** und gegebenenfalls **Your email (optional)** aus. Diese Angaben helfen beim Ordnen. Eingetippte Werte bestätigen keine Identität.
4. Prüfen Sie Name, Inhalt und Größe der Testdatei auf Ihrem Gerät. Nutzen Sie **Browse files**, **Choose a folder** oder **Drop files here**. Auf Touchgeräten erscheinen eventuell **Photo library**, **Take a photo** und **Browse files**. Angenommene Dateien werden beim Hinzufügen, Ablegen oder Einfügen automatisch hochgeladen. Es gibt keine separate Upload-Schaltfläche.
5. Beobachten Sie **This transfer**. Aktive Zeilen zeigen übertragene Bytes und den Fortschritt in Prozent, abgelehnte den Grund. Wartende oder abgelehnte Zeilen haben **Entfernen**, aktive Übertragungen **Abbrechen**. Der Upload kann bereits laufen. Ein Abbruch beweist nicht, dass keine Datei den Server erreicht hat.
6. Lassen Sie die Seite offen, bis der grüne Beleg mit **has this file** oder **has these _N_ files** den Empfang beim Anfragenden bestätigt. Er enthält empfangene Datenmenge, lokales Datum mit Uhrzeit und Anfragereferenz. Ein Dateiname in der Warteschlange oder eine Prozentanzeige allein bestätigt keinen Empfang.
7. Endet die Passwortfreigabe während einer langen Übertragung, geben Sie das Passwort unter **Your access timed out** erneut ein und wählen Sie **Unlock and continue**. Lesen Sie bei anderen Fehlern die Meldung in der Zeile und die [Upload-Anleitung](/sharing/request-upload), bevor Sie es erneut versuchen. Bei unklarem Ergebnis prüfen Sie frühere Einreichungen und das Ziel des Inhabers, bevor Sie dieselbe Datei erneut hinzufügen.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp">
    <img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Beispielbeleg mit dem Anfragenden, empfangener Datenmenge, Zeit und Referenz. Darüber erscheint separat eine abgelehnte Datei." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der grüne Beleg bestätigt angenommene Dateien. Darüber kann weiterhin eine Zeile mit einer abgelehnten Datei stehen. Prüfen Sie die erfolgreich hochgeladenen Dateien, bevor Sie dem Kunden den vollständigen Empfang bestätigen. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

### Empfangene Dateien prüfen

1. Kehren Sie zu **Dateianfragen** zurück und öffnen Sie die Anfragedetails. Laden Sie bereits offene Reiter neu.
2. Vergleichen Sie die vorgesehenen Dateinamen und Größen mit den empfangenen Einträgen. Gesamtgröße, Zeitpunkt und Anfragereferenz des Belegs helfen beim Zuordnen. Der Beleg führt nicht jeden Dateinamen auf.
3. Öffnen Sie **Dateien** und prüfen Sie das Ziel. Prüfen Sie bei aktivierten Einzelordnern die Titel- und Personenordner, statt die Datei direkt auf der gewählten Ebene zu erwarten.
4. Bestätigen Sie dem Kunden die Lieferung erst, wenn beide Seiten denselben empfangenen Eintrag meinen. Frühere Einreichungen werden über ein Browser-Cookie oder einen persönlichen Einladungslink zugeordnet. Beides macht einen eingegebenen Namen nicht zum Identitätsnachweis.

<figure class="help-screenshot">
  <a href="/screenshots/request-owner-receipt-2026-10-10.webp">
    <img src="/screenshots/request-owner-receipt-2026-10-10.webp" alt="Anfragedetails des Inhabers mit abgeschlossenem Upload client-example.txt, Größe und Angaben zur Einreichung." width="1160" height="720" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der Inhaber bestätigt die Lieferung in der Tabelle hochgeladener Dateien und prüft dieselbe Datei im Zielordner. <a href="/screenshots/request-owner-receipt-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Der Kunde sieht den ausgestellten Beleg. Der Inhaber sieht Dateinamen und Größe in Bytes in den Anfragedetails. Die Datei liegt in der gewählten Zielstruktur. Der Upload belegt normalen Workspace-Speicher und macht den Kunden nicht zum Mitglied.

## Grenzen und zugehörige Fehlermeldungen

Die Annahmeregeln der Anfrage sowie die Tarif- und Workspace-Speichergrenzen gelten gemeinsam. Die strengere Grenze hat Vorrang.

<div class="help-table" role="region" aria-label="File request limits and responses; scroll horizontally on narrow screens" tabindex="0">

| Bedingung | Antwort im Browser oder beim Upload |
| --- | --- |
| Anfrage geschlossen | **This request was closed** |
| Frist verstrichen | **This request has expired** |
| Dateianzahl erreicht | **This request has reached its file limit.** |
| Dateigrößenregel verletzt | **File is too large. Maximum size is N.N MB** |
| Dateiendung abgelehnt | Browser: **.ext is not accepted here - send …**; beim Upload eventuell: **File type .ext is not allowed. Accepted: …** |
| Dateiendung fehlt bei aktivem Filter | **This file has no extension, so its type cannot be checked** |
| Ziel später mit Full lock gesperrt | **This upload request can no longer accept files.** |
| Workspace-Speicher voll | Ablehnung wegen Speichergrenze. Der Inhaber muss Kapazität freigeben oder den Tarif ändern. |

</div>

Der Browser prüft die Regeln vor dem Start, der Server prüft die aktuellen Regeln beim Upload erneut. Andere Clients können seit dem Laden der Seite freie Dateiplätze oder Speicherkapazität verbraucht haben.

Leere Anfragefelder setzen keine Grenzen für Dateiendungen, einzelne Dateigrößen oder die Dateianzahl. Aufgrund des Speicherkontingents des Inhaberkontos und der Workspace-Gesamtgrenze können eingehende Daten trotzdem abgelehnt werden. **Nie** entfernt nur die Frist und schafft keinen zusätzlichen Speicher.

## Sammlung verwalten oder beenden

Die Detailseite bietet **Link kopieren**, **Bearbeiten**, **Empfänger**, die Dateitabelle und bei aktiver Anfrage **Widerrufen**. Bereits abgeschlossene Uploads werden nicht erneut anhand neuer Regeln geprüft. Ein geändertes Ziel verschiebt frühere Einreichungen nicht.

Ein Widerruf ist endgültig und stoppt künftige Anfragen für einteilige und mehrteilige Uploads. Er benachrichtigt erfasste Empfänger. Bereits hochgeladene Workspace-Dateien und das Protokoll des Inhabers bleiben erhalten. Lesen Sie vor dem Löschen [Dateianfrage bearbeiten oder schließen](/sharing/manage-file-request).

## Fehlerbehebung

**Die Anfrage lässt sich nicht in einem Ordner erstellen.** Prüfen Sie, ob er existiert, im zugewiesenen Ordnerbaum liegt und für Ihre Rolle sichtbar ist. Verborgene Ziele erscheinen als nicht vorhanden. Full lock liefert `folder_locked`. Persönliches Entsperren wird bewusst nicht berücksichtigt, da die öffentliche URL länger als diese Freigabe besteht.

**Eine Einladung kam nicht an.** Die Anfrage kann trotz eines späteren Versandfehlers bestehen. Kopieren Sie ihre URL aus **Dateianfragen**, prüfen Sie die Adresse und senden Sie über die Empfängeraktionen erneut, ohne ein zweites Ziel für eingehende Dateien anzulegen.

**Der Absender sieht einen Dateinamen, aber keinen Beleg.** Angenommene Dateien werden automatisch hochgeladen. Bitten Sie den Absender, die Uploadseite offen zu lassen und den Fortschritt oder Ablehnungsgrund zu prüfen. Ein Name unter **This transfer** bestätigt keinen Empfang. Prüfen Sie nach einem unklaren Verbindungsende die Details und das Ziel vor einem neuen Versuch, um Duplikate zu vermeiden.

**Der Kunde sieht eine Speicherablehnung.** Nur Workspace-Mitglieder können Kapazität freigeben, die Workspace-Grenze erhöhen oder den Inhabertarif ändern. Anmeldung oder ein anderer Browser helfen externen Personen nicht.

**Ein großer Upload stoppte nach Widerruf, Gültigkeitsende oder neuer Zielsperre.** Diese Regeln werden während mehrteiliger Uploads geprüft. Verlängern Sie bei Bedarf die Frist, um wieder Dateien zu sammeln, oder erstellen Sie nach dem Aufheben der Sperre eine neue Anfrage. Ein widerrufenes Token bleibt ungültig.

## Häufige Fragen

### Brauchen Kunden ein dosya-Konto?

Nein. Die öffentliche Anfrage-URL erlaubt Uploads gemäß Passwort, Frist, Ziel und Dateiregeln.

### Ist eine Dateianfrage durch E-Mail-Versand privat?

Über eine Einladung lässt sich ein erfasster Empfänger zuordnen. Eine normale Anfrage-URL öffnet jedoch jedem die öffentliche Seite, sofern sie nicht durch ein Passwort gesichert ist. Geben Sie sensible Anfrageadressen vorsichtig weiter.

### Können hochladende Personen eingereichte Dateien entfernen?

Solange die Anfrage nutzbar ist, kann dieselbe Person **Entfernen** sehen. Die Bestätigung löscht Datei, Versionen, Freigabe-Einträge und deren gespeicherte Objekte endgültig. Die Datei erscheint dabei nicht unter **Gelöscht**. Weder die hochladende Person noch der Inhaber können die Datei aus dem dosya-Papierkorb zurückholen. Normales **Löschen** durch den Inhaber unter **Dateien** funktioniert anders: Der zunächst gelöschte Eintrag erscheint unter **Gelöscht** und unterliegt bis zur endgültigen Löschung der Workspace-Aufbewahrung.

## Verwandte Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Grenzen für Dateianfragen festlegen](/sharing/request-limits)
- [Empfänger einladen und Einreichungen verfolgen](/sharing/request-recipients)
- [Anfrage bearbeiten oder schließen](/sharing/manage-file-request)
- [Abgelehnte Einreichung prüfen](/sharing/troubleshoot-file-request)
