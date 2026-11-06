---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "tr",
  "revision": 1,
  "title": "Çevrimiçi görünmeyen Lightroom galerisini düzeltin",
  "summary": "Açılmayan Lightroom galeri URL’sini inceleyin. Eksik galeri verisini kullanılamaz paylaşımdan ayırıp bağlantıyı onarmak için bir kez yayımlayın.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom galerisi çevrimiçi yok",
    "Lightroom bağlantı ve yayımlama sorun giderme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
Lightroom hem uzak galeri kimliğini hem herkese açık URL’yi hatırlar. Yayımlama, eksik galeri kaydını kurtarabilir veya olmayan, geçersiz kılınmış ya da süresi dolmuş paylaşımı değiştirebilir. Ancak bu yollar güncel adresi farklı biçimde gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="Eksik Lightroom galerisinde dört adım: Açılamadığını kaydedin. Eksik galeri verisini kullanılamaz paylaşımdan ayırın. Bir kez yayımlayın. Güncel bağlantıyı kopyalayın veya açıp gizli pencerede test edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, eksik galeriyi yeniden oluşturmayı kullanılamaz paylaşımı yeniden bağlamaktan ayırır. Ardından güncel adresi <strong>Copy gallery link</strong> veya <strong>Open dosya gallery</strong> ile alır. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev yayımlama koleksiyonunu seçip **Library > Plug-in Extras > Open dosya gallery** komutunu kullanın. Lightroom önce yayımlamanızı istiyorsa koleksiyonda kayıtlı uzak URL yoktur.
2. **File > Plug-in Manager > dosya.dev** içinde **Check connection** işlemini çalıştırın. `dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.` bildirirse yeniden bağlanın.
3. dosya.dev’de galeriyi veya klasörünü inceleyin. Galeri kaydı mı eksik, yalnızca paylaşımı mı geçersiz, süresi dolmuş veya yok, belirleyin.
4. Lightroom’a dönüp **Publish** seçeneğine bir kez tıklayın. Uzak galeri kimliği için bulunamadı yanıtı gelirse eklenti, sabit kaynak referansı ve çakışmaya karşı güvenli aday klasörlerle galeri oluşturur veya kurtarır. Dönen galeri kimliğini ve URL’yi Lightroom’a kaydeder.
5. Gerçekleşen yolu izleyin. Paylaşımı olmayan, geçersiz kılınmış veya süresi dolmuş mevcut galeride `The gallery's old link was revoked or had expired, so it has a new link: <url>` mesajını okuyun. Galeri kaydı eksikse bu yeniden bağlama cümlesini beklemeyin. Yayımlama sonrası **Library > Plug-in Extras > Copy gallery link** veya **Open dosya gallery** ile kayıtlı adresi alın.
6. Güncel bağlantıyı gizli pencerede açıp öğeleri ve erişim ayarlarını doğrulayın. Eski URL’yi içeren tüm müşteri mesajlarını veya kayıtlı konumları güncelleyin.

**Yayımlama neyi onarabilir?** Eksik veya taşınmış bulut dosyası galeri klasörüne yeniden yüklenir. Kaydedilemeyen fotoğraflar yeniden yayımlanacak olarak işaretlenir. Galeri ayarının reddi ayrı bildirilir. Fotoğraf yüklemesinin başarısız olduğunu kanıtlamaz.

**Adlardan sonuç çıkarmayın.** Kaynak referansı koleksiyonu galerisine bağlar. Başka katalogdaki aynı adlı klasör otomatik devralınmaz. Çakışmada adına ek getirilmiş bir klasör oluşabilir.

## Beklenen sonuç

Koleksiyon yeniden güncel galeriye bağlanır. Kullanılamaz paylaşım yeniden bağlama bildirimi verir. Yeniden oluşturulan veya kurtarılan galerinin kayıtlı adresi **Copy gallery link** veya **Open dosya gallery** ile alınır. Müşteriye gönderilmeden önce gizli tarayıcı testi geçer.

## İlgili rehberler

- [Lightroom’u bağlama](/integrations/lightroom-connect-catalog)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
