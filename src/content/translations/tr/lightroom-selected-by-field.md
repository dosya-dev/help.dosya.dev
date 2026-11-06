---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom’da fotoğrafı kimin seçtiğini bulun",
  "summary": "Galeri seçimlerini senkronize edip Selected by (dosya) ile filtreleyin. Müşteri adlarını ve gönderim durumunu okuyun. Seçim kaldırılınca yeniden senkronize ederek temizlendiğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua ve apps/lightroom/tests/selections_test.lua üzerinden yerel kaynak incelemesi yapıldı. Lightroom Library filtrelemesi üretim kataloğunda denenmedi. 2026-10-23 tarihli dar kaynak kontrolünde apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua dosyasının adları ve gönderim durumunu fotoğrafı seçmeye devam eden müşterilerden topladığı doğrulandı. Fotoğraf üstverisi yalnızca kimse kalmayınca temizlenir. Yalnızca seçim kaldırmayı doğrulama adımı düzeltildi. Üretim kataloğu veya galerisi değiştirilmedi.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom seçen müşteri alanı",
    "Lightroom müşteri seçimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)**, **Sync client selections from dosya** komutunun yazdığı salt okunur eklenti üstverisidir. Lightroom Library içinde aranabilir ve göz atılabilir. Virgülle ayrılmış, sıralı birden fazla müşteri adı içerebilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Bilinen seçimi senkronize eden, Selected by (dosya) ile filtreleyen, toplu durumu müşteriye özel koleksiyonla okuyan ve kaldırılan müşteri seçimini doğrulayan dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bilinen seçimi senkronize eden, Selected by (dosya) ile filtreleyen, toplu durumu müşteriye özel koleksiyonla okuyan ve kaldırılan müşteri seçimini doğrulayan dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Favoriler açıkken koleksiyonu yayımlayıp müşterinin fotoğraf seçmesini sağlayın. **Library → Plug-in Extras → Sync client selections from dosya** komutunu seçin.
2. **Client selections synced** mesajını bekleyin. Özette doğru galeri ve müşteri sayılarının olduğunu doğrulayın.
3. Lightroom Classic **Library** modülünde eklenti üstverisini gösterin. Metadata filtresinde veya aranabilir alan listesinde **Selected by (dosya)** alanını seçin.
4. Müşteri değeri seçin. Anna ve Ben’in seçtiği fotoğraf `Anna, Ben` olarak kaydedilir. Sonucu daraltırken gösterilen müşteri adını aynen kullanın.
5. **Selection status (dosya)**, fotoğraf düzeyinde topludur. `submitted`, seçen müşterilerden en az birinin gönderdiğini; `in progress`, hiçbirinin göndermediğini belirtir. `submitted` durumunu her ada yüklemeyin. Fotoğrafı kimin seçtiğini her **dosya client selections → _gallery_ - _client_** koleksiyonundaki fotoğraflarla belirleyin. Sonra **dosya gallery** değerini doğrulayın.
6. Müşteri fotoğraf seçimini kaldırınca yeniden senkronize edin. Fotoğrafın o müşterinin koleksiyonundan çıktığını doğrulayın. Fotoğrafın toplu adları ve durumu, seçmeye devam eden diğer müşterileri yansıtır. Yalnızca kimse kalmayınca temizlenir.

Eklenti, uzak dosya kimliklerini yayımlanan fotoğraflarla eşler. Yedek olarak `source_ref` altında kayıtlı Lightroom fotoğraf UUID’sini kullanır. Müşteri adları, ziyaretçinin yazdığını belirtir. Kimliği doğrulanmış dosya.dev hesabı değildir. **Selection status (dosya)** tüm seçen müşterileri tek toplu değere indirgese de müşteriye özel koleksiyonlar her kişinin seçtiği fotoğrafları korur.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom’da fotoğrafı seçen kişiyi bulma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lightroom’da fotoğrafı seçen kişiyi bulma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Library filtresi, adı verilen müşterinin güncel seçtiği fotoğrafları döndürür. Müşteriye özel koleksiyonlar seçenleri ayırır. Fotoğraf durumu en az bir gönderim kuralını izler. Sonraki senkronizasyon artık mevcut olmayan seçimlerin üstverisini kaldırır.

Başarılı senkronizasyondan sonra alan boşsa fotoğrafın senkronize edilen yayımlama koleksiyonuna ait olduğunu doğrulayın. Galeri okuma hatası özette görünür. **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** hiçbir şeyin değişmediğini belirtir.

## İlgili rehberler

- [Müşteri favorilerini açma](/integrations/lightroom-enable-client-favourites)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
