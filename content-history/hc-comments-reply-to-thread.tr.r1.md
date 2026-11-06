---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya yorumuna yanıt verin",
  "summary": "Üst düzey dosya yorumunu yanıtlayın, geçerli sınırlar içinde kişilerden bahsedin; erişim değişirse veya gönderim yapılamazsa güvenle devam edin.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts ve yorum yolu testleriyle yerel koddan doğrulandı. Canlı yorum gönderilmedi. 2026-10-22 tarihli dar silme onayı kontrolü: apps/mobile/app/comments.tsx içinde yanıtların silineceğini belirten ConfirmDialog görünür; apps/web/src/components/comments/comments-panel.tsx ve apps/web/src/pages/comments.tsx ise onay istemeden doğrudan siler. Tam makalenin lastReviewed tarihi değişmedi.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "yorum dizisine yanıt verme",
    "dosya yorumları ve yanıtları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
Yanıt, üst yorumuyla aynı dosya dizisine aittir. Tarayıcı, yanıtları üst düzey yorumun altında iç içe gösterir; mobilde düz sohbet düzeni ve üst yorumdan alıntı vardır.

Güncel çalışma alanı üyeliği, Dosyalar sayfasına erişim ve hedef dosyanın görünürlüğü gerekir. Klasör kapsam sınırı, gizleme kuralları ve açılmamış tam kilitli üst klasör diziye erişimi engelleyebilir.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Yanıtla denetiminden yanıt hedefi şeridine ve tarayıcıda iç içe sonuca uzanan dosya yorumu yanıt akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Taslağı doğru üst yoruma bağlayın, bir kez gönderip iç içe veya alıntılı bağlamını doğrulayın. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Dosya önizlemesinde **Yorumlar** seçin veya mobilde dosyanın işlem menüsünden **Yorumlar** açın.
- Yazmadan önce dosya adını ve üst yorumun yazarını doğrulayın.
- Yorum metni en fazla 5.000 karakter olabilir. Sayaç 4.500 sonrasında görünür; boş veya sınırı aşan metinde gönderme denetimi kapalıdır.

## Adımlar

1. Tarayıcıda üst düzey yorumun altındaki **Yanıtla** seçeneğini kullanın. Orada yanıtların altında ayrı Yanıtla düğmesi yoktur.
2. Mobilde istenen balondaki yanıtlama işlemine dokunun; görünür her yorum üst yorum olarak seçilebilir.
3. Tarayıcıda **Yanıtlanan: NAME**, mobilde **Yanıt: NAME** bilgisini doğrulayın. Yanlış kişiyse tarayıcıda **İptal**, mobilde **Yanıtı iptal et** kullanın.
4. Yanıtı yazın. Tarayıcıda @ yazmak, 150 ms bekleme sonrası uygun kişileri arar; yazar dışında en fazla 20 farklı kişiden bahsedilebilir.
5. Tarayıcıda **Gönder** seçin veya Enter tuşuna basın; Shift+Enter yeni satır açar. Mobilde **Yorumu gönder** düğmesine dokunun.
6. Dosyadan ayrılmadan önce başarıyı bekleyin. Tarayıcı dönen yorumu mevcut diziye ekler; mobil, ancak sunucu kabulünden sonra yazma alanını temizleyip yeniden yükler.

Yanıtlara zaman veya PDF sayfa bağlantısı eklenemez. Sunucu, baştaki ve sondaki boşlukları siler; üst yorumun aynı dosyada hâlâ var olduğunu kontrol eder. Silinmişse veya başka dosyadaysa 404 ile “Parent comment not found” döner. Kısıtlı üyeliği ifşa etmemek için dosyayı göremeyen bahsetme alıcıları sessizce çıkarılır.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Seçili üst düzey yorumun altında girintili yanıtı gösteren dosya Yorumlar paneli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tarayıcıdaki girinti üst yorumu gösterir; mobilde yanıt balonuna alıntılanan bölüm yerleştirilir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kabul edilen yanıt, oturumdaki yazarla ve üst yorum ilişkisiyle bir kez görünür. Tarayıcı yanıtı kök yorumun altındadır; mobil satırda üst yorumun yazarı ve alıntısı yer alır.

Yanıtınızı silerek gönderimi geri alabilirsiniz. Üst düzey yorumu silerken dikkat edin: mobilde onay penceresi yanıtların da silineceğini bildirir; web silme denetimleri onay istemez. Sunucu bu alt ağacı kaldırır.

## Sorun giderme

**Konuşma yüklenmiyor.** Tarayıcı “Yorumlar yüklenemedi”, mobil “Bu konuşma yüklenemedi.” gösterir. Çalışma alanını, Dosyalar erişimini, hedef görünürlüğünü ve klasör kilidini kontrol edip yeniden deneyin.

**Gönder düğmesi kapalı kaldı.** Boşluklardan oluşan metni değiştirin veya başı ve sonu kırpılmış yanıtı 5.000 karaktere indirin.

**Yanıt gönderilemedi.** İki uygulama da yazılan metni korur; yanıt hedefi seçili kalır. Hata bildirimini okuyun, erişim veya bağlantıyı düzeltip taslağı yinelemek yerine bir kez gönderin.

## İlgili kılavuzlar

- [Dosyaya yorum yapın](/files/comments-and-replies)
- [Dosyaları önizleyin](/files/preview-files)
