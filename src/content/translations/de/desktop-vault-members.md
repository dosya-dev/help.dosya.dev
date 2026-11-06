---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Mitglieder in der Desktop-App prüfen",
  "summary": "Prüfen Sie Vault-Mitgliedschaften, laden Sie bestehende dosya-Konten ein und widerrufen Sie Zugriff per Schlüsselrotation. Beachten Sie Berechtigungen und Grenzen.",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/vault/VaultMembers.tsx, apps/desktop/src/renderer/lib/vault/engine.ts, packages/e2ee-client/src/workspace.ts und apps/api/src/pages/api/e2ee/role-gates.unit.test.ts geprüft. Produktivverhalten nicht getestet; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Desktop-Vault-Mitglieder",
    "Vault in der Desktop-App",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
Der Dialog **Mitglieder** listet Konten, deren Verschlüsselungsschlüssel den gewählten Bereich öffnen können. Eine Freigabe verschlüsselt den Bereichsschlüssel für den öffentlichen Schlüssel eines dosya-Kontos. dosya speichert diese Bereichsschlüssel-Freigabe, ohne den Bereichsschlüssel zu kennen.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="Vault-Mitglieder am Desktop: Mitgliederliste, Einladungsfeld für E-Mail-Adressen und Widerrufsbestätigung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Bereichsnamen und Mitglieder-E-Mail, bevor Sie verschlüsselten Zugriff gewähren oder widerrufen. <a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Entsperren Sie Vault und öffnen Sie den gewünschten Bereich. Der Dialog heißt **Mitglieder: _Bereichsname_**.
- Die eingeladene Person braucht bereits ein dosya-Konto und eine E2EE-Identität. Findet das Schlüsselverzeichnis keine Identität zur E-Mail-Adresse, meldet die App **Diese Person hat die Verschlüsselung noch nicht eingerichtet.**
- Bei Bereichen mit Speicher-Workspace erfordert die Ansicht **view_team_members**, Einladen **invite_members** und Widerruf anderer Mitglieder **manage_roles**. Ältere Bereiche ohne Workspace-Zuordnung verwenden die verschlüsselte Bereichsmitgliedschaft, da keine Workspace-Rolle geprüft werden kann.
- Vault hat keine separate Tarifschranke. Workspace-Rollen und aktuelle Bereichsmitgliedschaft steuern diese Aktionen.

## Schritte

1. Wählen Sie **Mitglieder** im offenen Bereich. Suchen Sie Ihre E-Mail-Adresse. Diese Zeile trägt **Sie** und bietet keine Widerrufsschaltfläche.
2. Geben Sie zum Einladen die genaue Konto-E-Mail unter **teammitglied@beispiel.de** ein und wählen Sie **Einladen**. Die Eingabetaste löst dieselbe Aktion aus.
3. Prüfen Sie die Person vor der Freigabe über einen anderen Kanal. Der Dialog warnt: **Der Zugriff beruht auf Vertrauen beim Erstkontakt. Überprüfen Sie die Identität des Kontakts über einen anderen Kanal. Ein automatischer Schutz durch Schlüsseltransparenz folgt später.**
4. Prüfen Sie, ob die neue E-Mail-Adresse erscheint. Nach dem Neuladen der Mitgliedschaftsliste findet die eingeladene Person den Bereich unter **Mit mir geteilt**. Es wird keine Klartextdatei per E-Mail gesendet.
5. Wählen Sie zum Entfernen eines anderen Mitglieds **Zugriff widerrufen**, lesen Sie **Zugriff widerrufen?** und bestätigen Sie **Widerrufen** erst nach Prüfung von E-Mail-Adresse und Bereichsnamen.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Übersicht mit für jedes berechtigte Mitglied einzeln verschlüsselten Bereichsschlüsseln." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Jedes berechtigte Mitglied erhält eine verschlüsselte Bereichsschlüssel-Freigabe statt des Schlüssels im Klartext. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was ein Widerruf ändert

Ein Widerruf rotiert den Bereichsschlüssel und verschlüsselt Datei- und Ordnerdatensätze neu für alle verbleibenden Mitglieder. Bei großen Bereichen kann das spürbar dauern. Lassen Sie dosya bis zum Neuladen der Mitgliederliste offen. Künftige Inhalte sind für die entfernte Person unlesbar. Früher heruntergeladene Inhalte bleiben bei ihr und lassen sich nicht zurückholen.

Das angemeldete Mitglied kann sich nicht selbst den Zugriff entziehen. Die Desktop-App verbirgt **Zugriff widerrufen** in seiner Zeile. Der Verschlüsselungsclient weist einen Selbstwiderruf ab, bevor er eine Schlüsselrotation anfordert. Andere aktuelle Mitglieder können den Bereichsersteller in der Liste auswählen. Der Rotationsendpunkt lehnt das mit **The creator of this workspace cannot be revoked** ab. Ein Widerruf ist sicherheitsrelevant und wird nicht automatisch rückgängig gemacht. Bei versehentlichem Entfernen muss der Zugriff mit einem neuen verschlüsselten Schlüssel erneut gewährt werden.

## Fehlerbehebung

- **You don’t have permission to view members of this workspace**: Bitten Sie einen Workspace-Admin um **view_team_members**.
- **You don’t have permission to add members to this workspace**: Ein Inhaber oder Rollenverwalter muss **invite_members** gewähren oder selbst einladen.
- **You don’t have permission to remove members from this workspace**: Der aktuellen Rolle fehlt **manage_roles**.
- **Widerruf nicht möglich.** lässt die Mitgliedschaft unverändert. Versuchen Sie es nach Wiederherstellung von Verbindung oder Berechtigung erneut. Nehmen Sie keine abgeschlossene Schlüsselrotation an.
- **Keine Mitglieder** kann bedeuten, dass die Listenanfrage keine sichtbaren Zeilen lieferte. Prüfen Sie Ihre Mitgliedschaft und öffnen Sie den Bereich erneut, bevor Sie Zugriff gewähren.

## Erwartetes Ergebnis

Die Liste zeigt eine abgeschlossene Freigabe oder einen Widerruf. Eingeladene Konten erhalten über ihre eigenen Schlüssel verschlüsselten Zugriff. Nach erfolgreicher Schlüsselrotation verliert ein entferntes Konto künftigen Bereichszugriff. Frühere Exportkopien liegen weiter außerhalb der Kontrolle von dosya.

## Weitere Anleitungen

- [Vault verstehen](/files/vault-overview)
- [Vault wiederherstellen](/files/vault-recovery)
