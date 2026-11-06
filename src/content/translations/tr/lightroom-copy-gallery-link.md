---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galeri bağlantısını kopyalayıp paylaşın",
  "summary": "Yayımlanan koleksiyonun uzak URL’sini kopyalayın. Lightroom’un pano alternatifini kullanıp paylaşmadan önce doğru müşteri galerisini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua ve apps/lightroom/dosya.lrdevplugin/Info.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom galeri bağlantısını kopyala",
    "Lightroom müşteri seçimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link**, etkin dosya.dev yayımlama koleksiyonuna kayıtlı uzak URL’yi okur. Bağlantı oluşturmaz. Koleksiyon ilk kez yayımlanmış olmalıdır. Publish Services panelinde doğru koleksiyon seçilmelidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Lightroom bağlantısı için dört adım: Normal koleksiyon değil, dosya.dev yayımlama koleksiyonunu seçin. Gallery link copied ve kayıttaki HTTPS URL’sini kontrol edin. Gizli tarayıcıda doğru galeriyi test edin. Doğrulanan adresi gönderin; bağlantı yenilenirse değiştirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Normal koleksiyon değil, dosya.dev yayımlama koleksiyonunu seçin” ile başlar. “Doğrulanan adresi gönderin; bağlantı yenilenirse değiştirin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Publish Services içinde paylaşacağınız dosya.dev yayımlama koleksiyonuna tıklayın. Normal koleksiyon veya başka eklentinin yayımlama koleksiyonu kabul edilmez.
2. **Library > Plug-in Extras > Copy gallery link** komutunu seçin. Koleksiyonun uzak URL’si yoksa Lightroom `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.` der.
3. macOS veya Windows’ta **Gallery link copied** mesajını ve URL’yi bekleyin. Komut, platformun pano komutuyla yalnızca açıkça güvenli HTTPS URL’lerini kopyalar.
4. Pano kopyalaması kullanılamıyor veya başarısızsa Lightroom, seçilebilir URL alanıyla **Gallery link** penceresini açar. Alanı seçip elle kopyalayın.
5. Göndermeden önce URL’yi gizli tarayıcıya yapıştırın. Başlık, kapak, fotoğraflar, parola istemi, geçerlilik süresi, favoriler ve indirme davranışının doğru müşteriye ait olduğunu doğrulayın.
6. Doğrulanan URL’yi seçtiğiniz kanaldan gönderin. Sonraki yayımlama eski bağlantının geçersiz kılındığını veya süresinin dolduğunu söyleyip yeni URL gösterirse kayıtlı mesajı veya şablonu güncelleyin.

**Erişim kuralları sürer.** Kopyalamak; parola, alıcı kuralı, salt görüntüleme veya geçerlilik süresini aşmaz. Alıcı, **Open dosya gallery** ile açılan aynı herkese açık galeri yolunu alır.

**Pano ayrıntısı.** Eklenti URL’yi doğruladıktan sonra macOS’ta `pbcopy`, Windows’ta `clip` kullanır. Diğer ortamlarda sahte başarı bildirimi yerine seçilebilir alan sunulur.

## Beklenen sonuç

Kopyalanan veya elle seçilen HTTPS URL’si, seçili güncel galeriyi geçerli erişim ayarlarıyla açar. Paylaşılan mesajda aynı doğrulanmış adres bulunur.

## İlgili rehberler

- [Müşteri favorilerini açma](/integrations/lightroom-enable-client-favourites)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
