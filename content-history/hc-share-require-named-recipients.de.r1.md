---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "de",
  "revision": 1,
  "title": "Benannte Empfänger für eine vertrauliche Freigabe verlangen",
  "summary": "Erstellen Sie eine private Dateifreigabe für bestimmte E-Mail-Adressen. Verlangen Sie Einmalcodes und prüfen Sie, dass Weiterleitung der URL allein keinen Zugriff gewährt.",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/api/src/lib/share/recipients.ts geprüft. Keine private Freigabe in Produktion versandt.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "private Freigabe für benannte Empfänger",
    "beschränkter Dateilink",
    "Empfänger-E-Mail bestätigen",
    "sichere Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
Ein beschränkter dosya-Freigabelink erfordert die URL und Zugriff auf ein eingeladenes Postfach. Nutzen Sie ihn, wenn eine Weiterleitung allein niemand anderem Zugriff geben soll. Empfänger brauchen kein dosya-Konto, müssen aber den E-Mail-Code bestätigen, bevor Dateibytes ausgeliefert werden.

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="Private Freigabe: Empfängeradressen eingeben, Beschränkung auf diese Personen wählen und den E-Mail-Code bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Binden Sie eine Freigabe-URL an die Einladungsliste. Jede Person muss beim Öffnen den Zugriff auf ihr Postfach nachweisen. <a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Empfängerregeln

Der angemeldete Absender braucht **Freigabelinks erstellen** im Workspace des Ziels. Ein Link erlaubt höchstens 50 eindeutige Empfängeradressen. dosya entfernt äußere Leerzeichen und Duplikate, normalisiert zu Kleinbuchstaben und lehnt ungültige Adressen ab. Externe Personen dürfen keine dosya-Postfächer unter `dosya.dev` adressieren: **You can't send to dosya.dev email addresses**. Mitarbeitende mit eigenem bestätigtem Konto dieser Domain sind für interne Zustellung ausgenommen.

Die Beschränkung wird im E-Mail-Ablauf eingerichtet: im Web **Per E-Mail** mit **Nur diese Personen können den Link öffnen.**, mobil **Per E-Mail senden** mit **Nur diese Personen können den Link öffnen**. Ein Link aus dem reinen Link-Tab ist öffentlich und hat keine Einladungsliste.

## Schritte

1. Öffnen Sie unter **Dateien** die Aktion **Teilen** für eine Datei oder einen Ordner. Im Web kann auch eine Mehrfachauswahl ein beschränktes Bündel erstellen.
2. Wählen Sie im Web **Per E-Mail**, mobil **Per E-Mail senden**.
3. Fügen Sie alle Adressen unter **Empfänger** oder **An** hinzu. Im Web sind Komma-Paste und Enter möglich, mobil Kommas, Semikolons oder Leerzeichen.
4. Aktivieren Sie **Nur diese Personen können den Link öffnen.**. Der Erklärungstext muss Einmalcode und wirkungslose Weiterleitung bestätigen.
5. Wählen Sie Gültigkeit, Passwort und nötige Download-Regeln. Mit Passwort müssen Empfänger sowohl Adress- als auch Passwortprüfung erfüllen.
6. Wählen Sie im Web **Senden**, mobil **An N Personen senden**.
7. Lassen Sie einen gelisteten Testempfänger die E-Mail öffnen, dieselbe Adresse eingeben und den aktuellen sechsstelligen Code bestätigen.
8. Testen Sie in einem anderen privaten Fenster eine ungelistete Adresse. Die neutrale Antwort verrät keine Listenmitgliedschaft und darf die Datei nicht offenlegen.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Freigabelink-Übersicht mit Personensymbol und Anzahl eingeladener Empfänger eines beschränkten Links." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Personensymbol und Anzahl kennzeichnen unter Freigabe einen Link für benannte Empfänger gegenüber einer gewöhnlichen Zugangs-URL. <a href="/screenshots/share-links-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ergebnis verstehen

Alle gelisteten Personen erhalten dieselbe Adresse und bestätigen unabhängig. **A private link needs at least one recipient email** verhindert einen Link ohne zugelassene Empfänger. Mehr als 50 meldet **A share link can have at most 50 recipients**. Teilzustellung meldet im Web **Versand erfolgreich: X von N. Nicht erreichbar: ...**. Erfolgreich angeschriebene Empfänger behalten Zugriff. Nicht erreichte Adressen bleiben trotzdem auf der Einladungsliste.

Eingeladene Personen mit bestätigtem dosya-Konto sehen den Eintrag auch unter **Freigabe → Mit mir geteilt**. Diese Liste erfordert eine bestätigte Konto-E-Mail und ersetzt die Codeprüfung der Freigabeseite nicht.

## Erwartetes Ergebnis

Gelistete Empfänger können den E-Mail-Code bestätigen und den gesperrten Inhalt öffnen. Wer nur eine weitergeleitete URL erhält, kann die Prüfung mit einer ungelisteten Adresse nicht erfüllen.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Passwort hinzufügen](/sharing/password-link)
