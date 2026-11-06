---
{
  "articleId": "hc-notification-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehlende Dosya-Benachrichtigungen untersuchen",
  "summary": "Prüfen Sie bei fehlenden Dosya-Hinweisen Ereignisregeln, Gruppen und Kanäle, Browserberechtigung, E-Mail-Zustellung und den Posteingang in der App.",
  "category": "troubleshooting",
  "articleSlug": "notifications",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/src/pages/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/logic.ts und apps/api/src/lib/notifications/query.ts geprüft. Keine E-Mail oder Push-Nachricht live zugestellt. Nur lokale Repository-Belege genutzt, keine produktive Anfrage gesendet.",
  "related": [
    "hc-notification-preferences",
    "hc-email-notifications",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Dosya-Benachrichtigung fehlt",
    "Browser-Push funktioniert nicht",
    "E-Mail-Hinweis nicht erhalten",
    "Posteingang leer"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d18c3dac643b26cb2618d6b441c5843c23fdb16a92556810f09e5381872225"
}
---
Benachrichtigungen können an vier Stellen ausbleiben: Dosya erstellt das Ereignis nicht für Ihr Konto, die Gruppe ist stummgeschaltet, der Zustellungskanal ist ausgeschaltet oder der Browser oder E-Mail-Dienst blockiert die Nachricht. Prüfen Sie jeweils ein erwartetes Ereignis und einen Kanal. So verdeckt keine zweite Einstellungsänderung die ursprüngliche Ursache.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notifications-workflow-map-2026-10-14.webp" alt="Prüfweg für einen fehlenden Dosya-Hinweis: Ereignis bestätigen, Gruppe und Kanal prüfen, Posteingang öffnen, Browser- oder E-Mail-Zustellung testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie den Hinweis von der Ereignisregel bis zum gewählten Zustellungskanal. Ein fehlender Posteingangseintrag hat eine andere Ursache als ein dort vorhandener Hinweis ohne E-Mail- oder Push-Zustellung. <a class="workflow-map-full" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Notieren Sie das Ereignis, den betroffenen Workspace, die ungefähre Zeit und den gewünschten Kanal. Prüfen Sie, ob Sie im vorgesehenen Empfängerkonto angemeldet sind. Für Workspace-Nachrichten gelten die Empfängerregeln des Ereignisses. Nicht jedes Mitglied erhält einen Hinweis, nur weil es die Aktion beobachtet.

Öffnen Sie in der App **Benachrichtigungen** und prüfen Sie den Ereigniszeitraum. Die erste Seite enthält bis zu 30 Einträge. **Mehr laden** hängt ältere Seiten an, höchstens 50 Einträge je Serveranfrage. Steht der Hinweis im Posteingang, hat Dosya ihn erstellt. Der verbleibende Fehler betrifft E-Mail oder Push. Fehlt er, prüfen Sie Gruppe und In-App-Einstellungen bevor Sie Browserberechtigungen ändern.

## Gespeicherte Dosya-Einstellungen prüfen

1. Öffnen Sie **Profil → Mitteilungen**.
2. Prüfen Sie unter **Zustellungskanäle** den nötigen Hauptschalter: **In-App**, **E-Mail** oder **Browser-Push**.
3. Suchen Sie die Ereignisgruppe, etwa **Security and sign-in**, **File activity**, **Sync and backup** oder **Integrations and API**. Aktivieren Sie nur die getestete Gruppe.
4. Enthält die Gruppe einen Unterschalter, prüfen Sie ihn gesondert. **Uploads to your workspace** und **Daily activity summary** sind standardmäßig aus, auch bei aktivem **File activity**.
5. Verlassen Sie die Seite, öffnen Sie **Profil → Mitteilungen** erneut und prüfen Sie den gespeicherten Schalterwert.

Die Seite speichert jeden Schalter sofort. Eine abgewiesene Änderung setzt ihn zurück. Als Titel erscheint **Nicht gespeichert.** Dazu steht **Ihre Benachrichtigungseinstellung ließ sich nicht speichern.** oder **Ihre Einstellung zum Zustellungskanal ließ sich nicht speichern.** Stellen Sie die Verbindung wieder her, ändern Sie nur diesen Schalter erneut und öffnen Sie die Seite wieder. Wiederholtes Klicken speichert keine ungespeicherte Einstellung.

Manche Gruppen zeigen **Immer aktiv** oder **Some messages in this group are always sent and cannot be switched off.** Verpflichtende Nachrichten umgehen die Gruppeneinstellung. Verpflichtende E-Mails umgehen auch den E-Mail-Kanalschalter. Verpflichtende In-App- und Push-Nachrichten beachten weiterhin ihre Kanalschalter. Nutzen Sie keine Sicherheitsmitteilung als harmlosen Zustelltest.

## Fehlender Browser-Push

Für Browser-Push müssen alle folgenden Bedingungen erfüllt sein: Das Ereignis erlaubt Push, seine wirksame Einstellung ist aktiv, **Browser-Push** ist eingeschaltet, die Berechtigung für Benachrichtigungen ist erteilt und der aktuelle Browser hat ein registriertes Push-Abonnement.

Wählen Sie **Browser-Benachrichtigungen aktivieren**. Bei Erfolg erscheint **Browser-Benachrichtigungen aktiviert**. Wählen Sie anhand des Ergebnisses den nächsten Schritt:

- **Berechtigung verweigert — Erlauben Sie Benachrichtigungen in Ihren Browser-Einstellungen.** bedeutet, dass die Browserberechtigung für die Website blockiert ist. Erlauben Sie Hinweise für die Ursprungsadresse der Dosya-App, laden Sie Dosya neu und wählen Sie die Schaltfläche erneut.
- **Nicht unterstützt — Dieser Browser kann keine Web-Push-Nachrichten empfangen.** bedeutet, dass der Browserkontext Service Worker oder PushManager nicht unterstützt. Testen Sie ein unterstütztes, nicht privates Browserprofil.
- Eine erfolgreiche Registrierung gilt für dieses Browserprofil. Andere Browser und Geräte brauchen eigene Berechtigungen und Push-Abonnements.

Fokusmodus oder Benachrichtigungsregeln des Betriebssystems können ein Banner ausblenden, obwohl der Browser die Nachricht angenommen hat. Prüfen Sie zuerst die Browserberechtigung, dann die Benachrichtigungsliste und Fokuseinstellungen des Betriebssystems.

## Fehlende E-Mail

Prüfen Sie unter **Profil → Identität**, ob die Konto-E-Mail-Adresse zum geprüften Postfach gehört. Suchen Sie zum Ereigniszeitpunkt nach dem Dosya-Absender: in allen Mails, im Spam-Ordner, in der Quarantäne und in Organisationsfiltern. Weiterleitungen und Unternehmens-Gateways können Nachrichten nach der Übergabe durch Dosya verzögern oder ablehnen.

Ist dasselbe Ereignis im Posteingang zu sehen, die E-Mail fehlt aber, wiederholen Sie die zugrunde liegende Aktion nicht ständig. Notieren Sie Zeit und Titel des Eintrags. Prüfen Sie bei optionalen Mails die Gruppe und den Kanal **E-Mail** erneut. Bei verpflichtenden E-Mails erklären Einstellungsänderungen das Ausbleiben der Nachricht nicht. Prüfen Sie Empfängeradresse und Mailfilter.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Seite Profile Identity zur Prüfung der Konto-E-Mail-Adresse für Benachrichtigungsmails." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die angemeldete Identität, bevor Sie ein anderes Postfach durchsuchen oder kontoweite Benachrichtigungseinstellungen ändern. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nutzen Sie ein sich natürlich ergebendes, unbedenkliches Ereignis desselben Typs. Notieren Sie die Zeit und prüfen Sie, ob es nur in den dafür aktiven Kanälen erscheint. Öffnen Sie danach die Einstellungsseite erneut. Eine vorläufige Schalteranzeige ist keine vom Server bestätigte Einstellung.

Bleibt der Hinweis aus, erstellen Sie ein vertrauliches Support-Ticket mit Ereignisname, Workspace, Konto-E-Mail, lokaler Zeit samt Zeitzone, erwartetem Kanal, Browser-/App-Version und der Angabe, ob der Hinweis im Posteingang steht. Geben Sie keine Passwörter, Zwei-Faktor-Codes, API-Schlüssel, privaten Links oder vertraulichen Dateiinhalte an.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [E-Mail-Benachrichtigungen verwalten](/account/email-notifications)
- [Mobile Berechtigungen verwalten](/account/mobile-permissions)
