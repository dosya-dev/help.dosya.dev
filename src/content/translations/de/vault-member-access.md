---
{
  "articleId": "hc-vault-members",
  "locale": "de",
  "revision": 1,
  "title": "Zugriff auf einen Vault-Bereich erteilen oder entziehen",
  "summary": "Laden Sie eine Person mit dosya-Konto in einen verschlüsselten Bereich ein. Prüfen Sie den Kontakt vor dem Erstvertrauen; Schlüsselrotation entzieht künftigen Zugriff.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Vault-Mitgliederliste, Einladung, Warnung zu Vertrauen beim Erstkontakt und Widerrufsbestätigung am 2026-10-12 lokal anhand aktueller Web-App und Verschlüsselungszustand geprüft. Screenshots verwenden isolierte Beispielmitglieder.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault-Bereich freigeben",
    "Vault-Mitglieder",
    "in verschlüsselten Bereich einladen",
    "Vault-Zugriff widerrufen",
    "Bereichsschlüssel rotieren",
    "Vertrauen beim Erstkontakt"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
Vault-Zugriff gilt für jeden verschlüsselten Bereich einzeln. Laden Sie die Person über ihre dosya-E-Mail-Adresse unter **Mitglieder** ein. Bestätigen Sie den Kontakt über einen anderen Kanal und widerrufen Sie die Mitgliedschaft, wenn der Zugriff enden soll.

## Vor dem Start

- Entsperren Sie Vault und öffnen Sie genau den freizugebenden Bereich.
- Bestätigen Sie die dosya-Konto-E-Mail des Empfängers über einen vertrauten Kanal.
- Lassen Sie den Empfänger zuerst Vault-Verschlüsselung einrichten. Ohne verschlüsselte Identität ist noch keine Einladung möglich.
- Entfernen Sie vor Freigabe nicht zugehörige Dateien aus dem gemeinsamen Bereich.
- Widerruf löscht keine schon vom Mitglied heruntergeladenen Kopien.

## Mitglied einladen

1. Öffnen und entsperren Sie **Vault**. Wählen Sie den gewünschten Bereich.
2. Wählen Sie **Mitglieder** über der Dateiliste.
3. Prüfen Sie aktuelle Mitglieder und den Bereichsnamen im Dialogtitel.
4. Geben Sie die vollständige dosya-E-Mail-Adresse der Person ein.
5. Bestätigen Sie die Adresse mit dem Empfänger über einen anderen Kanal. Beim Erstkontakt beruht der Zugriff auf Ihrem Vertrauen in das Schlüsselmaterial.
6. Wählen Sie **Einladen** und warten Sie, bis die Mitgliederliste aktualisiert ist.
7. Lassen Sie den Empfänger Vault entsperren und unter **Mit mir geteilt** nach dem Bereich suchen.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="dosya-Vault-Mitgliederdialog für verschlüsselten Bereich Board records mit Mitgliedern, Hinweis zu Vertrauen beim Erstkontakt und Einladung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Bereichsname und Mitglieder vor Einladung. Gezeigte Personen sind isolierte Beispielkonten. Bestätigen Sie echte Kontakte außerhalb dosya vor Vertrauen in deren erstes Schlüsselmaterial. <a href="/screenshots/vault-members-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Mitgliedszugriff widerrufen

1. Öffnen Sie den Bereich und **Mitglieder**.
2. Finden Sie die genaue E-Mail-Adresse, deren Zugriff enden soll.
3. Wählen Sie für diese Adresse die Widerrufsaktion.
4. Lesen Sie die Bestätigung: Die Schlüsselrotation verhindert, dass das Mitglied künftige Inhalte lesen kann. Bereits heruntergeladene Kopien bleiben bei der Person.
5. Wählen Sie **Widerrufen** und lassen Sie Vault bis zum Ende der Schlüsselrotation offen.
6. Öffnen Sie **Mitglieder** erneut und prüfen Sie, ob die Adresse fehlt.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="dosya-Vault-Widerrufsbestätigung: Schlüsselrotation im Bereich, während bereits heruntergeladene Dateien beim früheren Mitglied bleiben." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Widerruf sichert künftige Bereichsinhalte durch Schlüsselrotation. Er holt oder löscht keine bereits heruntergeladene Datei zurück. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Entsperren von Vault sehen eingeladene Personen den verschlüsselten Bereich unter **Mit mir geteilt**. Nach erfolgreichem Widerruf und abgeschlossener Schlüsselrotation kann die entfernte Person künftige Inhalte nicht lesen. Ihre Adresse fehlt dann in der Mitgliederliste.

## Grenzen und Vertrauen

- Vault-Bereichsmitgliedschaft ist von gewöhnlicher Workspace-Mitgliedschaft und Freigabelinks getrennt.
- Automatischer Schutz durch Schlüsseltransparenz steht in der aktuellen Oberfläche noch nicht bereit. Bestätigen Sie neue Kontakte über einen getrennten Kanal.
- Empfänger brauchen bereits eine Vault-Verschlüsselungsidentität.
- Widerruf entfernt keine lokalen Downloads oder anderweitig gespeicherten Kopien ehemaliger Mitglieder.
- Schlüsselrotation großer Bereiche braucht Zeit. Schließen Sie die Sitzung nicht. Nehmen Sie Erfolg erst nach UI-Bestätigung an.

## Fehlerbehebung

**Die Person hat noch keine Verschlüsselung eingerichtet.** Lassen Sie sie Vault öffnen, ihre Identität erstellen und den Wiederherstellungsschlüssel sichern. Versuchen Sie anschließend erneut, sie einzuladen.

**Falsche E-Mail eingeladen.** Widerrufen Sie diese Mitgliedschaft zeitnah. Warten Sie die Schlüsselrotation ab und laden Sie dann die geprüfte Adresse ein.

**Empfänger findet den Bereich nicht.** Bestätigen Sie die genaue Konto-E-Mail. Lassen Sie Vault entsperren, **Mit mir geteilt** prüfen und die aktuelle Sitzung neu laden.

**Mitglieder laden nicht.** Lassen Sie Vault entsperrt, prüfen Sie aktiven Bereich und Verbindung und versuchen Sie erneut. Erstellen Sie keinen doppelten Bereich als Ausweg.

**Widerruf scheint festzustecken.** Lassen Sie Vault während der Schlüsselrotation offen. Sichern Sie bei einem Fehler die Meldung und den Bereichsnamen für den privaten Support. Passphrase und Wiederherstellungsschlüssel gehören nie in den Bericht.

## Weitere Anleitungen

- [dosya Vault verstehen](/files/vault-overview)
- [dosya Vault einrichten und entsperren](/files/vault-setup)
- [Verschlüsselte Vault-Dateien hoch- und herunterladen](/files/vault-files)
- [Vault-Entsperrfehler beheben](/troubleshooting/vault-unlock)
