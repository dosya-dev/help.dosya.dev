---
{
  "articleId": "hc-revoke-link",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink widerrufen",
  "summary": "Suchen Sie den Link unter Freigabe, widerrufen Sie ihn und prüfen Sie, ob die alte URL für Empfänger unzugänglich ist.",
  "category": "sharing",
  "articleSlug": "revoke-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Linkwiderruf am 2026-10-10 in der Web-App mit isolierter lokaler API geprüft: Bestätigung abgeschlossen, Link in Shared als Revoked angezeigt. Screenshots zeigen Bestätigung und Ergebnisstatus. Zugriffs- und Berechtigungsregeln anhand des aktuellen Produktverhaltens geprüft. Der Vorgang wurde nicht im Produktivbetrieb getestet.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-password-link"
  ],
  "keywords": [
    "widerrufen",
    "Freigabe",
    "Link",
    "Freigabe beenden",
    "Zugriff entziehen",
    "freigegeben"
  ],
  "sourceRevision": 1,
  "sourceHash": "0d793c3ddda2615806f5ca62d4c5ca749d74ae6ebe7e327cc866a513493059a5"
}
---
Öffnen Sie **Freigabe**, suchen Sie den Link unter **Von mir** und wählen Sie **Freigabelink widerrufen**. Bestätigen Sie mit **Widerrufen**. Der Link ist dann widerrufen. Empfänger können über diese URL keinen neuen Zugriff erhalten.

## Bevor Sie beginnen

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Workspace des Links.
- Sie benötigen die Berechtigung, den Link zu verwalten. Wer nur eigene Freigaben sehen darf, kann eigene Links widerrufen. Wer alle Freigaben sehen darf, kann abhängig vom Ordnerzugriff auch andere Links im Workspace verwalten.
- Vergewissern Sie sich, welcher Link betroffen ist. Eine Datei oder ein Ordner kann mehrere Links haben. Der Widerruf eines Links betrifft die anderen nicht.
- Ein Widerruf lässt sich nicht rückgängig machen. Für eine spätere erneute Freigabe benötigen Sie einen neuen Link und müssen dessen URL an die Empfänger senden.

## Schritte

