---
{
  "articleId": "hc-remote-download-start",
  "locale": "de",
  "revision": 2,
  "title": "Einen Download per URL über einen direkten Link starten",
  "summary": "Starten Sie einen Serverabruf über eine direkte HTTPS-Datei-URL. Wählen Sie den dosya-Zielordner und beheben Sie Ablehnungen zu Berechtigung, Größe, Kontingent oder URL.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts, apps/api/src/lib/ingest/register.ts im Quellcode geprüft. Keine externe URL und keinen Produktions-Workspace abgerufen. Am 2026-12-18 für die tarifabhängigen Grenzen für Downloads per URL in apps/api/src/lib/remote-download/daily-cap.ts überarbeitet.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "Download per URL direkter Link",
    "Serverseitiger Datei-Upload",
    "Cloud-Speicher Datei per URL abrufen",
    "dosya Grenzen für Downloads per URL"
  ],
  "sourceRevision": 6,
  "sourceHash": "3a8b4cd9b1a7cfdf7b289cfddeceed185d7f0f7173e3bcec9849f7ce5deafb5d"
}
---
Beim Download per URL ruft dosya eine öffentliche HTTPS-Datei auf den eigenen Servern ab und legt sie im gewählten Workspace-Ordner an. Die Datei läuft nicht über Ihre Browserverbindung. Nach dem Start können Sie die Seite schließen.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Downloadstart mit direkter HTTPS-Datei-URL, Stammordner oder gewähltem Zielordner, Abrufschaltfläche und eingereihter Zeile." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Senden Sie eine direkt abrufbare HTTPS-Datei an den gewünschten Ordner. Prüfen Sie, ob dosya einen eingereihten Download auf dem Server anlegt. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen und Grenzen

Ihre Rolle muss das Hinzufügen von Dateien am Ziel erlauben. Mitglieder mit Ordnerbeschränkung können Downloads nur in ihrem erlaubten Teilbaum abrufen. Speicherkontingent, Dateigrößenobergrenze, erlaubte oder gesperrte Endungen und Sicherungssperren des Workspace gelten vor dem Abruf oder beim Abschluss.

Die Quelle muss eine öffentlich auflösbare `https`-URL sein, die Dateidaten mit positiver Größe liefert. Freigabeseiten von Google Drive oder Dropbox sind HTML und werden abgelehnt. Besorgen Sie stattdessen einen direkten Downloadlink. dosya folgt höchstens **5 Weiterleitungen** und prüft jedes Ziel erneut auf private Adressen.

Wie viele Downloads Sie ausführen können, hängt vom Tarif des Workspace-Inhabers ab. Im Tarif Kostenlos und in einem bezahlten Tarif mit ausstehender Zahlung laufen pro Workspace höchstens **3** Downloads gleichzeitig, und in einem rollierenden Zeitraum von **24 Stunden** dürfen **20** gestartet werden. Bezahlte Tarife, Testphasen eingeschlossen, erlauben **30** gleichzeitige Downloads pro Workspace und haben keinen Tageszähler pro Workspace. Jeder Tarif zählt außerdem die Downloads, die in allen Workspaces desselben Inhaberkontos gestartet werden: bis zu **1.000** in rollierenden 24 Stunden, sofern wir mit Ihnen keine andere Grenze vereinbart haben. Ausblenden alter Zeilen gibt in keinem der beiden Zähler einen Platz frei.

Die Leiste am unteren Rand der Linkkarte zeigt den Zähler, der für Sie gilt, etwa **4 von 20 in den letzten 24 Stunden**. Ein Workspace im Tarif Kostenlos sieht dort außerdem den Link **Jetzt upgraden**, solange er unter 80 Prozent seiner Grenze liegt. Ab 80 Prozent ergänzt die Leiste **Ihr Tageslimit ist fast erreicht.** Ist die Grenze ausgeschöpft, zeigt sie **Tageslimit erreicht.** mit **Der nächste Platz wird in** und einer Zeitangabe, und **Datei abrufen** bleibt bis dahin deaktiviert. Während Downloads laufen, zeigt das Fortschritts-Popover am Seitenleisteneintrag **Integrationen** denselben Zähler.

Quellen mit Teilabrufen und starkem ETag dürfen bis zu **1 TB** groß sein. Ohne Fortsetzung gilt **10 GiB**. Eine kleinere Workspace-Grenze kann beide Fälle ablehnen.

## Schritte

1. Wechseln Sie in den Ziel-Workspace und öffnen Sie **Integrationen → Direktdownload**.
2. Fügen Sie die direkte URL im Feld mit `https://example.com/big-file.zip` ein.
3. Lassen Sie für den Workspace-Stammordner **Stammordner** ausgewählt oder öffnen Sie damit **In Ordner herunterladen**. Wählen Sie einen bestehenden Ordner und **Auswählen**.
4. Wählen Sie **Datei abrufen**. dosya prüft zuerst URL, gemeldete Größe, Inhaltstyp, Teilabrufe, Kontingent und Workspace-Richtlinien.
5. Warten Sie auf **Download gestartet** mit **dosya ruft die Datei für Sie ab. Sie können diese Seite schließen.** Eine neue Zeile erscheint mit Status **queued**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="dosya-Downloadseite mit URL-Feld, Zielordnerauswahl, Abrufschaltfläche und Downloadtabelle." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Startseite verbindet URL-Eingabe, Zielauswahl und ersten Wartestatus in einer Ansicht für den gewählten Workspace. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn der Start abgelehnt wird

- **Der Download ließ sich nicht starten. – You don't have permission to add files** verlangt eine andere Rolle oder ein anderes Ziel.
- **That looks like a web page, not a file – paste a direct link to the file itself** bedeutet, dass die Quelle HTML geliefert hat.
- **The server didn't report a file size, so this link can't be fetched** bedeutet, dass dosya keine erforderliche positive Größe ermitteln konnte.
- **This address isn't allowed** schützt vor privaten, Loopback- oder anderweitig unzulässigen Netzwerkzielen.
- **This file is too large to fetch** bezeichnet die Grenze der Übertragungsart: 1 TB bei fortsetzbaren Teilabrufen oder 10 GiB beim Datenstrom.
- **Only 3 downloads can run at once - wait for one to finish** ist die Parallelitätsgrenze im Tarif Kostenlos. In einem bezahlten Tarif nennt die Meldung 30. **Daily limit of 20 remote downloads reached** ist der Zähler pro Workspace im Tarif Kostenlos und endet erst, wenn frühere Starts aus dem rollierenden Tag fallen. **Daily limit of 1,000 remote downloads per account reached** ist der kontoweite Zähler, der in jedem Tarif gilt.
- **Folder not found in this workspace** bezeichnet ein veraltetes, gelöschtes oder fremdes Ordnerziel.

Der Dateiname stammt bevorzugt aus `Content-Disposition`, sonst aus der endgültigen URL. Er wird auf ein Pfadsegment mit höchstens 200 Zeichen bereinigt. Bei gleichem Namen erhält die neue Datei einen Zusatz wie `report (2).pdf`. Die vorhandene Datei bleibt erhalten.

## Erwartetes Ergebnis

Die Startmeldung erscheint. Die neueste Zeile nennt den bereinigten Namen mit Status `queued`, null übertragenen Bytes und gespeichertem Workspace-Ziel. Unter Dateien erscheint erst dann eine Datei, wenn der Server **Fertig** erreicht und das vollständige Objekt angelegt hat.

## Weitere Anleitungen

- [Eine Datei per URL herunterladen](/integrations/remote-download)
- [Speichergrenzen verstehen](/uploading/storage-usage)
