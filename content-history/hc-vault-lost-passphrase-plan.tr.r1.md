---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "tr",
  "revision": 1,
  "title": "Kayıp Vault parolası için plan yapın",
  "summary": "Vault’u kurulumda bir kez gösterilen kurtarma anahtarıyla açın. Tam hata mesajlarını tanıyın; yalnızca kalıcı okunamazlık kabul edildiğinde kimliği yok edin.",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts ve packages/e2ee-client/src/file.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "kayıp Vault parolası planı",
    "Vault kurtarma ve tanılama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosya.dev, Vault parolasını açıklayamaz veya sıfırlayamaz. Desteklenen alternatif, kurulumda bir kez gösterilen kurtarma anahtarıdır. Yapıştırılan anahtardaki boşluk/tireler yok sayılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="Kurtarma moduna geçme, kilidi açma, alan doğrulama ve yok edip yeniden oluşturmayı son çareye bırakmanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Plan, kurtarılabilir erişimi geri alınamaz kimlik yok etmeden ayırır. <a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Vault kilidini aç** kartında **Kurtarma anahtarı kullan** seçeneğini seçin. Eski şifrelenmiş dosyalar gerekliyken yeni kimlik oluşturmayın.
2. Anahtarı **Kurtarma anahtarı** alanına yapıştırın. Boşluk/tire içerebilir. Normalleştirme harf büyüklüğünü değiştirmeden bunları kaldırır.
3. **Kilidi aç** düğmesine basıp Vault ekranını bekleyin. Yanlış anahtar `That recovery key did not unlock your Vault.` bildirir. Kurtarmayı desteklemeyen sürüm bu sürümde kurtarmayla açmanın kullanılamadığını söyler.
4. Her önemli alandan bilinen dosya indirin. Yalnızca kilidin açılması, gerçek içeriğin şifresini çözmekten daha zayıf kanıttır.
5. Kurtarılan erişim bilgilerini çevrimdışı saklayın. Kurulum anahtarı bir kez gösterilir; web durum deposunda asla kalıcı tutulmaz.
6. Kurtarma imkânsızsa yalnızca kimliğinizi, erişim izinlerinizi ve alan üyeliklerinizi kalıcı olarak kaldırmak için **Vault'u yok et ve baştan başla** kullanın.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Kurtarma anahtarı alanı, Kilidi aç, Vault parolasını kullan ve yok edip baştan başlama denetimleriyle Vault kurtarma ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault parolası yoksa desteklenen yol kurtarma anahtarı modudur. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kimin erişimi kaybolur?** Yalnızca çağıranın kimliği ve erişimi kaldırılır. Diğer üyeler kimliklerini ve ortak veriye erişimlerini korur. Üyesi kalmayan alanı açabilecek kimse kalmaz.

**Son çare onayı.** Yok etmek hesap parolası ve `I understand my encrypted files cannot be recovered after this.` kutusunu gerektirir. Kimlik doğrulama uygulamalı 2FA’da güncel kod da gerekir. E-posta kodlu 2FA bu işlemi tamamlayamaz. Güvenlik ayarlarından uygulamaya geçip yeniden deneyin. Geri alınamaz; destek yok edilen kimlik anahtarlarını yeniden oluşturamaz.

## Beklenen sonuç

Geçerli kurtarma anahtarı Vault’ta şifre çözme erişimini geri verir; bilinen dosyalar indirilir. Erişim bilgisi kalmadıysa yeni kurulumu kurtarma sanmak yerine geri alınamaz bir karar verirsiniz.

## İlgili kılavuzlar

- [Tam Vault kurtarma kılavuzunu izleyin](/files/vault-recovery)
- [Vault kilit açma hatalarını yorumlayın](/troubleshooting/vault-unlock)