1. Öffnen Sie **Freigabe** in der Hauptnavigation oder [Freigabe](https://app.dosya.dev/shared). Hier verwalten Sie Links. Der Filter **Freigabe** unter Dateien zeigt dagegen Ihre Dateien.
2. Wählen Sie **Von mir**. **Mit mir geteilt** zeigt erhaltene Freigaben und bietet die Widerrufsaktion des Absenders nicht an.
3. Grenzen Sie die Liste mit **Aktiv** oder **Läuft bald ab** ein oder suchen Sie mit **Nach Namen oder Person filtern …**. Wählen Sie bei unklarem Linkstatus **Alle**.
4. Prüfen Sie Datei- oder Ordnernamen, Linkstatus und Gültigkeit. Bei mehreren Links zum selben Eintrag prüfen Sie, welcher der versendeten URL entspricht. Mit **Freigabelink kopieren** in einer aktiven Zeile können Sie die URL vor dem Widerruf vergleichen.
5. Zeigen Sie auf die Zeile oder steuern Sie ihre Aktionen per Tastatur an. Wählen Sie rechts die X-Schaltfläche mit dem zugänglichen Namen **Freigabelink widerrufen**. Der Eintragsname öffnet stattdessen die Freigabedetails.
6. Prüfen Sie im Dialog **Freigabelink widerrufen** den Datei- oder Ordnernamen. Bestätigen Sie mit **Widerrufen** oder wählen Sie **Abbrechen**, damit der Link weiter funktioniert.
7. Warten Sie auf **Link widerrufen**. Suchen Sie die Zeile mit dem Filter **Widerrufen** und prüfen Sie den Status.
8. Öffnen Sie die alte URL in einem neuen privaten Browserfenster. Prüfen Sie, ob sie unzugänglich ist. Soll die Freigabe vollständig enden, prüfen und widerrufen Sie auch andere aktive Links des Eintrags.

<figure class="help-screenshot">
  <a href="/screenshots/revoke-confirm-2026-10-10.webp">
    <img src="/screenshots/revoke-confirm-2026-10-10.webp" alt="Bestätigung Revoke share link für project-notes.txt. Markierung 1 zeigt die Schaltfläche Revoke neben Cancel." width="439" height="222" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Prüfen Sie den Eintragsnamen und wählen Sie Revoke, um den Link zu beenden. <a href="/screenshots/revoke-confirm-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/revoked-links-2026-10-10.webp">
    <img src="/screenshots/revoked-links-2026-10-10.webp" alt="Shared nach dem Widerruf: Markierung 1 zeigt den Filter Revoked, Markierung 2 den Status Revoked von project-notes.txt." width="1160" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Wählen Sie den Filter Revoked. <strong>2.</strong> Prüfen Sie, ob der Linkstatus Revoked lautet. <a href="/screenshots/revoked-links-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Der gewählte Link ist als **Widerrufen** markiert. Seine alte URL erlaubt keinen neuen Zugriff. Die Originaldatei oder der Ordner bleibt im Workspace. Wenn Rolle und Workspace-Richtlinie es erlauben, können Sie einen neuen Link erstellen.

Der Widerruf betrifft nur den Zugriff über diesen Link. Workspace-Mitgliedschaften und bereits heruntergeladene, gespeicherte oder aufgenommene Kopien bleiben erhalten.

## Einschränkungen

- Ein widerrufener Link lässt sich weder wiederherstellen noch reaktivieren. Geänderte Einstellungen oder erneutes Senden der alten URL helfen nicht.
- Die Widerrufsaktion erscheint bei aktiven Links und Links, deren Gültigkeit bald endet. Bei bereits abgelaufenen oder widerrufenen Links wird sie hier nicht angezeigt.
- Empfänger können fremde Links unter **Mit mir geteilt** nicht widerrufen. Wenden Sie sich für Änderungen an den Inhaber.
- Ein Widerruf unterbricht laufende Downloads nicht in jedem Fall. Bereits angezeigte Seiten und gespeicherte Kopien bleiben auf dem Empfängergerät. Prüfen Sie das Ergebnis mit einer neuen Anfrage.

## Fehlerbehebung

**Der Link ist nicht auffindbar.** Prüfen Sie den Workspace, wählen Sie **Von mir**, leeren Sie die Suche und wählen Sie **Alle**. Je nach Rolle sehen Sie eventuell nur eigene Links. Bei erhaltenen Freigaben hilft der Absender.

**Die Schaltfläche zum Widerrufen fehlt.** Zeigen Sie auf die Zeile oder steuern Sie ihre Aktionen an. Diese erscheinen rechts. Bei abgelaufenen und widerrufenen Links fehlt die Aktion. Fragen Sie den Workspace-Inhaber, ob sich Berechtigungen oder Ordnerzugriff geändert haben.

**Die App zeigt Revoke failed.** Laden Sie **Freigabe** neu und prüfen Sie den Status vor einem neuen Versuch. Eine berechtigte Person könnte den Link bereits widerrufen haben; möglicherweise ist die Ressource nicht mehr verfügbar. Bleibt der Link aktiv und lässt er sich weiterhin nicht widerrufen, senden Sie Workspace-Name, Zeitpunkt und Fehler an den [privaten Support](https://app.dosya.dev/support). Geben Sie vertrauliche URLs bei Bedarf nur dort weiter.

## Häufige Fragen

### Wird beim Widerruf die Originaldatei gelöscht?

Nein. Nur der Zugriff über diesen Link ändert sich. Die Datei oder der Ordner bleibt im Workspace.

### Kann dieselbe URL wieder funktionieren?

Nein. Erstellen Sie einen [neuen Freigabelink](/sharing/create-link) mit den gewünschten Einstellungen und senden Sie dessen URL.

### Warum ist nach dem Widerruf noch Dateizugriff möglich?

Die Person hat vielleicht eine Kopie, einen anderen aktiven Freigabelink oder direkten Workspace-Zugriff. Testen Sie genau die alte URL in einem neuen privaten Fenster. Prüfen Sie dann die anderen Zugriffswege dieser Person.

## Verwandte Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Ordner per Link freigeben](/sharing/folder-link)
- [Freigabelink mit Passwort schützen](/sharing/password-link)
- [Vorhandenes Video zur Ordnerfreigabe mit Widerruf ansehen](https://dosya.dev/tutorials/share-a-folder-with-a-link/)
