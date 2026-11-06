---
{
  "articleId": "hc-extension-save",
  "locale": "tr",
  "revision": 1,
  "title": "Tarayıcıdan görsel, metin ve ekran görüntüsü kaydedin",
  "summary": "Save to dosya ile seçili metni, görseli veya görünür sayfa alanını yakalayın. İlerlemeyi kontrol edin. Tamamlanan dosyayı açın.",
  "category": "extension",
  "articleSlug": "save-from-browser",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel yerel Chrome uzantısı ve ayrı API/R2 üzerinden gerçek metin seçimi ve görünür ekran görüntüsü 2026-10-10 tarihinde doğrulandı. Kayıtlı metin seçilen örneği içeriyordu. PNG imzası ve bayt uzunluğu tamamlanan kuyruk öğesiyle eşleşti. Geçici yakalama derlemesi hizmet kaynaklarını değiştirdi ve yerel test sayfasına sunucu erişimi verdi. Görsel sağ tık yakalama, tarayıcı izin istemleri ve diğer tarayıcılar kaynak kodundan incelendi. Üretimde elle doğrulanmadı.",
  "related": [
    "hc-extension-connect",
    "hc-create-link",
    "hc-upload-files"
  ],
  "keywords": [
    "tarayıcı uzantısı",
    "görsel",
    "metin seçimi",
    "ekran görüntüsü",
    "web sayfası",
    "Cmd Shift S kısayolu",
    "Ctrl Shift S kısayolu",
    "yeniden deneme",
    "Recent saves kayıtları"
  ],
  "sourceRevision": 2,
  "sourceHash": "b88db990d919fde890a0ee66e412712de7c4bc341f21d4d2e9d1ccc7bd37ae2b"
}
---
**Save to dosya** penceresini açıp **Saving to** hedefini kontrol edin. Seçili metin için **Save selection**, görünür sayfa alanı için **Save visible screenshot** seçeneğini seçin. Görsel için sağ tıklayıp **Save image to dosya** seçeneğini seçin. Aktarımın bittiğini varsaymadan **Recent saves** bölümünü kontrol edin.

## Başlamadan önce

- [Uzantıyı kurup bağlayın](/extension/install-and-connect). Hesap e-postasını ve Saving to altındaki çalışma alanı/klasörü kontrol edin.
- Kaydetmenize izin verilen normal web sayfası açın. Tarayıcı ayarları, mağaza sayfaları ve bazı gömülü veya kilitli içerikler yakalanamaz.
- Yüklemeyi tamamlamak için ağı bağlı tutun. Kuyruk öğesi henüz tamamlanmış bulut kopyası değildir.
- İlk testte zararsız sayfa kullanın. Ekran görüntüsü o an sayfa alanında görünen özel metin dâhil her şeyi içerir.

## Adımlar: seçili metni kaydedin

1. **Sayfada metni seçin.** Uzantıyı açmadan önce istediğiniz bölümü seçin.
2. **Hedefi kontrol edin.** Save to dosya penceresini açıp Saving to hedefini kontrol edin. Başka çalışma alanı veya klasör için satırı seçin.
3. **Seçimi kaydedin.** **Save selection** seçeneğini seçin. Seçili metne sağ tıklayıp **Save selection to dosya** seçeneğini de kullanabilirsiniz.
4. **Sonucu izleyin.** Recent saves içinde metin dosyası satırını kontrol edin. Ad sayfa başlığından gelir, .txt ile biter.
5. **Tamamlanan dosyayı açın.** Yeşil işareti görünce satırı seçin. Dosya sayfa başlığını, kaynak URL adresini ve seçili düz metni içerir.

Seçili metin sayfa düzeni, görseller veya zengin biçimlendirme olmadan metin olarak kaydedilir. Görsel düzen gerekiyorsa ilgili alanın ekran görüntüsünü kullanın.

## Adımlar: görünür ekran görüntüsünü kaydedin

1. **Gereken alanı gösterin.** İlgili bölüme kaydırıp yakalamada istemediğiniz menü veya katmanları kapatın.
2. **Pencereyi açın.** Saving to hedefini yeniden kontrol edip **Save visible screenshot** seçeneğini seçin.
3. **Recent saves kontrol edin.** PNG satırının tamamlanmasını bekleyin. Adı sayfa başlığı ve zaman damgası içerir.
4. **Görseli açıp kontrol edin.** Tamamlanan satırla dosya.dev üzerinde açın. İlgili bölümün görünür ve okunabilir olduğunu doğrulayın.

Etkin sekmenin görünür alanı yakalanır. Sayfa kaydırılmaz, tamamı yakalanmaz veya çevrimdışı HTML kopyası kaydedilmez. Uzun sayfada başka bölüme kaydırıp ayrı yakalama yapın.

<figure class="help-screenshot">
  <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">
    <img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Örnek hedef, Save visible screenshot ve Save selection kontrolleri, görsel sağ tık ipucuyla bağlı Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Hedef üsttedir</strong>. Altında <strong>Save visible screenshot</strong> veya <strong>Save selection</strong> seçin. Görsel kaydetme ipucu ayrı sağ tık işlemini açıklar. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: görsel kaydedin

