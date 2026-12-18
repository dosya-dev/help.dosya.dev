---
{
  "articleId": "hc-quick-send-link",
  "locale": "de",
  "revision": 1,
  "title": "Einen Quick-Send-Link öffnen oder Probleme damit beheben",
  "summary": "Eine per Quick Send erhaltene Datei herunterladen, die verbleibende Zeit ablesen und herausfinden, warum ein Quick-Send-Link nicht mehr funktioniert.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts und apps/api/migrations/0563_quick_send.sql quellengeprüft. Downloads, fortgesetzte Downloads und das Meldeformular wurden in der Produktion nicht ausprobiert.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "Quick-Send-Link abgelaufen",
    "this link no longer works",
    "Quick-Send-Datei herunterladen",
    "dosya.dev/send Link",
    "Quick Send falscher Code",
    "Quick-Send-Datei melden",
    "Quick Send Download fehlgeschlagen"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Wenn Ihnen jemand eine Datei mit Quick Send schickt, erhalten Sie einen Link, der mit dosya.dev/send/ beginnt. Zum Herunterladen brauchen Sie weder ein Konto noch eine App. Der Link funktioniert nur sechs Stunden ab dem Ende des Uploads. Laden Sie die Datei deshalb bald nach dem Erhalt herunter.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Vier Schritte: die Quick-Send-Seite mit Dateiname und Größe, der Countdown, die Schaltfläche Download und die gespeicherte Datei im Download-Ordner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Der Countdown auf der Seite ist die einzige Frist. Erreicht er null, ist die Datei für alle weg. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Seite zeigt

Ein funktionierender Link zeigt Dateiname, Größe und „available for“, gefolgt von den verbleibenden Stunden und Minuten. Darunter steht die Schaltfläche **Download**. Die Datei wird immer als Download gespeichert und öffnet sich nie im Browser. Öffnen Sie nur Dateien, die Sie erwartet haben.

Bis die Zeit abläuft, können Sie die Datei beliebig oft erneut herunterladen oder den Link weitergeben.

## Schritte

1. Öffnen Sie den Link genau so, wie Sie ihn erhalten haben, ohne Zeichen hinzuzufügen oder zu entfernen.
2. Vergleichen Sie Dateiname und Größe mit den Angaben der sendenden Person.
3. Merken Sie sich die verbleibende Zeit neben „available for“.
4. Wählen Sie **Download** und, falls Ihr Browser fragt, den Speicherort.
5. Warten Sie, bis Ihr Browser den Download abgeschlossen hat, und öffnen Sie die Datei dann aus Ihrem Download-Ordner.
6. Wirkt die Datei falsch oder schädlich, öffnen Sie **Report this file**, wählen Sie einen Grund und wählen Sie **Send report**.

## Wenn die Seite This link no longer works zeigt

Jedes Problem zeigt dieselbe Meldung, **This link no longer works**. Die Seite kann Ihnen also nicht sagen, was genau passiert ist. Die üblichen Ursachen:

- **Die sechs Stunden sind vorbei.** Wir löschen die Datei kurz nach dem Ende der Gültigkeit und können sie nicht wiederherstellen. Bitten Sie die sendende Person, sie erneut zu schicken.
- **Der Code ist falsch.** Ein Code hat 12 Zeichen aus Kleinbuchstaben und den Ziffern 2 bis 9. Er enthält nie 0, 1, o, l oder i. Ein Code, der von einem Screenshot abgeschrieben oder vorgelesen wurde, ist schnell falsch. Lassen Sie sich den Link deshalb als Text schicken.
- **Der Upload wurde nie abgeschlossen.** Hat die sendende Person den Tab zu früh geschlossen, wurde kein Link erstellt.
- **Die Datei wurde gemeldet oder entfernt.** Melden verschiedene Personen eine Datei, funktioniert der Link nicht mehr, solange wir sie prüfen.

## Probleme beim Download

Bricht ein großer Download mittendrin ab, starten Sie ihn neu. Downloadmanager, die an der Abbruchstelle fortsetzen, werden unterstützt. Wird die Datei von einer Verbindung viele Male pro Minute angefordert, folgt vor dem nächsten Versuch eine kurze Wartezeit. Erreicht der Countdown null, lädt die Seite neu und der Link funktioniert nicht mehr. Starten Sie einen großen Download daher rechtzeitig.

## Erwartetes Ergebnis

Die Datei liegt mit dem auf der Seite angezeigten Namen in Ihrem Download-Ordner, und ihre Größe entspricht der Angabe auf der Seite.

## Weitere Anleitungen

- [Eine Datei ohne Konto mit Quick Send senden](/sharing/quick-send)
- [Nicht verfügbaren Freigabelink prüfen](/sharing/unavailable-link)
- [Sicheren Freigabelink erstellen](/sharing/create-link)
