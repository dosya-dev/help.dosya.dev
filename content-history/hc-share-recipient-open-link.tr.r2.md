---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "tr",
  "revision": 2,
  "title": "dosya.dev paylaşım bağlantısını ilk kez açın",
  "summary": "dosya.dev paylaşım URL’sini eksiksiz açın, alıcı ve parola kontrollerini bağlantının kullanılamadığını gösteren hatalardan ayırt edin ve açılan öğeyi işlem yapmadan önce doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı bağlantıyı açma",
    "paylaşım bağlantısı alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
Herkese açık dosya.dev paylaşımları `/s/<token>` adresini kullanır ve hesap gerektirmez. Tam URL’yi gizli tutun. Sayfada gördüğünüz erişim kontrolüne veya bağlantı durumuna göre ilerleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Tam dosya.dev paylaşım URL’sini doğrulama, e-posta ve parola kontrollerini sırayla tamamlama, kullanmadan önce açılan öğeyi kontrol etme için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Hesap açmanız gerekmez; URL’nin tamamını açın. Yalnızca gösterilen erişim kontrollerini tamamlayıp önizleme veya indirmeden önce açılan paylaşımı doğrulayın. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Adresin beklenen `dosya.dev/s/` yolunu ve uzun belirtecin tamamını içerdiğini kontrol edin. E-postada satırlara bölünen bağlantılarda sıklıkla **Invalid share link** veya **Link unavailable** görünür.
2. URL’yi güncel bir tarayıcıda açın. dosya.dev hesabı gerekmez. Sayfa, arama motorlarında dizine eklenmeyecek şekilde ayarlanmıştır.
3. Sayfada **This file was shared privately** yazıyorsa davet edilen e-posta adresini girip gelen kodla doğrulayın. Hem alıcıyla sınırlı hem parolalı bağlantıda önce e-posta doğrulanır.
4. Sayfa **Parola** istiyorsa parolayı göndericiyle kararlaştırdığınız ayrı kanaldan alın ve **Kilidi aç** düğmesine tıklayın. Tam kilit modunda bu işlem başarılı olana kadar dosya adı, boyut, sayılar ve gönderici gizlenir.
5. **Bağlantının süresi doldu**, **Bağlantı geçersiz kılındı**, **Dosya silindi** veya **Region restricted** görürseniz denemeyi bırakıp tam başlığı bağlantı sahibine iletin. Kullanılabilir başka bir bağlantıyı veya içeriği yalnızca o sağlayabilir.
6. Erişimden sonra önizleme veya indirmeden önce üst çubuktaki adı, boyutu, türü, geçerlilik süresini ve gönderici satırını doğrulayın. **Bağlantıyı kopyala** seçeneğini yalnızca gönderici iletmenize izin veriyorsa kullanın.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Korumalı paylaşım ayrıntıları görünmeden önce gereken parolayı veya doğrulamayı isteyen alıcı sayfası." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Geçerli bağlantının gösterdiği kontrolü kullanın. İki kontrol de etkinse alıcı erişimi paroladan önce doğrulanır. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tarayıcı amaçlanan paylaşımı güncel kontrolleriyle açar veya göndericinin neyi değiştirmesi gerektiğini belirten bir durum iletisi gösterir.

**Something went wrong** başlığıyla birlikte **Could not load the shared file.** ve **Try refreshing the page.** görünmesi ağ veya hizmet hatasına işaret eder.
**Herkese açık taşıyıcı bağlantılarını, URL’yi elinde bulunduran herkes açabilir.**

dosya.dev hesabınız varsa paylaşılan dosyanın kendi kopyasını saklayabilirsiniz. [Paylaşılan dosyayı kendi dosya.dev hesabınıza kaydedin](/sharing/share-recipient-save-to-dosya) rehberine bakın.

## İlgili rehberler

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)