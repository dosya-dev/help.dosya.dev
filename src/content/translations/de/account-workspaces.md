---
{
  "articleId": "hc-account-workspaces",
  "locale": "de",
  "revision": 1,
  "title": "Alle Workspaces Ihres Kontos prüfen",
  "summary": "Prüfen Sie unter „Meine Workspaces“ Ihre Mitgliedschaften und Rollen. Wechseln Sie über die Workspace-Auswahl zum gewünschten Workspace, um Dateien oder Einstellungen zu prüfen.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts und apps/api/src/lib/workspace/member-workspaces.ts geprüft. Die Prüfung blieb lokal und stellte keine Anfrage an Produktion, Datenbank oder externe Dienste.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspaces im Konto",
    "Workspace-Mitgliedschaft",
    "Workspace-Rolle",
    "Cloud-Speicher-Workspaces"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
Die Profilseite **Meine Workspaces** listet kontoweit Ihre Mitgliedschaften auf. Sie zeigt jeden erreichbaren Workspace, der sich nicht im Löschvorgang befindet, auch Workspaces anderer Inhaber. Über die Liste können Sie weder den aktiven Workspace wechseln noch einzelne Workspace-Zeilen öffnen.

Jeder Eintrag zeigt Name und Symbol des Workspaces, die Zeit seit Ihrem Beitritt und eine Rollenmarkierung. Standardrollen sind **Inhaber**, **Admin**, **Mitglied** und **Betrachter**. Eine vom Workspace festgelegte Rolle erscheint als **Benutzerdefinierte Rolle**, da die Liste deren Namen nicht erhält.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="Kontoprüfung mit Workspace-Namen und Rollen vor dem Wechsel in einen Workspace zur weiteren Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst die Mitgliedschaftszeile. Wechseln Sie dann über die Workspace-Auswahl, wenn Sie Dateien oder Einstellungen dieses Workspaces prüfen möchten. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil** und wählen Sie **Meine Workspaces**. Öffnen Sie in der schmalen Webansicht zuerst **Profil** und dann die Zeile **Meine Workspaces**.
2. Vergleichen Sie Name und Symbol mit dem erwarteten Workspace. Die Liste ist nach der Erstellungszeit der Workspaces sortiert, nicht nach zuletzt genutzten Workspaces.
3. Lesen Sie die Rollenmarkierung. **Inhaber** hat die Inhaberschaft; **Admin**, **Mitglied** und **Betrachter** haben unterschiedliche Berechtigungen. Bei **Benutzerdefinierte Rolle** finden Sie den genauen Namen in den Team-Einstellungen dieses Workspaces.
4. Notieren Sie die Zeit unter **Seit**, wenn Ihnen eine Mitgliedschaft unbekannt ist.
5. Wählen Sie zum Prüfen von Inhalten denselben Workspace in der Hauptauswahl. Prüfen Sie dessen Namen erneut, bevor Sie Dateien, Mitglieder, Speicherregeln oder Freigabeeinstellungen ändern.
6. Nutzen Sie zum Verlassen oder Löschen die vorgesehene Mitgliedschafts- oder Workspace-Aktion. Die Profilliste dient nur zur Ansicht.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profil mit Zugang zur kontoweiten Mitgliedschaftsliste My workspaces." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Profilnavigation führt zu <strong>My workspaces</strong>. Dort stehen die Mitgliedschaften des Kontos, ohne den aktuellen Workspace zu wechseln. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Liste enthält

Der Server schließt Workspaces mit dem Inhaltsstatus **deleting** aus. Normale Browser- und Mobilsitzungen erhalten alle Mitgliedschaften des aktuellen Kontos. Ein auf einen Workspace beschränkter API-Schlüssel erhält nur diesen Workspace. API-Schlüssel sind jedoch nicht der normale Profilzugang.

Mitgliedschaften in Workspaces anderer Inhaber zählen nicht zur Erstellungsgrenze des kostenlosen Tarifs. Diese gilt für eigene Workspaces: Das Konto darf höchstens **3** besitzen. Die Seite kann daher mehr als drei Mitgliedschaften anzeigen.

## Fehlerbehebung

Steht dort **Keine Workspaces**, prüfen Sie die E-Mail-Adresse im Profilkopf und laden Sie neu. Ein fehlender Workspace wurde möglicherweise aus Ihren Mitgliedschaften entfernt oder wird gelöscht. Bei **Benutzerdefinierte Rolle** finden Sie Rollenname und Berechtigungen auf der Team-Seite dieses Workspaces.

Ändern Sie bei einer unbekannten Mitgliedschaft keine Inhalte, bis Klarheit über den Inhaber und die Einladung besteht. Geben Sie bei der Meldung die Beitrittszeit und den Workspace-Namen an.

## Erwartetes Ergebnis

Sie können jeden gelisteten Workspace zuordnen und verstehen die angezeigte Rolle. Sie wechseln erst in den gewünschten Workspace, wenn weitere Prüfungen nötig sind.

## Weitere Anleitungen

- [Wechseln Sie den Workspace](/account/switch-workspaces)
- [Verlassen oder löschen Sie einen Workspace](/workspaces/member-removal)
