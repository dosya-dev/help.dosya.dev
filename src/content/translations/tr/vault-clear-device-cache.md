---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "tr",
  "revision": 1,
  "title": "Eski Vault cihaz önbelleğini güvenle temizleyin",
  "summary": "Yalnızca yerel Vault durumunu temizleyin: aktarımları bitirin, Kilitle kullanın. Kayıtlı alan ipuçlarını anlayın; geri alınamaz yok etmeden kaçının.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts ve packages/e2ee-client/src/file.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault cihaz önbelleğini temizleme",
    "Vault kurtarma ve tanılama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Vault gizli bilgileri yalnızca bellektedir. Kalıcı tarayıcı durumu gizli olmayan alan ipuçları tutar: kimlik, ad, sahiplik bağlantısı, çalışma alanı grubu ve paylaşılma durumu. Vault parolası, kurtarma anahtarı, özel anahtar, oturum veya dosya baytı tutmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Vault aktarımlarını bitirme, Kilitle’yi seçme, site verisini temizleme ve beklenen alandan bilinen dosyayı indirmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önbellek akışı, uygulamada sıfırlama düğmesi uydurmadan mevcut tarayıcı/Vault denetimlerini kullanır. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Vault’un yüklenme görünümü kaybolana, dosya yükleme işlemi **Yüklendi** veya **Dosya yüklenemedi.** bildirene kadar bekleyin. Tarayıcı durumunu temizledikten sonra sürdürülecek kalıcı aktarım kuyruğu yoktur.
2. Başlıkta **Kilitle** seçeneğini seçin. Bellekteki oturum, açık alan, şifresi çözülmüş kayıtlar, üyeler ve mevcut hata hemen kaldırılır.
3. Yenileyip kilidi açın. Önce bu desteklenen sıfırlamayı kullanın. Hatırlanan gizli olmayan alan listesi korunur; şifrelenmiş durum yeni oturumla alınır.
4. Eski etiketler kalırsa çıkış yapın. Tarayıcı ayarlarından dosya.dev site verisini temizleyin. `dosya_e2ee` localStorage kaydı ve diğer site durumu kaldırılır; yeniden oturum açmanız gerekir.
5. **Vault** bölümüne dönüp Vault parolası veya **Kurtarma anahtarı kullan** ile kilidi açın. Sunucu kimliğinin erişebildiği alanlar listelensin.
6. Beklenen alan ve klasörde küçük, bilinen dosyayı indirin. Başarılı şifre çözme, bulut verisiyle mevcut kimliğin uyumunu kanıtlar.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Kurtarma anahtarı, Kilidi aç, Vault parolasını kullan ve yok edip baştan başlama denetimleriyle Vault kurtarma ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Yerel durum temizlenince Vault parolası veya kayıtlı kurtarma anahtarıyla bellek içi oturumu yeniden oluşturun. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yanlış denetimden kaçının.** **Vault'u yok et ve baştan başla**, önbellek temizliği değildir. Hesap parolası onayından sonra çağıranın Vault kimliğini, erişim izinlerini ve alan üyeliğini kalıcı olarak siler. Diğer üyeler kimliklerini ve ortak alan verisine erişimlerini korur. Kimlik doğrulama uygulamalı 2FA güncel kod ister. E-posta kodlu 2FA kullanan hesap, yok etmeden önce kimlik doğrulama uygulamasına geçmelidir.

## Beklenen sonuç

Yeni bellek içi oturum, sunucu içeriğini silmeden şifrelenmiş alan üstverilerini ve dosyalarını yükler. Site verisi temizlenirse yalnızca gizli olmayan tarayıcı ipuçları kaybolur. Vault kimliği korunur.

## İlgili kılavuzlar

- [Kayıtlı erişim bilgileriyle Vault erişimini kurtarın](/files/vault-recovery)
- [Vault kilit açma hatalarını giderin](/troubleshooting/vault-unlock)
