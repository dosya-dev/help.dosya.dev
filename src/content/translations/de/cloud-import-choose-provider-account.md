---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "de",
  "revision": 1,
  "title": "Das richtige Cloud-Dienstkonto auswählen",
  "summary": "Bestimmen Sie das verbundene Quellkonto anhand der E-Mail-Adresse. Wechseln Sie ohne alte Auswahl und bestätigen Sie vor dem Import die gewünschte Quelle.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts, apps/api/src/pages/api/cloud/accounts/index.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Enge Prüfung der Importbedienelemente am 2026-10-22 anhand von apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx und apps/web/src/components/cloud-import/connected-accounts-card.tsx: Dienstseiten verwenden dienstspezifische Importschaltflächen. Kontozeilen verwenden Importieren. Das Prüfdatum der gesamten Anleitung bleibt unverändert.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "Cloud-Import Dienstkonto auswählen",
    "Cloud-Import Dienstauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosya speichert jede verbundene Identität von Google Drive, OneDrive oder Dropbox in einer eigenen Kontozeile. Der Importdialog zeigt eine E-Mail-Auswahl erst bei mehreren verbundenen Konten desselben Dienstes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Prüfen Sie unter Verbundene Konten die gewünschte Dienstadresse. Wählen Sie dieselbe Adresse im Importdialog. Nach einem Kontowechsel müssen Stammordner und leere Auswahl erscheinen. Starten Sie den Import und bestätigen Sie dieselbe Adresse in der Startmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie unter Verbundene Konten die gewünschte Dienstadresse. Wählen Sie dieselbe Adresse im Importdialog. Nach einem Kontowechsel müssen Stammordner und leere Auswahl erscheinen. Starten Sie den Import und bestätigen Sie dieselbe Adresse in der Startmeldung. <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Dienstseite und prüfen Sie **Verbundene Konten**. Jede Zeile zeigt Dienstadresse und relative Verbindungszeit.
2. Nutzen Sie, wenn vorhanden, **Importieren** an der gewünschten Zeile. Deren Konto-ID wird im Dialog vorausgewählt.
3. Haben Sie die allgemeine Importschaltfläche statt **Importieren** an einer Kontozeile genutzt, wählen Sie im Dialog die passende E-Mail-Adresse.
4. Nach einem Wechsel müssen **Stammordner**, neu geladene Inhalte und ein zurückgesetzter Auswahlzähler erscheinen. Ordner-IDs eines anderen Kontos dürfen nicht erhalten bleiben.
5. Prüfen Sie unter dieser Dienstadresse einen erkennbaren Ordner oder Dateinamen. Wählen Sie nur die benötigten Wurzelelemente.
6. Wählen Sie **Importieren**. Unter **Import gestartet** muss auf **Von** dieselbe geprüfte Adresse folgen.

Der vom Dienst gelieferte Kontoname wird gespeichert. Die aktuelle Auswahl verwendet aber `account_email`. Maßgeblich ist daher die E-Mail-Adresse. Konten sind an Ihr dosya-Konto und nicht an einen Workspace gebunden. Der Import schreibt in den aktiven dosya-Workspace. Ein Kontowechsel leert bewusst Pfadnavigation und Markierungen.

## Erwartetes Ergebnis

Startmeldung und Fortschrittskarte nennen dieselbe Quelladresse wie die auf der Dienstseite gewählte Kontozeile. Quellnamen stammen von dieser Identität. Keine Auswahl eines anderen verbundenen Kontos bleibt nach dem Wechsel erhalten.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Dateien des Dienstes durchsuchen](/integrations/cloud-import-browse-provider)
