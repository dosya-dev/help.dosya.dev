---
{
  "articleId": "hc-request-close-collection",
  "locale": "tr",
  "revision": 3,
  "title": "Yüklemeler toplandıktan sonra dosya isteğini kapatın",
  "summary": "Gelen ve bekleyen gönderimleri inceleyin. İstek bağlantısını geçersiz kılıp yeni yüklemenin durduğunu, önceki dosyaların kaldığını doğrulayın.",
  "category": "sharing",
  "articleSlug": "request-close-collection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel web Dosya istekleri listesi, ayrıntı, Geçersiz kıl eylemi, alıcı bildirim yolu ve genel yükleme isteği API arayüzü 2026-10-14 tarihinde yerel kaynak ve ilgili testlerle incelendi. Geçersiz kılma genel isteği kaldırılmış döndürür, alınan dosyaları korur. Görsel yalıtılmış istek verisi kullanır.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-review-uploads"
  ],
  "keywords": [
    "dosya isteği kapatma",
    "müşteri dosya yüklemesini durdurma",
    "yükleme isteği bağlantısı geçersiz kılma",
    "dosya toplama son tarihi",
    "alınan dosyaları koruma"
  ],
  "sourceRevision": 2,
  "sourceHash": "93635d9a5a1a44ce60c3261be47b73368ddaf8bd5e23cc12847a1cc4bb79c46b"
}
---
Beklediğiniz her şeyi aldığınızda veya yükleme URL adresi artık dosya kabul etmeyecekse isteği kapatın. Güncel dosya.dev web uygulamasında **Geçersiz kıl** kullanılır. Yeni yüklemeler hemen durur, alınmış dosyalar kalır.

## Başlamadan önce

1. **Paylaşıldı**, ardından **Dosya istekleri** açın.
2. Etkin alanı doğrulayıp tam isteği seçin. Benzer başlıklar farklı klasör veya alıcı listesine yönlenebilir.
3. Ayrıntıda durum rozeti, dosya sayısı ve geçerlilik süresini inceleyin.
4. E-postayla gönderildiyse **Alıcılar** açın. **yükledi** ve **Bekliyor** sayılarını karşılaştırın, hâlâ dosya gönderecek kişilerle görüşün.
5. Alınan listede adları, boyutları, yükleyen bilgilerini ve alınma zamanlarını kontrol edin. İçerik doğrulama gerekiyorsa zararsız örnek indirin veya önizleyin.
6. Alınan dosyaların hedef klasörde hâlâ bulunduğunu doğrulayın. İsteği geçersiz kılmak dosyaları başka klasöre taşımaz.

İstek açık kalacak ama süre, parola, mesaj veya yükleme sınırı değişecekse **Düzenle** kullanın. **Geçersiz kıl** yalnızca genel yükleme kanalı kapanacaksa kullanılır.

## Adımlar: isteği kapatın

1. Etkin istek ayrıntısında **Geçersiz kıl** seçin.
2. Yeniden yüklenip **Geçersiz kılındı** olmasını bekleyin.
3. **Düzenle** ve **Geçersiz kıl** seçeneklerinin artık kullanılamadığını doğrulayın. Dosya listesi izinli üyelere açık kalır.
4. Adlandırılmış alıcı varsa dosya.dev isteğin kapandığını bildirir. Teslim onayı önemliyse kritik alıcıyla doğrudan iletişime geçin.
5. Eski URL adresini özel tarayıcı penceresinde açın. İsteğin geçersiz kılındığını bildirmeli, yükleme denetimi göstermemelidir.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp"><img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Önceki dosyalar listede kalırken Geçersiz kılındı işaretli dosya.dev istek ayrıntısı." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Sahip görünümü <strong>Geçersiz kılındı</strong> olur. Alınmış dosyalar kalır, eski genel URL yeni yükleme kabul etmez. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

İstek dosya.dev üzerinde **Geçersiz kılındı** gösterir. Genel URL geçersiz mesajı döndürür, yüklemeler reddedilir. Önceden alınan dosyalar ayrıntıda ve hedef klasörde kalır.

## Sınırlar ve önemli ayrıntılar

- İstek URL adresi üzerinden tek parçalı ve devam edilebilir yüklemeler durdurulur.
- Parolayla kilidi açmak veya alıcıya özel davet URL adresini kullanmak isteği yeniden açmaz.
- Alınan dosyalar, çalışma alanındaki normal dosyalardır ve çalışma alanının izin, kilit, saklama ve çöp kutusu kurallarına uyar.
- Güncel web uygulamasında geçersiz kılma işlemi geri alınamaz. Dosya toplamaya devam edecekseniz yeni bir istek oluşturup URL adresini gönderin.
- Geçerlilik süresi dolan istek zaten kapalıdır. Güncel ayrıntı sayfasında bu aşamadan sonra **Geçersiz kıl** seçeneği sunulmaz.

## Sorun giderme

**Geçersiz kıl yok.** Rozeti kontrol edin. Geçersiz veya süresi dolan istek kapalıdır. Etkin isteği sizin oluşturduğunuzu veya alanda dosya isteği yönetim izniniz olduğunu doğrulayın.

**Alıcı eski sayfanın açık olduğunu söylüyor.** Yenileyip zararsız yükleme denemesini isteyin. Geçersiz kılmadan önce açık sayfa, sunucu reddinden sonra yeni yüklemeyi tamamlayamaz.

**Geçersiz kılma anına yakın dosya geldi.** Ayrıntıda alınma zamanı, ad ve boyutu kontrol edin. Önce tamamlanan yükleme kalabilir. Eksik aktarım sonradan sürdürülemez.

**Yanlış isteği kapattınız.** Geçersiz kılma geri alınamaz. Alınan dosyaları koruyun, doğru hedef ve ayarla yeni istek oluşturun. Yeni URL yalnızca amaçlanan alıcıya gitsin.

**Alınan dosyalar eksik görünüyor.** Etkin alanla isteği doğrulayın. Arama filtresini temizleyip hedef klasörü inceleyin. Sayıyla klasör listesi uyuşmuyorsa istek kimliği ve gizli olmayan zamanlarla özel desteğe başvurun.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini değiştirin veya kapatın](/sharing/manage-file-request)
- [İsteğe gelen dosyaları inceleyin](/sharing/request-review-uploads)