1. **Görseli sayfasında bulun.** Boş alana değil görselin kendisine sağ tıklayın.
2. **Uzantı komutunu seçin.** Sağ tık menüsünden **Save image to dosya** seçeneğini seçin. Bazı tarayıcılar komutları uzantının adı altında gruplar.
3. **Site izni isteğini inceleyin.** Engellenen görsel kaynak sitesine erişim gerektirebilir. Uzantıyı açıp varsa izin bildirimini kullanın, ardından yeniden deneyin. Site engellemeyi sürdürürse uzantı bu kısıtı aşamaz.
4. **Tamamlanan satırı kontrol edin.** Pencerede Recent saves dosyasını doğrulayıp dosya.dev üzerinde açın.

Saving to hedefi görsel komutuna da uygulanır. Görseller sayfaya yer imi olarak değil ayrı dosyalar olarak kaydedilir.

## Klavye kısayolu

macOS üzerinde **Command + Shift + S**, diğerlerinde **Ctrl + Shift + S** kullanın. Seçim varsa metni kaydeder. Yoksa görünür ekran görüntüsünü yakalar. Sayfa alanını istiyorsanız seçimi temizleyin.

Kısayolu başka araç veya tarayıcı kullanıyorsa uzantı kısayol ayarlarını inceleyin ya da pencere düğmelerini kullanın. Kısayolu değiştirmek kaydetme hedefini değiştirmez.

## Beklenen sonuç

Recent saves tamamlanmış öğeyi adı, hedefi ve yeşil işaretle gösterir. **Open in dosya** için satırı seçin. Ya da liste üstündeki **Open dosya** ile aynı klasöre gidin. Kaynak sayfayı kapatmadan gerçek kayıtlı metni veya görseli doğrulayın.

Liste tüm depolama içeriği yerine son uzantı etkinliğini içerir. Kaydetmeye animasyon veya bildirim eşlik edebilir. Ancak anlamlı doğrulama tamamlanmış dosyadır.

<figure class="help-screenshot">
  <a href="/screenshots/extension-saved-2026-10-10.webp">
    <img src="/screenshots/extension-saved-2026-10-10.webp" alt="Recent saves içinde yeşil işaretli örnek PNG ekran görüntüsü ve Help guide samples metin dosyası." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tamamlanmış öğelerin <strong>sağında yeşil işaret</strong> vardır. Adı seçip dosyayı dosya.dev üzerinde açın ve kontrol edin. Yanındaki bağlantı simgesi paylaşımı başlatır. <a href="/screenshots/extension-saved-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Tamamlanmış kaydı paylaşma

Tamamlanmış satırın bağlantı simgesi paylaşım penceresi açar. Geçerlilik süresini inceleyip bağlantıyı bilerek üretin. Yalnızca oturum açık dosya adresini kopyalamak yerine alıcının erişebildiği paylaşım bağlantısı oluşturur. Erişim ve süre kararı için [paylaşım kılavuzunu](/sharing/create-link) izleyin.

## Sınırlamalar

Uzantı tek yakalamayı 50 MiB ile sınırlar. Mesaj bunu 50 MB diye adlandırır. Metin seçimi bir milyon karakterle sınırlıdır. Daha büyük seçim kesilir. Eksiksizlik önemliyse daha küçük bölüm seçin.

Normal web sayfaları genelde çalışır. Kilitli tarayıcı sayfaları veya bazı başka kaynaklı görseller çalışmayabilir. Uzantı görsel, seçili metin ve görünür ekran görüntüleri içindir. Tam sayfayı HTML veya PDF olarak dışa aktarmaz. Kayıtlar Vault dışında normal depolamaya gider.

## Sorun giderme

**Select some text first.** Etkin sayfada bölüm seçip Save selection seçeneğini yeniden deneyin. Seçimsiz pencere açmak seçim oluşturmaz.

**This page cannot be captured.** Normal web sayfası deneyin. Tarayıcı ayarları, uzantı mağazaları ve diğer kilitli sayfalar erişimi reddedebilir.

**Kaydetme bekliyor veya başarısız.** Recent saves mesajını, ağı, hesap oturumunu, hedef izinlerini ve depolamayı kontrol edin. Nedeni düzelttikten sonra ilgili satırın **Retry now** kontrolünü kullanın. Bazı geçici hatalar otomatik yeniden denenir.

**Görsel engellendi.** Kaynak site izin bildirimini inceleyin. Gerekli erişimi verip yeniden deneyin. Özgün görsel URL adresi çalışmıyorsa sayfasına dönüp yeni yakalama deneyin.

**Dosya yanlış klasörde.** Saving to hedefini kontrol edin. Değiştirmek yeni yakalamaları etkiler. Yakalanmış veya kuyruktaki öğeleri taşımaz. Gerekirse bitmiş dosyayı dosya.dev üzerinde taşıyın.

**Ekran görüntüsünde sayfanın bölümü eksik.** Görünene kadar kaydırıp yeniden yakalayın. Save visible screenshot tek görünür alanı kapsar.

## Sık sorulan sorular

### Kısayol her zaman ekran görüntüsü mü alır?

Hayır. Seçim varsa metni, yoksa görünür ekran görüntüsünü kaydeder.

### Metin kaydetme biçimlendirmeyi korur mu?

Sayfa başlığı, kaynak URL adresi ve seçili metinle düz metin dosyası oluşturur.

### Kuyruktaki yakalama zaten bulutta mı saklanıyor?

Tamamlanan satırı bekleyip dosyasını doğrulayın. Kuyruktaki yakalama hâlâ başarılı yükleme gerektirir.

## İlgili kılavuzlar

- [Save to dosya kurma ve bağlama](/extension/install-and-connect)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
