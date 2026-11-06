---
{
  "articleId": "hc-preview-files",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyaları indirmeden önizleyin",
  "summary": "Desteklenen görsel, PDF, medya, belge, metin, kitap ve arşivleri tarayıcıda açın. Biçim önizlenemediğinde güvenli alternatifini kullanın.",
  "category": "files",
  "articleSlug": "preview-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel İngilizce Files görüntüleyicisi ve web/API kaynakları 2026-10-14 tarihinde doğrulandı. Görseller, kontrollü güncel API denemeleri ve kurmaca dosyalarla yalıtılmış yerel sahip alanını kullanır. İnceleme; görsel görüntüleyicisini, bilgi/sürüm panelini, sonraki/önceki gezinmesini, desteklenmeyen biçim mesajını, Metin olarak aç ve İndir alternatiflerini, tarayıcı kodeği video hatasını, metin boyutu sınırını, Office dönüştürme sınırını, PDF okuyucusunu ve arşiv dallarını doğruladı. Üretim dönüştürme hizmetleri, her tarayıcı kodeği ve her arşiv uç durumu denenmedi. Doğrulanmış denetimlerden göreve özel arayüz haritası eklendi.",
  "related": [
    "hc-search-files",
    "hc-download-files",
    "hc-version-history",
    "hc-contact-support"
  ],
  "keywords": [
    "dosya önizleme",
    "dosya görüntüleyici",
    "PDF önizleme",
    "görsel önizleme",
    "video önizleme",
    "ses önizleme",
    "arşiv önizleme",
    "desteklenmeyen dosya",
    "metin olarak aç"
  ],
  "sourceRevision": 2,
  "sourceHash": "a21f991a75807b9d3225f3667593f48a52164195530ee781f4c4cdc7768f3032"
}
---
Doğru çalışma alanında **Dosyalar** açıp dosya adını veya menüsünden **Görüntüle** seçin. Tarayıcı görüntüleyicisi varsa dosya.dev dosyayı bir katmanda açar. Dosya alanda kalır. Önizleme açmak indirme oluşturmaz, kayıtlı dosyayı değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/file-preview-controls-map-2026-10-14.webp"><img src="/screenshots/file-preview-controls-map-2026-10-14.webp" alt="Dosya görüntüleyici alanını, bilgi panelini, gezinmeyi ve indirme alternatifini gösteren dört aşamalı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: görüntüleyiciyi açın, biçim denetimlerini kullanın, bilgileri doğrulayın ve yalnızca gerekirse indirin. <a href="/screenshots/file-preview-controls-map-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Etkin çalışma alanını doğrulayıp zararsız örnek dosya bulun.
- Rolünüzün dosya ve klasöre erişebildiğinden emin olun. Tam kilit, görüntüleyici açılmadan parola gerektirebilir.
- İlk önizlemenin hazırlanmasını bekleyin. PDF ve Office görüntüleyicileri ek kod yükleyebilir veya belgeyi görüntülemeden dönüştürebilir.
- Tarayıcının işleyemediği biçim/kodek için **İndir** alternatifini kullanabilirsiniz.
- Önizlemeyi okuma görünümü sayın. Özgün uygulamadaki her özelliğin gösterildiğini kanıtlamaz.

## Adımlar: önizleme açıp gezinin

1. **Dosyalar** açıp dosyayı bulun.
2. Adını veya dosya menüsünden **Görüntüle** seçin.
3. Dosyayı ortada inceleyin. Boyut, tür, bölge, yükleyen, tarihler, kaynak, paylaşım bağlantısı ve yorum sayıları için sağdaki **Ayrıntılar** panelini kullanın.
4. Mevcut listedeki dosyalar arasında sol/sağ oklarla ilerleyin. Alttaki film şeridi aynı sırayı gösterir.
5. Görselde başlıktaki yakınlaştırmayı, video veya seste medya denetimlerini kullanın. PDF, arşiv, kitap, CSV, Markdown ve metin görüntüleyicileri biçime uygun denetimler sağlar.
6. Yerel uygulamada özgün veri gerekirse indirme simgesini seçin.
7. Kapatmak için **×** seçin veya Escape tuşuna basın.

