---
{
  "articleId": "hc-encryption-at-rest",
  "locale": "tr",
  "revision": 1,
  "title": "Depolama ve aktarım sırasında şifrelemeyi anlayın",
  "summary": "Normal dosya.dev dosyalarında depolamada AES-256 korumasını, aktarım bağlantılarını ve Vault istemci tarafı şifrelemesinin ne zaman uygun olduğunu öğrenin.",
  "category": "account",
  "articleSlug": "encryption-at-rest",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yayımlanmış Gizlilik Politikası, src/pages/help.astro, src/pages/vault.astro, güncel Vault API kaynak kodu ve protokol belgeleriyle 2026-10-15 tarihinde incelendi. Bu bir mimari açıklamadır. Üretim şifreleme anahtarlarına veya müşteri verilerine erişilmedi.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-sftp-connect",
    "hc-security-notifications"
  ],
  "keywords": [
    "bulut depolama şifreleme",
    "depolamada AES-256 şifreleme",
    "şifreli dosya depolama",
    "TLS dosya yükleme",
    "dosya.dev güvenlik",
    "istemci tarafı şifreleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "d83a296dd00ed4b7db02b5c63d8f0aa9a104003ca70cfc456c5a2f1672b2750c"
}
---
Normal dosya.dev dosyalarında depolama hizmeti **Depolamada AES-256 şifreleme** uygular. Ağ bağlantıları aktarım sırasında veriyi korur. HTTPS hizmetleri **TLS 1.2 veya üstü** gerektirir. Güncel desteklenen istemciler **TLS 1.3** anlaşması yapar. SFTP oturumları TLS yerine **SSH** kullanır.

Depolama şifrelemesi ve istemci tarafı şifreleme farklı sorunları çözer. Normal dosyalar şifreli bağlantıyla dosya.dev hizmetine ulaşır. Sonra sunucu tarafı depolama şifrelemesiyle korunur. **Vault** istemci tarafı şifreleme ekler. Cihaz yüklemeden önce Vault içeriğini şifreler. Hizmet şifrelenmiş veri saklar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" alt="HTTPS veya SSH aktarımını, normal şifreli depolamayı ve istemci tarafı Vault korumasını karşılaştıran şifreleme sınırları şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aktarım ve sunucu koruması yeterli mi, yoksa dosya önce cihazınızda mı şifrelenmeli belirleyerek depolama yolunu seçin. <a class="workflow-map-full" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: doğru korumayı seçin

1. Dosyayı hassasiyetine, ortak çalışma ve kurtarma gereksinimlerine, kuruluşunuzun uyması gereken kurallara göre sınıflandırın.
2. Normal Dosyalar arayüzü, önizleme, entegrasyon, paylaşım ve hesap kurtarma gerekiyorsa normal depolama kullanın.
3. Web ve API uç noktalarının `https://` kullandığını doğrulayın. SFTP istemcisinde SSH üzerinden `sftp.dosya.dev` kullanın.
4. İçeriğin dosya.dev hizmetine ulaşmadan önce cihazda şifrelenmesi gerekiyorsa ve ayrı Vault parolası ile kurtarma anahtarını yönetebiliyorsanız **Vault** kullanın.
5. Yerine koyamayacağınız içeriği şifreli alana koymadan önce Vault kurtarma anahtarını oturum açık tarayıcıdan bağımsız yerde saklayın.
6. Yolu hassas olmayan dosyayla test edin. Beklenen istemciden indirin. Akışı benimsemeden önce oluşan dosyayı doğrulayın.

## Her katman neyi korur?

**Aktarım şifrelemesi** istemci ile dosya.dev arasındaki bağlantıyı korur. HTTPS, TLS kullanır. SFTP, SSH kullanır. Bu katman ağdaki açığa çıkma riskini azaltır. İsteği alan hizmette sona erer.

**Depolama şifrelemesi**, kayıtlı normal dosya nesnelerini AES-256 ile korur. Sunucu tarafı depolama korumasıdır. Normal dosyanın uçtan uca şifreli olduğunu göstermez. Hesabınız, çalışma alanı rolü, entegrasyon, API anahtarı veya paylaşım bağlantısıyla verilen erişimi engellemez.

**Vault istemci tarafı şifrelemesi** dosyayı aktarımdan önce korur. Vault parolası veya kurtarma anahtarı yerel şifreleme kimliğinin kilidini açar. İkisini kaybetmek içeriği kalıcı olarak okunamaz yapabilir. dosya.dev, hesap parolasındaki gibi Vault parolasını sıfırlayamaz.

## Uygulamada güvenlik sınırları

- Parolalı paylaşım bağlantısı normal kayıtlı dosyaya alıcı erişimini kontrol eder. Dosyayı Vault şifrelenmiş verisine dönüştürmez.
- API anahtarı, WebDAV bağlantısı, S3 ağ geçidi veya SFTP oturumu yalnızca hesabın, rolün, çalışma alanının ve anahtar kısıtlarının izin verdiği normal içeriğe erişir. Vault dosyaları bu bağlantı yollarından dışlanır.
- Şifreleme, cihazı denetleyen kişiye karşı kilidi açık oturumu koruyamaz. Vault kilidini kapatın, ortak cihazda çıkış yapın, iki adımlı doğrulamayı açın ve tanımadığınız oturumları sonlandırın.
- Vault dosyasını indirmek seçtiğiniz hedefte şifresi çözülmüş yerel kopya oluşturur. Düz metin kopyayı cihaz ilkenize göre koruyun veya silin.

## Beklenen sonuç

Her aşamanın korumasını adlandırabilir, seçili depolama yolunun kilidini kimin açabildiğini açıklayabilir ve sunucu tarafı ile istemci tarafı şifrelemeyi karıştırmadan normal depolama veya Vault seçebilirsiniz.

## Sık sorulan sorular

### Yüklenen tüm dosyalar şifreli mi?

Normal dosyalar aktarımda ve depolamada şifrelenir. Vault dosyaları yükleme öncesi istemci tarafı şifreleme ekler.

### Depolamada AES-256, uçtan uca şifrelemeyle aynı mı?

Hayır. AES-256 normal kayıtlı dosyalarda kullanılan depolama şifreleme algoritmasını tanımlar. Uçtan uca koruma şifrelemenin nerede yapıldığına ve anahtarların kimde olduğuna bağlıdır. Vault, dosya.dev üzerinde bu daha güçlü sınır için tasarlanmıştır.

### SFTP trafiğini hangi protokol korur?

SFTP, SSH üzerinde çalışır. Bu oturumda HTTPS veya TLS kullanmaz.

## İlgili kılavuzlar

- [dosya.dev Vault işleyişini anlayın](/files/vault-overview)
- [Vault kimliğinizi oluşturun ve kilidini açın](/files/vault-setup)
- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)


