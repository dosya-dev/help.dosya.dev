---
{
  "articleId": "hc-encryption-at-rest",
  "locale": "de",
  "revision": 1,
  "title": "Verschlüsselung im Ruhezustand und bei der Übertragung verstehen",
  "summary": "Erfahren Sie, wie gewöhnliche Dosya-Dateien mit AES-256 im Ruhezustand geschützt werden, Verbindungen Daten bei der Übertragung schützen und wann clientseitige Verschlüsselung mit Vault nötig ist.",
  "category": "account",
  "articleSlug": "encryption-at-rest",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 anhand der veröffentlichten Datenschutzerklärung, src/pages/help.astro, src/pages/vault.astro, aktueller Vault-API-Quellen und Protokolldokumentation geprüft. Dies erklärt die Architektur. Keine produktiven Verschlüsselungsschlüssel oder Kundendaten eingesehen.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-sftp-connect",
    "hc-security-notifications"
  ],
  "keywords": [
    "Cloud-Speicher-Verschlüsselung",
    "AES-256-Verschlüsselung im Ruhezustand",
    "verschlüsselte Dateispeicherung",
    "Dateiupload über TLS",
    "Dosya-Sicherheit",
    "clientseitige Verschlüsselung"
  ],
  "sourceRevision": 1,
  "sourceHash": "d83a296dd00ed4b7db02b5c63d8f0aa9a104003ca70cfc456c5a2f1672b2750c"
}
---
Dateien im gewöhnlichen Dosya-Speicher sind beim Speicherdienst durch **AES-256-Verschlüsselung im Ruhezustand** geschützt. Verbindungen schützen Daten bei der Übertragung: HTTPS-Dienste erfordern **TLS 1.2 oder höher**, aktuelle unterstützte Clients handeln **TLS 1.3** aus. SFTP-Sitzungen nutzen **SSH** statt TLS.

Verschlüsselung im Ruhezustand und clientseitige Verschlüsselung erfüllen unterschiedliche Aufgaben. Gewöhnliche Dateien erreichen Dosya über eine verschlüsselte Verbindung und werden dann serverseitig im Speicher verschlüsselt. **Vault** ergänzt clientseitige Verschlüsselung: Das Gerät verschlüsselt Vault-Inhalte vor dem Upload, der Dienst speichert Chiffretext.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" alt="Verschlüsselungsgrenzen: HTTPS- oder SSH-Übertragung, gewöhnlicher verschlüsselter Speicher und clientseitiger Vault-Schutz." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entscheiden Sie bei der Wahl der Speicherart, ob Übertragungs- und serverseitiger Schutz genügen oder die Datei zuerst auf Ihrem Gerät verschlüsselt werden muss. <a class="workflow-map-full" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: passenden Schutz wählen

1. Bewerten Sie Sensibilität, Zusammenarbeit, Wiederherstellungsbedarf und die Vorschriften Ihrer Organisation für die Datei.
2. Nutzen Sie gewöhnlichen Speicher, wenn Sie die normale **Dateien**-Oberfläche, Vorschauen, Integrationen, Freigaben und Kontowiederherstellung benötigen.
3. Prüfen Sie, ob Web- und API-Endpunkte `https://` nutzen. Verbinden Sie einen SFTP-Client über SSH mit `sftp.dosya.dev`.
4. Nutzen Sie **Vault**, wenn Inhalte vor dem Empfang durch Dosya auf dem Gerät verschlüsselt werden müssen und Sie eine separate Passphrase und einen Wiederherstellungsschlüssel verwalten können.
5. Bewahren Sie den Vault-Wiederherstellungsschlüssel unabhängig vom angemeldeten Browser auf, bevor Sie unersetzliche Inhalte in einen verschlüsselten Bereich legen.
6. Testen Sie den Weg mit einer nicht sensiblen Datei. Laden Sie sie über den vorgesehenen Client herunter und prüfen Sie das Ergebnis, bevor Sie den Arbeitsablauf übernehmen.

## Schutz durch die einzelnen Ebenen

**Verschlüsselung bei der Übertragung** schützt die Verbindung zwischen Client und Dosya. HTTPS nutzt TLS, SFTP nutzt SSH. Diese Ebene verringert die Offenlegung im Netzwerk, endet aber beim Dienst, der die Anfrage empfängt.

**Verschlüsselung im Ruhezustand** schützt gespeicherte gewöhnliche Dateiobjekte mit AES-256 auf dem Server. Das bedeutet keine Ende-zu-Ende-Verschlüsselung und verhindert keinen Zugriff, der über Konto, Workspace-Rolle, Integration, API-Schlüssel oder Freigabelink gewährt wird.

**Clientseitige Vault-Verschlüsselung** schützt die Datei vor der Übertragung. Eine Vault-Passphrase oder ein Wiederherstellungsschlüssel entsperrt die lokale Verschlüsselungsidentität. Bei Verlust beider können Inhalte endgültig unlesbar werden. Dosya kann diese Passphrase nicht wie ein Kontopasswort zurücksetzen.

## Praktische Sicherheitsgrenzen

- Ein Freigabelink mit Passwort kontrolliert den Empfängerzugriff auf eine gewöhnliche gespeicherte Datei. Er verwandelt sie nicht in Vault-Chiffretext.
- API-Schlüssel, WebDAV-Verbindung, S3-Gateway oder SFTP-Sitzung erreichen nur gewöhnliche Inhalte gemäß Konto-, Rollen-, Workspace- und Schlüsselbeschränkungen. Vault-Dateien sind von diesen Verbindungswegen ausgeschlossen.
- Verschlüsselung schützt keine entsperrte Sitzung vor jemandem, der das Gerät kontrolliert. Sperren Sie Vault, melden Sie sich auf gemeinsam genutzten Geräten ab, aktivieren Sie Zwei-Faktor-Authentifizierung und widerrufen Sie unbekannte Sitzungen.
- Das Herunterladen einer Vault-Datei erstellt am gewählten Ziel eine entschlüsselte lokale Kopie. Sichern oder löschen Sie diese Klartextkopie gemäß Ihren Geräterichtlinien.

## Erwartetes Ergebnis

Sie können den Schutz jeder Phase benennen, erklären, wer die gewählte Speicherart entsperren kann, und gewöhnlichen Speicher oder Vault wählen, ohne serverseitige und clientseitige Verschlüsselung zu verwechseln.

## Häufige Fragen

### Werden alle hochgeladenen Dateien verschlüsselt?

Gewöhnliche Dateien werden bei der Übertragung und im Ruhezustand verschlüsselt. Vault-Dateien zusätzlich clientseitig vor dem Upload.

### Ist AES-256 im Ruhezustand dasselbe wie Ende-zu-Ende-Verschlüsselung?

Nein. AES-256 bezeichnet die Verschlüsselung gewöhnlicher gespeicherter Dateien im Ruhezustand. Ende-zu-Ende-Schutz hängt davon ab, wo verschlüsselt wird und wer die Verschlüsselungsschlüssel hält. Diesen weitergehenden Schutz bietet Dosya mit Vault.

### Welches Protokoll schützt SFTP-Verkehr?

SFTP nutzt SSH. Diese Sitzung verwendet weder HTTPS noch TLS.

## Weitere Anleitungen

- [Dosya Vault verstehen](/files/vault-overview)
- [Vault-Identität erstellen und entsperren](/files/vault-setup)
- [SFTP-Client verbinden](/integrations/sftp-connect)
- [Sicherheitsmitteilungen prüfen](/account/security-notifications)


