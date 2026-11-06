---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "de",
  "revision": 1,
  "title": "Geplante Kontolöschung abbrechen",
  "summary": "Brechen Sie die Löschung innerhalb von 30 Tagen ab, um das Konto und die gespeicherten Dateien zu erhalten. Erfahren Sie, warum ein bereits gekündigtes Abonnement gekündigt bleibt.",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "In apps/web/src/pages/profile/delete.tsx, apps/web/src/components/deletion-banner.tsx, apps/api/src/pages/api/me/delete-cancel.ts, apps/api/src/pages/api/me.ts und apps/api/src/lib/account/preview.ts geprüft. Keine Aktion an Produktionskonto, E-Mail oder Abrechnungsdienst ausgeführt. Gezielte Quellcodekorrektur am 2026-10-22 anhand von apps/api/src/pages/api/me.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/pages/api/me/delete.password.unit.test.ts, apps/web/src/pages/profile/delete.tsx, apps/api/src/lib/account/preview.ts und apps/api/src/lib/account/purge.ts geprüft: Die Planung erhält die anfragenden und verknüpften Zugangsdaten desselben Geräts, widerruft aber andere. Gelöscht werden eigene Workspaces ohne weitere Mitglieder. Das bisherige Prüfdatum des gesamten Artikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Keine Konto- oder Abrechnungsaktion ausgeführt.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "Kontolöschung abbrechen",
    "30-tägige Wiederherstellungsfrist",
    "Dosya-Konto wiederherstellen",
    "Cloud-Speicher-Konto löschen"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
Die Bestätigung plant die Kontolöschung für **30 Tage** später. Sie löscht Dateien nicht sofort. Nach erneuter Anmeldung zeigt Dosya ein dauerhaftes Banner mit dem genauen Datum und verbleibenden Tagen. Sie müssen ausdrücklich abbrechen. Eine Anmeldung zum letzten Dateidownload hebt die Löschung nicht auf.

Wählen Sie vor dem geplanten Datum **Löschung abbrechen**. Die Aktion löscht Löschzeitpunkte und Versuchszähler, macht ungenutzte Löschcodes ungültig und erhält Konto, betroffene Workspaces und Dateien.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="Schritte zum Abbrechen der geplanten Kontolöschung vor Fristende über den Datumsbanner und Cancel deletion im Profil." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lesen Sie das geplante Datum im Banner, öffnen Sie die Löschseite und brechen Sie innerhalb der 30-tägigen Frist ab. <a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Nutzen Sie das zur Löschung vorgesehene Konto. Die bei der Planung verwendete Sitzung bzw. das Token sowie verknüpfte Zugangsdaten bleiben aktiv. Andere Browsersitzungen, mobile Tokens und verknüpfte Erweiterungszugänge werden widerrufen. In der für die Planung verwendeten Sitzung können Sie ohne erneute Anmeldung fortfahren. Auf einem anderen Gerät müssen Sie sich in diesem Konto anmelden.
2. Lesen Sie das Banner: **Ihr Konto soll am [date] gelöscht werden. Noch [n] Tage.** Wählen Sie dort **Löschung abbrechen**.
3. Prüfen Sie unter **Profil → Konto löschen**, ob **Löschung geplant** und dasselbe Datum angezeigt werden. Dort steht auch **Bisher wurde nichts gelöscht.**
4. Wählen Sie **Löschung abbrechen**. Zum Stoppen der Löschung sind weder E-Mail-Code noch Passwortbestätigung nötig.
5. Warten Sie auf **Löschung abgebrochen — Ihr Konto wird nicht gelöscht.**
6. Prüfen Sie, ob der Abschnitt zur geplanten Löschung verschwindet. Das globale Banner sollte nach dem Neuladen des Kontostatus verschwinden. Laden Sie einmal neu, falls er kurz bestehen bleibt.
7. Öffnen Sie einen erwarteten Workspace und eine bekannte Datei, um den weiteren Zugriff zu prüfen.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilidentität zur Prüfung der E-Mail-Adresse des Kontos, dessen geplante Löschung abgebrochen wird." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie nach erneuter Anmeldung die Profil-E-Mail-Adresse, damit Sie die Löschung des richtigen Kontos abbrechen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was beim Abbrechen erhalten bleibt

Die Löschvorschau zählt Dateien einschließlich Papierkorbinhalten in Workspaces, die mit dem Konto gelöscht würden. Dateien, die Sie in fremde Workspaces hochgeladen haben, zählen nicht dazu und bleiben unter einer Platzhalteridentität erhalten. Wird vor dem Bereinigungslauf abgebrochen, bleiben Konto und noch vorhandene Daten unverändert.

Bei der Löschplanung wird auch versucht, das Stripe-Abonnement sofort zu kündigen, damit während der Wiederherstellungsfrist keine Zahlung anfällt. **Das Abbrechen der Löschung reaktiviert dieses Abonnement nicht.** Prüfen Sie nach der Kontowiederherstellung unter Abrechnung, ob ein neues Abonnement oder andere bezahlte Kapazität nötig ist.

Ab dem Fälligkeitsdatum kann der stündliche Bereinigungslauf endgültig löschen. Sind Konto und Daten in eigenen Workspaces ohne weitere Mitglieder entfernt, kann der Support sie mit dieser Abbruchaktion nicht wiederherstellen. Beachten Sie das angezeigte Datum als Frist, statt bis zur letzten Stunde zu warten.

## Fehlerbehebung

**No deletion is scheduled for this account.** bedeutet, dass der Server zum Konto keinen ausstehenden Löschzeitpunkt mehr hat. Laden Sie das Profil neu und prüfen Sie die angemeldete E-Mail-Adresse. Die Löschung wurde möglicherweise schon abgebrochen oder abgeschlossen.

Meldet die Aktion einen anderen Fehler, während das Banner bestehen bleibt, versuchen Sie es aus einer normalen angemeldeten Browsersitzung erneut. API-Schlüssel können die Kontolöschung nicht abbrechen. Notieren Sie für den Support das genaue Datum und den Fehlertext, aber keine Passwörter, Löschcodes oder Sitzungscookies.

## Erwartetes Ergebnis

Löschbanner und geplantes Datum verschwinden. Konto und verbliebene Cloud-Dateien bleiben zugänglich. Die Abrechnung zeigt korrekt, ob ein bezahlter Dienst erneut gestartet werden muss.

## Weitere Anleitungen

- [Ändern Sie die Profileinstellungen](/account/profile-settings)
- [Prüfen Sie Ihre Sitzungen](/account/sessions)
