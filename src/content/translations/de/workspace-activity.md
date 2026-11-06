---
{
  "articleId": "hc-workspace-activity",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Aktivität und Protokolldetails lesen",
  "summary": "Filtern Sie das Workspace-Protokoll und klappen Sie forensische Details auf. Prüfen Sie, welche Einträge und Namen Ihre Rolle sehen darf.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Aktivitätsseite, Filter, Seiteneinteilung, Ereignisdetails und Sichtbarkeitsgrenzen am 2026-10-12 anhand lokaler aktueller Web-App, API und Sichtbarkeitstests geprüft. Screenshot-Ereignisse nutzen isolierte repräsentative Daten.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Aktivitätsprotokoll",
    "Prüfprotokoll",
    "Workspace-Verlauf",
    "Filter",
    "Quell-IP",
    "Anfrage-ID"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
Das Workspace-Aktivitätsprotokoll zeigt berechtigten Mitgliedern, wer eine Aktion ausführte, welche Ressource sie betraf, wann und gegebenenfalls woher die Anfrage kam. Untersuchen Sie damit unerwartete Änderungen, prüfen Sie Verwaltungsarbeit oder grenzen Sie einen Support-Bericht ein.

Der kompakte Bereich **Letzte Aktivitäten** auf der Seite Team zeigt einige Ereignisse. Öffnen Sie **Aktivität** für Filter, Seitensteuerung und aufklappbare Details.

## Vor dem Start

- Wählen Sie den zu untersuchenden Workspace.
- Ihre Rolle benötigt die Berechtigung **Aktivitätsprotokoll ansehen** und Zugriff auf die Aktivitätsseite.
- Ordnerbeschränkte Mitglieder dürfen das Workspace-weite Protokoll nicht öffnen.
- Notieren Sie ungefähre Zeit, Mitglied, Ressourcennamen oder gesuchte Aktion.
- Einträge belegen erfasste Anfragen. Sie ersetzen keine Prüfung des aktuellen Datei-, Mitglieds- oder Linkzustands.

## Schritte: Ereignis finden

1. Öffnen Sie **Aktivität** über die Workspace-Navigation oder **Alle** neben einem Aktivitätsbereich der Übersicht.
2. Prüfen Sie die Gesamtzahl unter **Aktivitätsprotokoll**.
3. Öffnen Sie **Kategorie** und wählen Sie Bereiche, etwa Dateien, Freigabe, Team oder Authentifizierung.
4. Begrenzen Sie die Liste mit **Mitglied** auf eine oder mehrere handelnde Personen.
5. Wählen Sie unter **Aktion** genaue Ereignistypen. Kategorien begrenzen die verfügbaren Aktionen.
6. Prüfen Sie die Zeilen. Sie nennen, soweit verfügbar, Person, Aktion, Ressource und relative Zeit.
7. Blättern Sie unten mit der Seitensteuerung zu älteren Ereignissen.
8. **Filter leeren** stellt die vollständige Ansicht wieder her.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="dosya-Activity-log mit Category-, Member- und Action-Filtern, mehreren Workspace-Ereignissen und Seitensteuerung." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kombinieren Sie Kategorie-, Mitglieds- und Aktionsfilter. Blättern Sie dann zu älteren Einträgen. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ereignisdetails prüfen

1. Wählen Sie eine Zeile zum Aufklappen.
2. Lesen Sie unter **Zeitpunkt** den absoluten Zeitstempel und das relative Alter.
3. Prüfen Sie **Herkunft**, falls Quell-IP und ungefähre geografische Angabe verfügbar sind.
4. **Gerät** zeigt den ermittelten Browser und das Betriebssystem.
5. Unterscheiden Sie unter **Quelle** zwischen Web-Aktivitäten und Aktivitäten über unterstützte Integrationen oder Protokolle.
6. Prüfen Sie **Ergebnis** auf Erfolg, Fehler oder Ablehnung.
7. Prüfen Sie sichtbare Kennungen unter **Ressource**, **Request** und **Sitzung**. Sie helfen dem Support bei privaten Anfragen, zugehörige Einträge zu finden.
8. Wählen Sie die Zeile erneut zum Schließen.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="Erweitertes dosya-Workspace-Ereignis mit Zeit, Quell-IP, geografischer Angabe, Gerät, Quelle, Ergebnis, Ressource und Sitzung." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Klappen Sie eine Zeile für erfassten Kontext auf. Nennen Sie Anfrage- oder Sitzungskennungen in privaten Supportfällen, falls sichtbar. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Das Protokoll zeigt die für Ihre Rolle erlaubten Aktivitäten mit den neuesten zuerst. Filter ändern die Gesamtzahl, Seitenwechsel zeigen ältere Zeilen. Beim Aufklappen sehen Sie den für dieses Ereignis erfassten Kontext.

Eine Fehler- oder Ablehnungsmarkierung bedeutet, dass die Anfrage nicht erfolgreich endete. Vergleichen Sie vor einer Bewertung der Änderung den aktuellen Ressourcenzustand.

## Grenzen und Datenschutz

- Nicht jedes Ereignis enthält alle Details. Quell-IP, geografische Angabe, Gerät, Anfrage-ID oder Sitzungs-ID können fehlen.
- Ungefähre geografische Angaben können VPN, Proxy, Firmengateway oder Mobilfunkanbieter widerspiegeln.
- Unzugängliche Datei- oder Ordnernamen werden zurückgehalten.
- Ohne vollen Aktivitätszugriff sehen Mitglieder auf anderen Seiten möglicherweise nur begrenzte Zusammenfassungen.
- Ordnerbeschränkte Mitglieder dürfen die volle Workspace-Aktivitätsseite nicht nutzen.
- Das Protokoll erfasst unterstützte Produktaktionen, keine laufenden Netzwerkpakete und keinen Verlauf der Dateiinhalte.
- Relative Zeitangaben ändern sich, je länger die Seite geöffnet ist. Nutzen Sie zur Untersuchung den absoluten Zeitstempel der erweiterten Ansicht.

## Fehlerbehebung

**Aktivität ist nicht verfügbar.** Es fehlt die Berechtigung **Aktivitätsprotokoll ansehen**, Seitenzugriffsregeln verhindern den Zugriff oder das Mitglied ist ordnerbeschränkt. Bitten Sie einen Inhaber, Rolle und Umfang zu prüfen.

**Kein Ereignis passt.** Leeren Sie Filter, blättern Sie für einen größeren Zeitraum zurück und prüfen Sie die Zuordnung von Aktion und Kategorie.

**Ein Ressourcenname fehlt.** Die Ressource kann gelöscht sein oder ihr Name ist für Sie nicht sichtbar. Nutzen Sie Ereignistyp, Zeitstempel und Kennung, ohne diese Grenze zu umgehen.

**Die geografische Angabe wirkt falsch.** Quellpositionen sind ungefähr und zeigen oft den Netzausgang. Vergleichen Sie IP, Gerät und Sitzung mit bekannten Zugriffsmustern.

**Ein Ereignis muss untersucht werden.** Sichern Sie Zeitstempel, Person, Aktion, Ergebnis, Ressource, Anfrage- und Sitzungs-ID. Senden Sie diese über [privaten Support](https://app.dosya.dev/support). Veröffentlichen Sie keine sensiblen IP- oder Sitzungsangaben.

## Häufige Fragen

### Nach mehreren Mitgliedern oder Kategorien filtern?

Ja. Die Filtermenüs unterstützen eine Mehrfachauswahl. Die aktive Kombination bestimmt die Ergebnisse.

### Bedeutet eine gescheiterte Anmeldung Kontozugriff?

Nein. Fehler oder Ablehnung bedeuten, dass dieser erfasste Versuch nicht gelang. Prüfen Sie bei einem unbekannten Versuch benachbarte Ereignisse und aktive Sitzungen.

### Kann das Protokoll gelöschte Dateien oder Mitglieder wiederherstellen?

Nein. Das Protokoll erfasst Kontext. Nutzen Sie den passenden Wiederherstellungs- oder Verwaltungsweg für die aktuelle Ressource.

## Weitere Anleitungen

- [Zugriff und Downloads eines Freigabelinks prüfen](/sharing/link-activity)
- [Mitglied auf einen Ordner begrenzen](/workspaces/folder-access)
- [Mitglied entfernen, Workspace verlassen oder löschen](/workspaces/member-removal)