<figure class="help-screenshot">
  <a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Yakınlaştırma, dosya gezinmesi ve Ayrıntılar paneliyle kurmaca Campaign overview görselini gösteren dosya.dev tarayıcı görüntüleyicisi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Desteklenen görsel görüntüleyicide açılır. Çevresinde gezinme, yakınlaştırma, indirme ve dosya bilgileri kalır. Adlar ve çizimler kurmaca yerel denemelerdir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Güncel görüntüleyici neleri açar?

| Dosya grubu | Tarayıcıdaki davranış |
| --- | --- |
| Görseller | PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO ve HEIC/HEIF önizlenir. HEIC/HEIF tarayıcıda çözümlemeye dönebilir. |
| PDF | dosya.dev PDF okuyucusunda sayfa gezinmesi, küçük resim ve aramayla açılır. |
| Video ve ses | Tarayıcı kodeği destekliyorsa sayfa içi oynatıcıda açılır. Bilinen uzantı her tarayıcının içeriği çözebileceğini garanti etmez. |
| Office belgeleri | DOCX, XLSX, PPTX ve listelenen Office/OpenDocument biçimleri sayfa içi PDF hazırlayıp **Düzenleyicide aç** sunabilir. |
| Metin ve kod | Desteklenen metinler, küçük dosyalarda sözdizimi vurgusuyla açılır. Markdown, CSV ve TSV yapılandırılmış görünüm alır. |
| Kitaplar ve kişiler | EPUB, MOBI, AZW3, FB2, CBZ ve vCard özel okuyuculara sahiptir. |
| Arşivler ve disk görüntüleri | ZIP, ISO ve desteklenen IMG görüntüleri kayıt tarayıcısında açılır. Diğer arşivler indirmeye dönebilir. |

Burada destek, güncel dosya.dev görüntüleyicisinde biçimi açabilecek bir görüntüleyici bulunduğunu belirtir. Gerçek önizleme hâlâ geçerli veriye, tarayıcı medya desteğine, dönüştürme hizmetine, boyuta ve izinlere bağlıdır.

## Adımlar: desteklenmeyen dosyada alternatif kullanın

1. Dosyayı görüntüleyicide açın.
2. Ortadaki kartın mesajını okuyun. Bilinmeyen türde önizleme olmadığı belirtilir.
3. Yalnızca düz metin olasıysa **Metin olarak aç** seçin. İkili veri okunmaz karakterler gibi görünebilir. Böyle açmak dosyayı değiştirmez.
4. Özgün dosyayı biçimini anlayan uygulamada açmak için **İndir** seçin.
5. Normalde desteklenen dosya beklenmedik biçimde alternatif gösteriyorsa uzantıyla gerçek içerik türünü karşılaştırın. Bildirmeden başka güncel tarayıcı deneyin.

<figure class="help-screenshot">
  <a href="/screenshots/preview-unsupported-file-2026-10-12.webp"><img src="/screenshots/preview-unsupported-file-2026-10-12.webp" alt="Kurmaca PSD için önizleme yok mesajını, Metin olarak aç ve İndir işlemlerini gösteren dosya.dev görüntüleyicisi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Desteklenmeyen biçim, boş görüntüleyici yerine dosya bilgilerini görünür tutar ve açık metin/indirme alternatifleri sunar. <a href="/screenshots/preview-unsupported-file-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Desteklenen dosya ayrı indirme olmadan tarayıcıda görünür. Görüntüleyici mevcut dosyayı tanımlar, ilgili okuma/oynatma denetimlerini sunar ve listede ilerletir.

Sayfa içi önizleme yoksa dosya.dev **İndir** ve bilinmeyen biçimlerde isteğe bağlı **Metin olarak aç** ile açık alternatif sunar.

