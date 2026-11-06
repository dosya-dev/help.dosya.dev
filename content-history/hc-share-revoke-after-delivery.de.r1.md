---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink nach Zustellung widerrufen",
  "summary": "Prüfen Sie den Zugriffsverlauf eines zugestellten Links und widerrufen Sie den Link unter Freigabe. Empfänger verlieren endgültig den Zugriff; das Protokoll bleibt erhalten.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx und apps/api/src/pages/api/shares/[id]/revoke.ts geprüft. Keine URL in Produktion widerrufen. Begrenzte Quellprüfung am 2026-10-23 anhand von apps/api/src/pages/api/shares/[id]/revoke.ts und apps/web/src/pages/share-analytics.tsx: Der Widerruf wird vor der Erfolgsantwort gespeichert. Ein clientseitiger Anfragefehler belegt nicht, dass keine Änderung erfolgte. Ausdrückliche Ablehnung von ungewisser Antwort unterschieden. Erneute Prüfung der genauen URL und ihres Status verlangt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Live-URL widerrufen.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "Freigabelink widerrufen",
    "Dateifreigabe stoppen",
    "zugestellten Link deaktivieren",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Widerrufen Sie einen Link nach abgeschlossener Zustellung, bei einem falschen Empfängerkreis oder wenn der Zugriff vor Ende der Gültigkeit enden muss. Der Widerruf ist endgültig: Dieselbe URL lässt sich nicht wiederherstellen. Ihr Zugriffsverlauf bleibt für berechtigte Workspace-Mitglieder zugänglich.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Zugestellten Link schließen: Zugriffe prüfen, Widerruf bestätigen und die Antwort Gone der alten URL kontrollieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie zuerst den Aktivitätsverlauf. Nutzen Sie die endgültige Aktion nur für den Link, dessen Zustellung enden soll. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen und Zugriffsgrenzen

Wer den Link erstellt hat, darf ihn mit **Eigene Freigabelinks ansehen** in der eigenen Rolle widerrufen. Mit **Alle Freigabelinks ansehen** darf eine Rolle den Link eines Teammitglieds widerrufen. Workspace-Mitgliedschaft allein reicht nicht. Mitglieder mit Beschränkung auf einen Ordnerteilbaum dürfen kein Ziel außerhalb davon verwalten. Bei ausgeblendeten Zielen kann **Share link not found** erscheinen, ohne deren Existenz offenzulegen.

Widerruf ist in der Webliste **Freigabe**, auf der Web-Linkanalyse und in der mobilen Linkansicht möglich. Die beiden Webdialoge nutzen **Widerrufen** oder **Link widerrufen**. Mobil lautet die Frage **Diesen Link widerrufen?**.

## Schritte

1. Öffnen Sie **Freigabe**. Finden Sie die zugestellte URL mit **Von mir**, Statusfiltern und Dateiname.
2. Wählen Sie zur Entscheidung über abgeschlossene Zustellung die Zeile für die Analyse. Prüfen Sie **Zugriffsprotokoll**, **Aufrufe** und **Downloads**. Neueste Ereignisse stehen zuerst.
3. Bestätigen Sie angezeigten Dateinamen und Linkstatus. Widerrufen Sie keine ähnlich benannte aktive Zustellung.
4. Wählen Sie in der Weblisten-Zeile **Freigabelink widerrufen**, in der Analyse **Link widerrufen**. Tippen Sie mobil in der Linkansicht auf **Widerrufen**.
5. Lesen Sie die Warnung: Alle mit dem Link verlieren sofort Zugriff. Die Aktion lässt sich nicht rückgängig machen.
6. Bestätigen Sie **Widerrufen**. Warten Sie im Web auf **Link widerrufen — Der Freigabelink funktioniert nicht mehr.**, mobil auf **Widerrufen**.
7. Öffnen Sie die alte URL in einem abgemeldeten Fenster. Der Empfängerendpunkt liefert nun `410 Gone`. Eine spätere Neuerstellung erzeugt eine andere Adresse.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="dosya-Seite Freigabe mit aktiven und widerrufenen Links sowie Widerrufsaktion je Zeile für zugestellte Links." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie Status und Zielname zusammen ab, bevor Sie die endgültige Aktion in der Zeile ausführen. <a href="/screenshots/share-links-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Nach dem Widerruf

Der Empfänger verliert sofort den Zugriff auf Vorschauen und Downloads, auch wenn die Gültigkeit noch läuft oder die Download-Obergrenze nicht ausgeschöpft ist. Der Analysedatensatz bleibt sichtbar, das Diagramm kann den Widerrufstag markieren und das Zugriffsprotokoll bleibt erhalten. Widerrufen Sie daher nach der Zustellung, statt Belege zu löschen.

**Already revoked** mit Status 409 bedeutet, dass eine andere Sitzung den Link zuerst widerrufen hat. **You don't have permission to revoke this share link** bedeutet, dass der Rolle der nötige Zugriff auf eigene oder alle Links fehlt. **Associated resource not found** meldet ein entferntes Ziel, das zur Autorisierung benötigt wird. Eine ausdrückliche Serverablehnung lässt den Link durch diese Anfrage unverändert. Bei einer verlorenen oder ungewissen Antwort kann der Widerruf bereits erfolgt sein. Öffnen Sie vor einem erneuten Versuch die genaue URL in einem frischen, abgemeldeten Fenster und laden Sie den Status unter **Freigabe** neu.

## Erwartetes Ergebnis

Der Eintrag unter **Freigabe** zeigt **Widerrufen**. Die alte URL liefert `410 Gone`. Frühere Aufrufe und Downloads bleiben für Mitglieder lesbar, die weiterhin die Analyse dieses Links ansehen dürfen.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Passwort hinzufügen](/sharing/password-link)
