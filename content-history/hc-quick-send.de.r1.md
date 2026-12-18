---
{
  "articleId": "hc-quick-send",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei ohne Konto mit Quick Send senden",
  "summary": "Mit Quick Send unter dosya.dev/send eine Datei bis 1 GB hochladen, einen Link kopieren, der sechs Stunden gilt, und wissen, wann ein Freigabelink aus Ihrem Konto besser passt.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts und apps/api/migrations/0563_quick_send.sql quellengeprüft. Uploads, die Bot-Prüfung und das Tageslimit wurden in der Produktion nicht ausprobiert.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "Quick Send",
    "Datei ohne Konto senden",
    "große Datei kostenlos senden",
    "anonymer Datei-Upload",
    "temporärer Dateilink",
    "dosya.dev/send",
    "Dateilink ohne Registrierung"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Send ist eine Seite auf dosya.dev, die aus einer Datei einen Downloadlink macht, ohne Konto und ohne E-Mail-Adresse, weder beim Senden noch beim Empfangen. Der Link gilt ab dem Ende des Uploads sechs Stunden lang, danach löschen wir die Datei. Das passt für eine einmalige Übergabe, etwa ein Video zur schnellen Durchsicht oder ein Installationsprogramm für einen Freund.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Vier Schritte: eine Datei auf dosya.dev/send wählen, der Upload-Fortschritt in Prozent, der fertige Link mit Copy link und der Zeitpunkt, ab dem der Link nicht mehr funktioniert." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Datei, ein Link, sechs Stunden. Behalten Sie eine eigene Kopie, denn eine abgelaufene Datei lässt sich nicht zurückholen. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Die Grenzen

- **Dateigröße:** eine Datei pro Link, bis 1 GB. Um einen Ordner oder mehrere Dateien zu senden, packen Sie sie zuerst in eine Zip-Datei und senden diese.
- **Gültigkeit des Links:** sechs Stunden, gezählt ab dem Ende des Uploads. Die Dauer lässt sich nicht ändern.
- **Uploads:** fünf Dateien pro Tag und Verbindung. Eine gemeinsam genutzte Verbindung, etwa ein Büronetz oder ein VPN-Ausgang, teilt sich dieses Kontingent.
- **Downloads:** so viele, wie die empfangende Person möchte, solange der Link gilt.

Quick Send funktioniert gleich, ob Sie bei dosya angemeldet sind oder nicht. Die Datei landet in keinem Workspace und belegt keinen Speicher in Ihrem Konto.

## Schritte

1. Öffnen Sie [dosya.dev/send](https://dosya.dev/send/) in einem beliebigen Browser, am Computer oder auf dem Handy.
2. Wählen Sie **Choose a file** oder ziehen Sie die Datei in das Feld.
3. Warten Sie, solange **One moment…** angezeigt wird. Hier läuft eine kurze Bot-Prüfung, meist ohne Rätsel.
4. Verfolgen Sie den Prozentwert unter **Sending your file…** und lassen Sie den Tab geöffnet, bis der Upload fertig ist.
5. Erscheint **Your link is ready**, wählen Sie **Copy link** und fügen Sie den Link in einen Chat, eine E-Mail oder eine SMS ein.
6. Lesen Sie die Zeile unter der Schaltfläche. Sie nennt den Zeitpunkt, ab dem der Link nicht mehr funktioniert. Teilen Sie ihn der empfangenden Person mit.

Um etwas anderes zu senden, wählen Sie **Send another file**.

## Wenn der Upload abbricht

Die Seite nennt das Problem. **That file is too big** bedeutet, dass die Datei größer als 1 GB ist. **You have sent 5 files today** zeigt, ab wann Sie wieder senden können. **We could not check you are a person** bittet Sie, die Seite neu zu laden und es erneut zu versuchen. **The upload stopped** deutet meist auf eine abgebrochene Verbindung hin: Wählen Sie **Try again**. Schließen Sie den Tab während des Uploads, lässt er sich nicht fortsetzen. Beginnen Sie dann von vorn.

## Wann ein Freigabelink aus Ihrem Konto besser ist

Quick Send hat bewusst nur eine Einstellung. Brauchen Sie ein Passwort, ein eigenes Gültigkeitsdatum, eine Download-Obergrenze, einen Nachweis, wer die Datei geöffnet hat, oder eine Datei über 1 GB, laden Sie sie in Ihren dosya-Workspace hoch und erstellen dort einen Freigabelink. Ein kostenloses Konto enthält 5 GB Speicher. Siehe [Sicheren Freigabelink erstellen](/sharing/create-link).

## Erwartetes Ergebnis

Sie haben einen Link der Form dosya.dev/send/, gefolgt von einem 12-stelligen Code. Beim Öffnen zeigt er Dateiname, Größe, verbleibende Zeit und eine Schaltfläche **Download**. Nach sechs Stunden zeigt derselbe Link **This link no longer works**.

## Weitere Anleitungen

- [Einen Quick-Send-Link öffnen oder Probleme damit beheben](/sharing/quick-send-link)
- [Sicheren Freigabelink erstellen](/sharing/create-link)
- [Linkgültigkeit festlegen und tatsächliches Ende prüfen](/sharing/link-expiry)
- [Freigabelink mit einem Passwort schützen](/sharing/password-link)
- [Dateien zwischen Geräten im selben Netzwerk senden](/sharing/lan-transfer)
