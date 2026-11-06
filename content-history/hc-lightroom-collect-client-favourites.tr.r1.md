---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerisinde müşteri favorilerini toplayın",
  "summary": "Galeride müşteri bilgisi, favori, not ve gönderim adımlarını test edin. Lightroom’un kayıtlı seçimleri ve durumunu alabildiğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua ve apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom müşteri favorilerini topla",
    "Lightroom müşteri seçimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
**Let clients pick favourites** açıksa dosya.dev galerisi, bilgisi girilen her müşteri için favorileri kaydeder. Sonradan tanıyabileceğiniz test bilgileri kullanın. Lightroom, katalogdaki asıl fotoğrafları değiştirmek yerine müşteri adlarını, güncel seçimleri, gönderim durumunu ve notları içe aktarır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Lightroom favorileri için dört adım: Yayımlanan galeriyi gizli pencerede açıp alıcı erişimini izleyin. Bilinen fotoğrafları favorileyin; sunuluyorsa kısa not ekleyin. Eşleşen yayımlama koleksiyonunda dosya.dev seçimlerini senkronize edin. Müşteriye özel koleksiyonu test favorileriyle karşılaştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Yayımlanan galeriyi gizli pencerede açıp alıcı erişim akışını izleyin” ile başlar. “Müşteriye özel koleksiyonu açıp test favorileriyle karşılaştırın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Let clients pick favourites** açıkken galeri yayımlayın. Alıcı akışını test etmek için müşteri bağlantısını oturum açılmamış veya gizli tarayıcıda açın.
2. Ayırt edici müşteri adı ve müşteriyi tanımlayan istenen bilgileri girin. Bağlantının parolası veya alıcı kontrolü varsa fotoğraf seçmeden önce bu erişim kontrolünü tamamlayın.
3. Küçük, bilinen bir fotoğraf grubunu favorileyin. Galeri sunuyorsa kısa not ekleyin. Lightroom, alınan notları en fazla 500 UTF-16 birimiyle gösterir. Kesilirse üç nokta eklenir.
4. Seçimler kesinleşince galerinin gönderme denetimini kullanın. Gönderilen seçimler `submitted`, gönderilmeyenler `in progress` olur. Gönderilmeyenler de alınabilir.
5. Lightroom Classic’e dönüp eşleşen dosya.dev yayımlama koleksiyonunu seçin. **Library > Plug-in Extras > Sync client selections from dosya** komutunu kullanın.
6. **Client selections synced** kaydını okuyun. **dosya client selections** altında müşteri koleksiyonunu açıp içindeki fotoğrafları test favorileriyle tam olarak karşılaştırın.

**Ziyaretçi sınırları.** Bir galeriye seçim yapmak için adıyla kaydolabilen müşteri sayısı en fazla 200’dür. Sonraki kayıt girişimi `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` alır. dosya.dev’de tek galeri müşterisini silme işlemi yoktur. Galeri 200’e ulaştıktan sonra ek kişiler kaydolacaksa yeni galeri yayımlayın.

**Müşterinin gördükleri.** Ziyaretçi galeri deneyimini ve erişim kurallarını korur. Senkronizasyon müşteriye bildirim göndermez veya seçimlerini kilitlemez. Müşteri daha sonra değiştirirse sonraki senkronizasyon o koleksiyondaki fotoğrafları değiştirir.

**Hata sınırı.** Bir galeri okunamazsa sonuç kaydı başarısız galeri sayısını ve ilk sunucu hatasını bildirir. Grubu durduran kimlik doğrulama veya bağlantı hatası, katalog yazmasını engeller. Lightroom’u güncel saymadan önce hatayı giderin.

## Beklenen sonuç

Testteki kişi senkronizasyon kaydında görünür. Lightroom koleksiyonunda seçtiği fotoğraflar bulunur. Üstveri, gönderilmiş seçimle hâlâ süren çalışmayı ayırır.

## İlgili rehberler

- [Müşteri favorilerini açma](/integrations/lightroom-enable-client-favourites)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
