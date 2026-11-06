---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "de",
  "revision": 1,
  "title": "Vertrauliche Dateizustellung prüfen",
  "summary": "Prüfen Sie Empfängerkreis, Passwort, Gültigkeit, Download-Regeln, Empfängerbestätigung, Ereignisbelege und abschließenden Widerrufsstatus einer vertraulichen Freigabe.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand lokaler Freigabeliste, Analyse, Widerrufsroute, öffentlicher Linkauflösung und Autorisierungstests geprüft: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Keine laufende Produktionszustellung geändert.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "Zustellung prüfen",
    "vertrauliche Freigabe",
    "Linkzugriff prüfen",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
Eine Zustellprüfung verbindet aktuelle Linkeinstellungen mit gespeicherten dosya-Belegen. Sie kann die Bestätigung einer Adresse bei einer beschränkten Freigabe sowie Aufrufe oder Downloads zeigen. Sie belegt nicht, wer das Gerät bediente, und holt keine heruntergeladene Kopie zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Vertrauliche Zustellung prüfen: Linkidentität, Empfängerbeschränkungen, Sicherheitseinstellungen, Ereignisgrenzen und endgültigen Widerruf abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beziehen Sie die Prüfung auf einen Link. Trennen Sie Einstellungen von beobachteten Ereignissen. Beenden Sie Zugriff nur, wenn Belege und geschäftliche Entscheidung dafür sprechen. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im Browser **Freigabe → Von mir** und finden Sie die genaue Zustellung. Gleichen Sie Dateiname, Region, Gültigkeit und Status ab. Notieren Sie Aufruf- und Download-Gesamtzähler aus **Aufrufe** dieser Zeile. Halten Sie bei ähnlichen Namen die Route `/shared/{link_id}` oder Freigabe-URL als Prüfkennung fest.
2. Wählen Sie die Zeile und prüfen Sie Element, Ersteller und Alter im Kopfbereich. Steht an der URL **Für alle mit der URL zugänglich** oder **Auf N eingeladene Adressen beschränkt**? Bei vertraulichen Inhalten identifiziert ein öffentlicher Link seinen Empfängerkreis auch mit getrennt mitgeteiltem Passwort nicht.
3. Lesen Sie **Link-Einstellungen**. Halten Sie End- oder Gültigkeitszeit, **Passwort**, **Zugriff** und **Downloads** fest. Bei **Nur ansehen** bietet die Empfängeroberfläche keinen Download, bei **Erlaubt** schon. Die Analyse zeigt weder Download-Obergrenze noch verbleibende Downloads oder den Gesamtzähler aus **Freigabe**.
4. Vergleichen Sie bei beschränkter Freigabe **Eingeladen** mit genehmigten Adressen. **Verifiziert** bedeutet mindestens eine Einmalcode-Bestätigung vor Auslieferung von Bytes. **Ungeöffnet** heißt, dass keine Bestätigung gespeichert ist. Es garantiert weder Zustellung noch Lesen einer Einladungs-E-Mail.
5. Wählen Sie unter **Zugriffe im Verlauf** den passenden Zeitraum **7 T.**, **30 T.** oder **90 T.**. Das Diagramm zeigt darin tägliche erste Aufrufe und Downloads. Es ersetzt keine Gesamtzähler aus **Freigabe**: Erste Aufrufe werden dedupliziert. Der Zeitraum filtert die übrigen Analysebereiche nicht.
6. Prüfen Sie **Zugriffsprotokoll**. Neueste Zeilen stehen zuerst. Höchstens 25 werden geladen. **Angezeigte Ereignisse: X von Y** zeigt, ob ältere Belege fehlen. Sichern Sie für Ihre private Prüfnotiz benötigte Zeit, **Geöffnet**- oder **Heruntergeladen**-Ereignis, undurchsichtige achtstellige Besucherkennung, verfügbares Land und ermittelte Gerätebezeichnung.
7. Trennen Sie Empfängerbestätigung von Ereignissen. Die Datenbank ordnet Aufruf-/Download-Zeilen keiner eingeladenen E-Mail-Adresse zu. Kein Einzelereignis belegt, welcher benannte Empfänger handelte. Öffentliche Links liefern noch weniger Identität: Eindeutige Reichweite stammt aus nicht umkehrbaren IP-Hashes.
8. Gleichen Sie Auffälligkeiten mit Gültigkeitsende, Download-Regeln und erwarteten Empfängerzeiten ab. Land kann bei älterem oder nicht zuordenbarem Verkehr fehlen. Derselbe Hash ergänzt keinen ersten Aufruf. Die Länderübersicht nutzt nur geladene Zugriffszeilen. Dokumentieren Sie diese Grenzen neben jedem Schluss.
9. Soll die Zustellung zugänglich bleiben, ändern Sie nichts am Link und notieren Sie seinen Status. Muss sie enden, wählen Sie **Widerrufen**, öffnen Sie **Diesen Link widerrufen?** und lesen Sie: Alle mit dem Link verlieren bei Bestätigung sofort Zugriff. Das Protokoll bleibt erhalten. **Nicht rückgängig zu machen.**
10. Bestätigen Sie **Link widerrufen**. Erfolg meldet **Link widerrufen — Der Freigabelink funktioniert nicht mehr.** Die öffentliche URL liefert `410 Gone`. Der Analysedatensatz bleibt befugten Prüfenden zugänglich. Widerruf holt keine bereits auf Empfängergeräten gespeicherten Dateien zurück.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Zustellbelege vergleichen: Empfängerbestätigung, anonyme Ereignisse, aktuelle Einstellungen und nach Widerruf erhaltener Verlauf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Notieren Sie Beleggrenzen zusammen mit dem Ergebnis: Die Bestätigung nennt eine Adresse. Einzelne Aufruf- und Download-Zeilen bleiben anonym. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Rollen und Fehlermeldungen

Die prüfende Person muss Mitglied sein und innerhalb jedes zugewiesenen Ordnerteilbaums bleiben. **view_own_shares** gilt für selbst erstellte Links, **view_all_shares** für Zustellungen anderer Mitglieder. Ausgeblendete oder entfernte Ziele melden **Share link not found** oder **Associated resource not found**, statt unzugängliche Inhalte offenzulegen.

Widerruf folgt denselben Grenzen und Erstellerregeln und verlangt ebenfalls Freigabeberechtigung. Eine Ablehnung kann **You don't have permission to revoke this share link** melden. Bei UI-Fehler erscheint **Widerruf nicht möglich.** mit API-Meldung oder **Der Freigabelink ließ sich nicht widerrufen.** Öffnen Sie vor erneutem Versuch die Analyse neu, damit Sie eine veraltete Schaltfläche nicht mit erfolgter Aktion verwechseln.

## Erwartetes Ergebnis

Die Prüfung identifiziert die genaue Zustellung, erfasst Einstellungen und eingeordnete Belege und dokumentiert klar: aktiv, ungültig geworden oder widerrufen. Bei Widerruf endet Empfängerzugriff endgültig. Frühere Protokollzeilen bleiben befugten Prüfenden zugänglich.

## Weitere Anleitungen

- [Freigabelink-Analyse lesen](/sharing/analytics)
- [Benannte Empfänger nutzen](/sharing/named-recipients)
- [Download-Ereignisse prüfen](/sharing/share-review-download-events)
- [Freigabelink widerrufen](/sharing/revoke-link)
