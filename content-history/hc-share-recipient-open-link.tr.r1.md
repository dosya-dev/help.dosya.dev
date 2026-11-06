---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev paylaşım bağlantısını ilk kez açın",
  "summary": "Tam dosya.dev paylaşım URL’sini açın. Alıcı ve parola kontrollerini bağlantının kullanılamayacağı hatalardan ayırın ve işlem yapmadan önce açılan öğeyi doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı bağlantı açma",
    "Paylaşım bağlantısına alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
Herkese açık dosya.dev paylaşımı `/s/<token>` kullanır ve hesap gerektirmez. Tam URL’yi gizli tutun. Sayfanın gösterdiği erişim kontrolüne veya bağlantının son durumuna göre ilerleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Tam dosya.dev paylaşım URL’sini doğrulama, e-posta ve parola kontrollerini sırayla tamamlama, kullanmadan önce açılan öğeyi kontrol etme için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Hesap açmadan tam taşıyıcı URL’yi açın. Yalnızca gösterilen erişim kontrollerini tamamlayıp önizleme veya indirmeden önce paylaşımı doğrulayın. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Adresin beklenen `dosya.dev/s/` yolunu ve uzun belirtecin tamamını içerdiğini kontrol edin. E-postada satırlara bölünen bağlantılarda sıklıkla **Invalid share link** veya **Link unavailable** hatası görünür.
2. URL’yi güncel bir tarayıcıda açın. dosya.dev hesabı gerekmez. Sayfa, arama motorlarında dizine eklenmeyecek şekilde ayarlanmıştır.
3. **This file was shared privately** görünüyorsa davet edilen e-posta adresini girip kodunu doğrulayın. Hem alıcıyla sınırlı hem parolalı bağlantıda önce e-posta doğrulanır.
4. Sayfa **Password** istiyorsa parolayı göndericiyle kararlaştırdığınız ayrı kanaldan alın ve **Unlock** seçeneğini seçin. Tam kilit modunda bu işlem tamamlanana kadar ad, boyut, öğe sayıları ve gönderici gizlenir.
5. **Link expired**, **Link revoked**, **File deleted** veya **Region restricted** görürseniz denemeyi bırakıp tam başlığı bağlantı sahibine iletin. Kullanılabilir başka bağlantı veya içerik yalnızca ondan gelebilir.
6. Erişimden sonra önizleme veya indirmeden önce üst çubuktaki ad, boyut, tür, süre sonu ve göndericiyi doğrulayın. **Copy link** seçeneğini yalnızca gönderici iletmenize izin veriyorsa kullanın.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Kilitli paylaşım ayrıntıları açılmadan önce gerekli parola veya doğrulamayı isteyen alıcı sayfası." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Geçerli bağlantının gösterdiği kontrolü kullanın. İki kontrol de etkinse alıcı erişimi paroladan önce doğrulanır. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tarayıcı amaçlanan paylaşımı güncel kontrolleriyle açar veya göndericinin neyi değiştirmesi gerektiğini belirten bir son durum gösterir.

**Something went wrong** başlığı altında **Could not load the shared file.** ve **Try refreshing the page.** görünmesi ağ veya hizmet hatasına işaret eder.
**Herkese açık taşıyıcı bağlantıları, URL’yi elinde bulunduran herkes açabilir.**

## İlgili kılavuzlar

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)
