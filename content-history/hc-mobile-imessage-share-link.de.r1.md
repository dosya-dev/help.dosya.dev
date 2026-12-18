---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "de",
  "revision": 1,
  "title": "Einen dosya-Link aus der Nachrichten-App senden",
  "summary": "Mit der dosya-App in der Nachrichten-App des iPhones eine Workspace-Datei auswählen und einen Freigabelink mit Gültigkeit und optionalem Passwort in die Unterhaltung einfügen.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts und apps/api/src/lib/share/create.ts quellengeprüft. Nicht auf einem echten iPhone getestet: Name und Position der App-Schaltfläche in Nachrichten stammen von iOS und unterscheiden sich je nach iOS-Version, und die Vorschau der Freigabeseite für Empfänger wurde nicht geprüft.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya iMessage",
    "dosya-Link in Nachrichten senden",
    "iMessage-App dosya",
    "Dateilink in iPhone-Nachrichten teilen",
    "dosya in der Nachrichten-App",
    "dosya.dev entsperren Nachrichten",
    "iMessage-Link Gültigkeit Passwort"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
Die dosya-App für das iPhone enthält eine kleine App für Nachrichten. Damit durchsuchen Sie Ihre Workspaces direkt in einer Unterhaltung, tippen auf eine Datei und erhalten einen Freigabelink dafür im Eingabefeld. Die Datei selbst wird nicht angehängt: Empfänger bekommen einen Link. Das funktioniert also für iMessage, SMS und Personen mit anderen Handys gleichermaßen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Vier Schritte: dosya aus der App-Leiste in Nachrichten öffnen, eine Datei wählen, Linkoptionen festlegen und den Link senden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ein Tipp auf eine Datei erstellt einen neuen Freigabelink und setzt ihn sendebereit in Ihre Nachricht. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

Melden Sie sich auf demselben iPhone in der dosya-App an. Die App in Nachrichten nutzt diese Anmeldung. Sind Sie abgemeldet, zeigt sie „Melden Sie sich bei dosya an, um es hier zu nutzen.“ mit der Schaltfläche **dosya öffnen**.

Ihre Workspace-Rolle braucht die Berechtigung, Freigabelinks zu erstellen, und Regeln, die ein Admin für Links festgelegt hat, gelten weiterhin. Vault-Workspaces und Ordner unter einer Ordnersperre werden nicht aufgeführt.

## Die Datei finden

Gehören Sie mehreren Workspaces an, ist der Workspace-Name oben ein Menü. Auf der obersten Ebene eines Workspaces sehen Sie **Neueste** mit den neuesten Dateien, danach Ordner und **In diesem Ordner**. Ziehen Sie den App-Bereich auf volle Höhe, um ein Feld **Suchen** zu erhalten. Die App merkt sich den Workspace, aus dem Sie zuletzt gesendet haben.

## Linkeinstellungen

Die Leiste unter der Liste zeigt, was der nächste Link verwendet, etwa „Gültig bis · Standard“. Tippen Sie auf **Einstellungen**, um **Linkeinstellungen** zu öffnen:

- **Gültig bis:** **Standard** (die Einstellung des Workspaces), **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage** oder **Nie**. Links im Tarif Kostenlos gelten höchstens 7 Tage, egal was Sie wählen.
- **Link-Passwort (optional):** mindestens 8 Zeichen. Es gilt nur für den nächsten Link und wird danach gelöscht. Ihre Wahl für die Gültigkeit bleibt erhalten.

Nach dem Senden zeigt die Leiste das Gültigkeitsdatum, das der Link tatsächlich erhalten hat.

## Schritte

1. Öffnen Sie in Nachrichten eine Unterhaltung und tippen Sie auf die App-Schaltfläche neben dem Eingabefeld.
2. Wählen Sie **dosya** aus der Liste der Apps.
3. Wählen Sie oben im Menü den Workspace und öffnen Sie den Ordner mit Ihrer Datei.
4. Tippen Sie auf **Einstellungen**, wenn Sie eine andere Gültigkeit oder ein Passwort möchten, und dann auf **Fertig**.
5. Tippen Sie auf die Datei. In ihrer Zeile dreht sich ein Ladesymbol, während der Link erstellt wird. Danach erscheint der Link im Eingabefeld.
6. Tippen Sie in Nachrichten auf Senden und prüfen Sie, dass die Leiste die erwartete Gültigkeit zeigt.

Jeder Tipp erstellt einen eigenen Link. Um einen später zu deaktivieren, widerrufen Sie ihn wie jeden anderen Freigabelink.

## Mit eingeschalteter App-Sperre

Ist in dosya die **App-Sperre** eingerichtet und die App gesperrt, zeigt der App-Bereich in Nachrichten ein Schloss und **dosya.dev entsperren** statt Ihrer Workspaces und Ordnernamen. Tippen Sie auf **dosya öffnen**, entsperren Sie die App und kehren Sie zur Unterhaltung zurück. Solange die Sperre aktiv ist, wird kein Link erstellt.

## Erwartetes Ergebnis

Das Eingabefeld enthält einen dosya-Link, die Person erhält ihn, sobald Sie auf Senden tippen, und die Leiste unter der Liste zeigt die tatsächliche Gültigkeit des Links.

## Weitere Anleitungen

- [dosya-Datei vom Telefon teilen](/sharing/mobile-share)
- [Freigabelink widerrufen](/sharing/revoke-link)
- [Linkgültigkeit festlegen und tatsächliches Ende prüfen](/sharing/link-expiry)
- [Freigabelink mit einem Passwort schützen](/sharing/password-link)
- [Mobile App mit PIN und Biometrie sperren](/account/mobile-biometric-lock)
