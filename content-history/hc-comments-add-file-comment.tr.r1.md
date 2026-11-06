---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev dosyasına yorum ekleyin",
  "summary": "Sayfa veya oynatma konumu, bahsetmeler ve açık inceleme bilgileriyle yorum ekleyin; yazarı, zamanı ve alıcılara iletim durumunu doğrulayın.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx ve apps/api/src/pages/api/comments/index.ts üzerinden 2026-10-14 tarihinde incelendi. Koda dayanan bu yönergeler canlı temel işleyiş testi değildir.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "dosyaya yorum ekleme",
    "dosya yorumları ve yanıtları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
Yorumlar, inceleme kararlarını ilgili dosyanın yanında tutar. Web görüntüleyicisinde yorum, yazma alanına odaklandığınızda açık olan PDF sayfasını veya medya konumunu da kaydedebilir.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Yorumlar ekranını açma, kısa test yazma, yazarı ve zamanı doğrulama, ardından diziyi yenileme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, dosyaya tek yorum gönderip dizide kaldığını doğrulama sırasını gösterir. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce.** Dosyanın bulunduğu çalışma alanında oturum açın. Çalışma alanı üyeliği, dosya erişimi ve `access_files` izni gerekir. Önce tam kilitli klasörü açın; dosyanın kendi indirme kilidi konuşmayı engellemez.

## Adımlar

1. **Dosyalar** sayfasını açıp öğeyi seçin ve önizleyin. Bilgi panelinde **Yorumlar** seçin. Sekme yanındaki sayı, bu dosyaya eklenmiş mesaj sayısıdır.
2. PDF için yazma alanına odaklanmadan önce ilgili sayfayı açın. Ses veya videoda önce ilgili ana gidin. PDF sayfası 1 ve üzeri, medya konumu 0 ve üzeri tam milisaniye olarak kaydedilir.
3. **Yorum yazın… Birinden bahsetmek için @ kullanın** alanına kararı, istenen değişikliği ve sonradan bulmaya yetecek konum bilgisini yazın. Metnin başındaki ve sonundaki boşluklar silinir; yazı içermelidir. Sınır 5.000 karakterdir; 4.500 sonrasında sayaç görünür.
4. Dosyayı görebilen ekip arkadaşını seçmek için `@` yazın. Seçici, yazdıktan sonra 150 ms bekler, en fazla 50 uygun üyede arama yapıp en fazla 10 seçenek gösterir. Yorumda en fazla 20 kişiden bahsedilebilir.
5. **Gönder** seçin veya Enter tuşuna basın. Yeni satır için Shift+Enter kullanın. Girdi yöntemiyle karakter oluşturulurken Enter göndermez.
6. Yeni kayıtta adınızı ve zamanı doğrulayın. Sayfa veya medya konumu eklediyseniz aynı yere dönmek için bağlantısını kullanın.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdf için tarihli mesajları, dosya ayrıntıları kenar çubuğunu ve yazma alanını gösteren dosya.dev Comments sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Başvuru görseli, Launch review.pdf konuşmasını dosya özellikleri, Dosyayı görüntüle, İndir ve yazma alanıyla birlikte gösterir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Diğer kişilere iletilenler.** Bahsedilen her uygun üye bir yorum bildirimi alır. Dosyanın sahibi değilseniz sahibi de bilgilendirilir; dizideki diğer katılımcılar da sahip veya bahsedilen kişi olarak zaten bildirim almadıysa bildirim alabilir. Klasör yorumu bildirimleri farklıdır ve bu dosya akışında kullanılmaz.

**Gönderilemiyorsa.** `Comment body is required`, baştaki ve sondaki boşluklar silinince metin kalmadığını belirtir. `Comment too long (max 5000 characters)` hatasında metni kısaltın. `Too many mentions (max 20)` hatasında alıcıları azaltın. Diğer durumlarda görüntüleyici **Yorum gönderilemedi**, ayrı sayfa **Yorum gönderilemedi — Yorumunuz gönderilemedi.** bildirir. Gecikmiş başarıyı yinelememek için tekrar denemeden önce yenileyin.

## Beklenen sonuç

Yorum, kimliğiniz ve zamanıyla eskiden yeniye sıralamada bir kez görünür. İsteğe bağlı sayfa, medya konumu ve sürüm ilişkisi mesaja bağlı kalır; erişilemeyen bahsetme adayları ifşa edilmeden çıkarılır.

## İlgili kılavuzlar

- [Dosya yorumu akışının tamamını inceleyin](/files/comments-and-replies)
- [Dosyayı önizleyicide açın](/files/preview-files)
