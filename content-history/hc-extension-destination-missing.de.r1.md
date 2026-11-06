---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "de",
  "revision": 1,
  "title": "Fehlendes Speicherziel der Erweiterung wiederfinden",
  "summary": "Prüfen Sie Workspace-Zugriff, Regeln für verborgene Ordner und den einstündigen Cache. Finden Sie ein zulässiges Ziel, ohne eingereihte Speichervorgänge zu verlieren.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts, apps/api/src/pages/api/folders/tree.ts geprüft. Produktivverhalten zu „Fehlendes Speicherziel der Erweiterung wiederfinden“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "Speicherziel der Erweiterung fehlt",
    "Fehlerbehebungsdetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Ein Ziel kann wegen Workspace-Auswahl, Ordnersichtbarkeit, Rollenberechtigungen oder des einstündigen Ordner-Caches fehlen. Die Ordnerauswahl hat keine Aktion zum manuellen Neuladen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Vier Felder: Workspace der Ordnerauswahl prüfen, zulässige Ordner suchen, einstündigen Cache berücksichtigen und wiedergefundenes Ziel testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den Workspace und die Ordnersichtbarkeit. Berücksichtigen Sie gecachte Ergebnisse und testen Sie einen unbedenklichen Speichervorgang im wiedergefundenen Ziel. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Zielzeile unter **Saving to** und prüfen Sie den Workspace in **Choose a folder**.
2. Bei mehreren zulässigen Workspaces wechseln Sie zum richtigen. Vault-Workspaces fehlen bewusst, weil die Erweiterung verschlüsselte Ziele ausschließt.
3. Suchen Sie den genauen Namen unter **Search folders**. Mitglieder mit Ordnerbeschränkung sehen nur ihren zugewiesenen Teilbaum. Verborgene Ordner fehlen in der API-Antwort.
4. Fehlt der Ordner weiter, prüfen Sie dasselbe Konto in Dosya. Die Rolle benötigt `access_files`. Der Ordner muss innerhalb der Workspace-Grenze des Mitglieds sichtbar sein.
5. Beachten Sie den einstündigen lokalen Ordner-Cache. Es gibt kein **Refresh**. Schließen und öffnen Sie die Auswahl nach Ende der Cache-Gültigkeit erneut. Oder erstellen Sie über **New folder here** ein passendes Ziel. Diese Aktion macht den gecachten Baum ungültig.
6. Wählen Sie die wiedergefundene Zeile und speichern Sie ein unbedenkliches Element. Prüfen Sie den Ordnernamen im fertigen Eintrag unter **Recent saves**, bevor Sie private Inhalte dort speichern.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Dosya-Autorisierungsseite mit eingeschränkten Speicher- und Ordnerberechtigungen der Erweiterung." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Die Autorisierung erlaubt Speichern und Ordnererstellung. Die Ordnersichtbarkeit richtet sich dennoch nach der Workspace-Mitgliedschaft und den Zugriffsregeln. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein zulässiger Ordner erscheint als Ziel unter **Saving to**. Oder sein Fehlen erklärt sich durch Vault-Ausschluss, Rollenzugriff, Ordnerbeschränkung, Ausblendung oder einstündigen Cache.

Melden Sie sich nicht nur zum Neuladen der Auswahl ab. Abmelden löscht Tokens, Ziel, gecachte und zuletzt verwendete Ordner, gesperrte Ursprungsadressen sowie lokal eingereihte Aufnahmen und deren Datenobjekte. Bereits hochgeladene Dateien bleiben in Dosya.

## Verwandte Anleitungen

- [Browser-Erweiterung neu verbinden](/extension/extension-reconnect)
- [Erweiterungsberechtigungen prüfen](/extension/extension-permissions)
