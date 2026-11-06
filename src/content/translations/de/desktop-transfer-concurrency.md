---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "de",
  "revision": 1,
  "title": "Parallelität der Desktop-Übertragungen anpassen",
  "summary": "Legen Sie Parallelität und Bandbreitenlimits der Desktop-Synchronisierung fest. Prüfen Sie tatsächliche Worker-Zahlen und Durchsatz, ohne den Computer zu überlasten.",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von `apps/desktop/src/renderer/pages/SyncPage.tsx`, `apps/desktop/src/main/sync/types.ts`, `transfer-concurrency.ts` und laufenden Semaphor-Änderungen in `index.ts` am 2026-10-14 geprüft. Produktivverhalten wurde für diese Überarbeitung nicht erprobt.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "Parallelität der Desktop-Übertragungen",
    "Erweiterte Desktop-Synchronisierung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
Stimmen Sie unter **Synchronisierung → Einstellungen** das Übertragungstempo auf die CPU-, Arbeitsspeicher-, Datenträger- und Netzlast ab. **Max. gleichzeitige Übertragungen** nennt 1–10 als Bereich, die Vorgabe ist 3. Das ist der empfohlene Betriebsbereich: Aktuell lässt sich jede positive Zahl speichern, auch über 10 und mit Nachkommastellen. Die Einstellung wirkt sofort nach dem Speichern auf das Modul. Laufende Arbeit braucht keinen Neustart.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="Desktop-Schritte: Max concurrent transfers ändern, Einstellung speichern und laufenden Übertragungsfortschritt prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Legen Sie die Grundparallelität in den Synchronisierungseinstellungen fest und speichern Sie. Beurteilen Sie tatsächliche Uploads oder Downloads, statt nur die Zahl zu betrachten. <a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Bevor Sie beginnen

- Lassen Sie wichtige Ordner beim Test unverändert. Nutzen Sie ein Paar mit mehreren entbehrlichen Dateien, damit mehr als eine Übertragung zugleich möglich ist.
- Notieren Sie vor Änderungen **Max. gleichzeitige Übertragungen**, **Upload-Limit (KB/s)** und **Downloadgrenze (KB/s)**.
- Das Paar darf weder **Pausiert**, **Offline**, **Wartet**, **Aktion erforderlich** noch **Berechtigung nötig** sein. Parallelität umgeht diese Zustände nicht.
- Die Einstellung gilt geräteweit für die Synchronisierung und hängt nicht von Workspace-Rolle oder Tarif ab. Das angemeldete Mitglied braucht weiterhin Lese- und Schreibberechtigung für die Cloud-Dateien.

## Schritte

1. Öffnen Sie **Synchronisierung** → **Einstellungen** und suchen Sie **Max. gleichzeitige Übertragungen**.
2. Geben Sie eine ganze Zahl von **1** bis **10** ein, wie im Zahlenfeld angegeben. Beginnen Sie mit der Vorgabe **3**. Nutzen Sie bei begrenzter Rechnerleistung oder Netzkapazität 1–2. Erhöhen Sie schrittweise, solange Gerät und Netz gut reagieren. Beim Speichern und im Modul werden zwar positive Bruchzahlen und Werte über 10 akzeptiert, aber nicht als unterstützte Einstellungen validiert. Dadurch können unerwartete Worker-Zahlen entstehen.
3. Wird die Übertragung durch die Bandbreite begrenzt, setzen Sie **Upload-Limit (KB/s)** oder **Downloadgrenze (KB/s)**. **0** bedeutet unbegrenzt. Jedes Limit gilt gemeinsam für alle Übertragungen, nicht je Datei.
4. Wählen Sie **Einstellungen speichern**. Es erscheint **Synchronisierungseinstellungen gespeichert**. Die App speichert die Raten als Bytes pro Sekunde und passt die laufende Übertragungsbegrenzung an.
5. Kehren Sie zur **Übersicht** zurück. Wählen Sie beim Testpaar **Jetzt synchronisieren** und beobachten Sie den Fortschritt. Die Live-Zeile kann Prozent, Datei- oder Byte-Zahlen, Tempo und Restzeit zeigen. Unterscheiden Sie unter **Aktivität** zwischen Scannen, Abgleich und der Übertragung von Dateidaten.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Sync Activity der dosya-Desktop-App mit zeitgestempelten Aktionen zur Bewertung geänderter Parallelität." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Activity zeigt, ob das Paar abgleicht, scannt, hoch- oder herunterlädt, während Sie das neue Übertragungsbudget prüfen. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Die Zahl legt die Grundkapazität fest und garantiert nicht ständig genau so viele Netzanforderungen. Die allgemeine Synchronisierung nutzt den gespeicherten positiven Wert für ihr paarübergreifendes Übertragungssemaphor. Direkte vorsignierte Gruppen runden zuerst ab und leiten daraus größere Worker-Pools ab: Standard- oder gemischte Dateien nutzen `min(12, max(2, floor(setting) × 2))`. Dateien bis **256 KiB** können bis zur doppelten Standardzahl nutzen, höchstens 16. Bei der Vorgabe 3 sind die Gruppengrenzen 6 Standard- und 12 Kleinstdatei-Worker. Einzeldateien, Scannen, API-Drosselung und Bandbreitenlimits können Kapazität ungenutzt lassen.

## Erwartetes Ergebnis

Nach **Einstellungen speichern** läuft ein ausgelasteter Testzyklus mit der neuen Geräteeinstellung weiter. Dateien erreichen das vom Modus bestimmte Ziel und die App bleibt bedienbar. Für abgeleitete Direktupload-Worker gibt es keinen eigenen Zähler. Prüfen Sie fertige Dateien, Tempo und Fehler, statt die Parallelität aus einem Fortschrittsbalken abzuleiten.

## Fehlerbehebung

**Der Wert verhält sich unerwartet.** Kehren Sie zu einer ganzen Zahl von 1 bis 10 zurück. Das Feld nennt diesen Bereich, erzwingt aber weder den Höchstwert noch eine ganze Zahl. Verwenden Sie hier nicht null für unbegrenzt. Nur in den beiden Bandbreitenfeldern bedeutet null unbegrenzt.

**Ein höherer Wert ist langsamer.** Stellen Sie den alten Wert wieder her. Viele kleine Dateien, konkurrierende Datenträgerzugriffe, Server-Anfragelimits oder ein gemeinsames Bandbreitenlimit können mehr Worker wirkungslos machen. Eine Zeile mit **Wartet** wird nach der Server-Wiederholungszeit fortgesetzt.

**Übertragungen wirken weiter nacheinander.** Mehrere geeignete Dateien müssen zugleich bereit sein. Eine große Datei, eine Scanphase, ein Konflikt oder eine Warteschlange mit einer Datei zeigen keine parallele Arbeit.

**Einstellungen gespeichert, Dateien aber gescheitert.** Öffnen Sie in der **Übersicht** die Anzeige **N Dateien nicht synchron** und lesen Sie die Dateifehler. Parallelität behebt weder Berechtigungen, Speicherlimits, Sperren noch unzugängliche lokale Pfade.

## Weitere Anleitungen

- [Synchronisierung prüfen](/desktop/sync-issues)
- [Modus wählen](/desktop/sync-modes)

