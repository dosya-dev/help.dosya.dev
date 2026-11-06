---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Übersicht lesen",
  "summary": "Erfahren Sie, wie Sie Gesamtspeicher, Anspruchsquellen, eigene Workspace-Belegung und geteilte Mitgliedschaften in der kontoweiten Workspace-Übersicht richtig einordnen.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts und lib/workspace-dashboard.ts mit Snapshot-/Unit-Tests geprüft. Keine Bereitstellung oder Produktionsdaten genutzt.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "Workspace-Übersicht",
    "Workspace-Übersicht und Mitglieder",
    "Workspace-Belegung im Cloud-Speicher",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
Die kontoweite **Workspace-Übersicht** zeigt zweierlei: Ihren Speicher über eigene Workspaces und von anderen Inhabern mit Ihnen geteilte Workspaces. Sie zeigt weder letzte Aktivität noch Mitgliederzahl.

Für diese Seite genügt die Anmeldung. Beim Öffnen einer Zeile gelten weiterhin die Berechtigungen des Workspace. Bei geteilten Workspaces wird Ihre Rolle als **Inhaber**, **Admin**, **Mitglied**, **Betrachter** oder **Benutzerdefinierte Rolle** angezeigt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Konto-Workspace-Übersicht: Gesamtspeicher, Anspruchsquellen, eigene Workspace-Zeilen und von anderen Inhabern geteilte Workspaces prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unter **Ihr Speicher** finden Sie die Anspruchsquellen. Unterscheiden Sie die Belegung eigener Workspaces von den Mitgliedschaften unter **Mit Ihnen geteilt**. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bereiche der Übersicht

| Bereich | Aussage |
| --- | --- |
| **Ihr Speicher** | Belegte Bytes aller eigenen Workspaces, freie Bytes und wirksame Kontogrenze. Freie Kapazität ist nie negativ. |
| Gestapelter Nutzungsbalken | Anteil jedes eigenen Workspace am belegten Teil. Der Zeilenprozentsatz ist dessen Belegung geteilt durch den gesamten Speicheranspruch, auf ganze Prozent gerundet. |
| **Ihre eigenen Workspaces** | Name, Symbol, belegte Bytes und Anteil an der Kontogrenze. Auswahl aktiviert den Workspace und öffnet seine Übersicht. |
| **Zusammensetzung Ihres Speichers** | Grundtarif und zulässige Erweiterungen, eigene Pakete, aktive Lizenzen und Empfehlungen. Die Bytes ergeben die Gesamtsumme unter **Ihr Speicher**. |
| **Mit Ihnen geteilt** | Fremde Workspaces mit Inhabername und Ihrer Rolle. Ihre Dateibytes zählen beim Inhaber und fehlen bewusst in Ihrer Summe. |


Die private Antwort der Übersicht kann bis zu 60 Sekunden im Cache bleiben. Nach Upload, Löschen, Tarifabgleich oder Lizenzänderung werden aktualisierte Werte möglicherweise erst sichtbar, wenn Sie nach Verstreichen dieser Frist neu laden.

## Schritte

1. Öffnen Sie die Workspace-Auswahl in der Seitenleiste und **Workspace-Übersicht**.
2. Notieren Sie unter **Ihr Speicher** die formatierten Werte **belegt**, **… von … frei**, die Gesamtsumme und den Prozentsatz unter dem Balken.
3. Addieren Sie die Zeilen unter **Zusammensetzung Ihres Speichers**. Sie sollten die Gesamtsumme ergeben. Optionale Quellen mit null Bytes fehlen.
4. Prüfen Sie **Ihre eigenen Workspaces**. Lesen oder Überfahren der Farbsegmente zeigt die Beiträge zum belegten Balkenteil.
5. Prüfen Sie **Mit Ihnen geteilt** getrennt. Der Untertitel lautet **Diese nutzen den Speicher des Inhabers, nicht Ihren.** Inhaber und Rolle erklären, warum der sichtbare Workspace nicht zu Ihrem Speicher zählt.
6. Prüfen Sie vor Auswahl einer eigenen oder geteilten Zeile Namen und Symbol. Der Klick ändert den aktiven Workspace und öffnet dessen Übersicht.
7. Nutzen Sie **Mehr Speicher erhalten**, wenn die Gesamtkapazität des Inhabers begrenzt ist. Damit öffnen Sie die Abrechnung. Begrenzt eine ausdrückliche Workspace-Obergrenze neue Bytes, nutzen Sie dort **Einstellungen → Obergrenzen**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Teamübersicht eines aktiven Workspace zur Prüfung von Auswahl und Mitgliedsrollen nach der Kontoübersicht." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt Ihre Mitgliedschaft und den Inhaber. Öffnen Sie **Team** im ausgewählten Workspace, um Details zu einzelnen Mitgliedern zu sehen. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Abweichende Werte klären

**Ein geteilter Workspace fehlt in der Belegung.** Das ist beabsichtigt: Er nutzt den Speicher seines Inhabers. Unter **Mit Ihnen geteilt** stehen Inhaber und Ihre Rolle.

**Ein Zeilenprozentsatz ist kleiner als sein Anteil an belegten Bytes.** Er teilt durch den ganzen Speicheranspruch. Ein Farbsegment zeigt dagegen den Anteil am schon belegten Balkenteil.

**Eine Quelle fehlt nach Ende des Anspruchs.** Free- und abgelaufene Konten verlieren bezahlte Erweiterungs-/Sonderquellen in der wirksamen Aufstellung. Aktive eingelöste Lizenzbytes und zulässiger Empfehlungsspeicher werden getrennt ermittelt.

**Werte ändern sich nicht sofort.** Warten Sie die private Cache-Frist von 60 Sekunden ab und laden Sie einmal neu. Bleibt der Wert alt, vergleichen Sie zuerst die Speicheransicht im Workspace, bevor Sie eine Übertragung wiederholen.

**Die Workspace-Übersicht ließ sich nicht laden.** Prüfen Sie die gültige Sitzung und laden Sie erneut. Nutzen Sie keine leere oder unvollständige Ansicht für Kapazitätsentscheidungen.

## Erwartetes Ergebnis

Anspruchsquellen ergeben die Gesamtgrenze, eigene Workspace-Bytes den belegten Wert. Geteilte Mitgliedschaften fehlen in Ihrer Speicherberechnung. Eine Zeile aktiviert den Workspace, dessen Name und Inhaber Sie geprüft haben.

## Weitere Anleitungen

- [Workspace-Rollen](/workspaces/roles)
- [Teammitglieder einladen](/workspaces/invite-team)