## Önizleme sınırları ve izin davranışı

- Metin, Markdown, CSV ve TSV önizlemeleri 2 MB ile sınırlıdır. Büyük metne benzer dosyalar indirme alternatifi gösterir. Düz metin çalışsa da sözdizimi vurgusu küçük içerikle sınırlıdır.
- 20 MB üstü dönüştürülmüş Office önizlemesi PDF’yi sayfada yüklemek yerine alternatife döner. Belge hizmeti dosyayı hazırlayamıyorsa da bu olabilir.
- Video/ses oynatımı tarayıcı kodeğine bağlıdır. MP4, MOV, MKV veya ses uzantısı kapsayıcı ya da dosya grubunu anlatır. İçindeki akışların o tarayıcıda çözülebileceğini garanti etmez.
- Güncel arşiv tarayıcısı ZIP ve ISO ile desteklenen disk görüntülerini işler. ZIP benzeri kitaplar kitap okuyucusunu kullanır. Bu rehber RAR, 7z, TAR ve GZ için içerikte gezinme desteği iddia etmez.
- Önizleme dosya görünürlüğüne, klasör sınırına ve kilitlere uyar. Erişim kısıtlarını aşmaz.
- Önizleme biçim dönüştürme değildir. İndirme veya yeniden adlandırma alttaki biçimi değiştirmez.

## Sorun giderme

**Görüntüleyici önizleme yok diyor.** **İndir** kullanıp dosyayı kendi uygulamasında açın. Metin içerebiliyorsa **Metin olarak aç** salt okunur denemedir, bozuk görünen ikili veri gösterebilir.

**Metin dosyası çok büyük diyor.** Tarayıcı metin görüntüleyicisi 2 MB’de durur. İndirip büyük dosyaya uygun düzenleyici kullanın.

**Video açılıyor ama oynamıyor.** Tarayıcı kodeği çözememiştir. İndirip VLC gibi daha geniş kodek destekli oynatıcı kullanın.

**Office dosyası Preparing preview üzerinde kalıp alternatife dönüyor.** Kısa bir süre bekledikten sonra bir kez deneyin. Yine olmazsa **Düzenleyicide aç** veya **İndir** kullanın. Desteğe tür, yaklaşık boyut, saat ve hassas bilgileri çıkarılmış hatayı verin.

**Önizleme eksik veya kaynak uygulamadan farklı.** Düzenin önemli olduğu onay, düzenleme, makro, gömülü nesne veya uygulamaya özel davranışta özgün uygulamayı kullanın.

**Görüntüleyici kilit parolası istiyor.** Çalışma alanı sürecinizle verilen dosya veya klasör parolasını girin. Destek talebinde parola göndermeyin.

## Sık sorulan sorular

### Önizleme dosyayı İndirilenler klasörüne indirir mi?

Hayır. Tarayıcı önizleme için gereken veriyi alır ama **İndir** seçmeden normal yerel indirme oluşturmaz.

### PDF, video ve ZIP arşivi önizlenebilir mi?

Evet. PDF dosya.dev okuyucusunu, desteklenen video sayfa içi oynatıcıyı, ZIP arşiv tarayıcısını kullanır. Medya kodeği ve arşiv içeriği yine alternatife neden olabilir.

### Önizlemeden düzenleyebilir miyim?

Görüntüleyici öncelikle okumak içindir. Desteklenen bazı görsel, video, metin ve Office dosyalarında düzenleme vardır. Ancak düzenleme, yeni sürüm kaydeden ayrı bir işlemdir.

## İlgili rehberler

- [Doğru çalışma alanında dosya arayın](/files/search-files)
- [Tek veya birkaç dosya indirin](/uploading/download-files)
- [Önceki dosya sürümünü geri yükleyin](/files/version-history)
- [Yararlı bilgilerle destek ekibine ulaşın](/troubleshooting/contact-support)
