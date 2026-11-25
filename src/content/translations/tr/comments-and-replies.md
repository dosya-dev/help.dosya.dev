---
{
  "articleId": "hc-file-comments",
  "locale": "tr",
  "revision": 2,
  "title": "Dosyaya yorum yazın ve yanıtları yönetin",
  "summary": "Dosya görüşmesini açın, geri bildirim yazıp yanıtlayın. Yorumu kimin okuyabildiğini, düzenleyebildiğini veya silebildiğini öğrenin.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "2026-10-12 tarihinde mevcut İngilizce dosya görüşmesi sayfası, web/API kaynakları ve ilgili yorum testleri doğrulandı. 2026-11-10 tarihinde gönderme tuşları, yanıt denetimleri ve yorum izinleri şu kaynaklarla yeniden kontrol edildi: apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx, apps/api/src/pages/api/comments/[id].ts. Ekran görüntülerinde ayrı yerel sahip çalışma alanı, denetimli güncel API test verileri, kurgusal kişiler ve yorumlar kullanıldı. Kronolojik diziler, yanıtlar, 5.000 karakter doğrulaması, yalnızca yazarın düzenlemesi, API üzerinden yazarın, yöneticinin veya sahibin silmesi, düzenlendi etiketleri, okuma ve gönderme için hedef görünürlüğü ve klasör kilidi denetimleri ve düz metin gösterimi doğrulandı. Üretim bildirimleri ve çok kişili zamanlama denenmedi.",
  "related": [
    "hc-lock-hide",
    "hc-version-history",
    "hc-organize-files",
    "hc-contact-support"
  ],
  "keywords": [
    "dosya yorumları",
    "yoruma yanıt verme",
    "yorum düzenleme",
    "yorum silme",
    "dosya geri bildirimi",
    "yorum dizisi",
    "yorumları kim görebilir"
  ],
  "sourceRevision": 2,
  "sourceHash": "ee110f95f26661984d264fd392665998cfb3c236117940d6edd339220ae3f012"
}
---
Dosya hakkında çalışma alanı görüşmesi başlatmak için dosyanın **Yorumlar** işlemini açın. Yorumlar kronolojik sıralanır. Yanıtlarda cevaplanan yorum alıntılanır. Kendi mesajlarınızda düzenleme ve silme denetimleri bulunur.

Dosya yorumlarını, ilgili öğeye erişebilen çalışma alanı üyeleri görebilir. Bunlar, herkese açık Yardım Merkezi makalelerindeki soru ve yanıtlardan ayrıdır.

## Başlamadan önce

- Dosyanın bulunduğu çalışma alanını seçin. Rolünüzün **Dosyalar** erişimi olduğunu doğrulayın.
- Dosya, izin verilen klasör ağacınızda görünür olmalıdır. Gizli öğe ve kilitli klasör kuralları görüşmesini de korur.
- Yorumları dosyayla ilgili geri bildirim için kullanın. Parola, özel paylaşım URL’si, API anahtarı veya başka gizli bilgi yapıştırmayın.
- Bir yorum en fazla 5.000 karakter olabilir. Sınıra yaklaşınca mesaj alanında sayaç görünür.

## Adımlar: dosya görüşmesini açın

1. **Dosyalar** bölümünü açıp istediğiniz dosyayı bulun.
2. Dosyanın menüsünden **Yorumlar** seçeneğini seçin. Dosyada mesaj varsa yorum sayısı rozeti de görüşmeyi açabilir.
3. Sayfanın üstündeki dosya adını kontrol edin. Büyük ekranlarda sağ panelde dosya ayrıntıları ve önizleme veya indirme işlemleri de görünür.
4. Geri bildirim eklemeden önce diziyi okuyun. Mesajlar tarihe ve yazara göre gruplanır, en eski önce gelir.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Kurgusal Launch review PDF dosyasının dosya.dev görüşmesi: dört yorum, alıntılı yanıtlar ve dosya ayrıntıları paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Görüşme dosyaya bağlı kalır. Alıntılı yanıt blokları, yanıtla üst yorumu arasındaki ilişkiyi korur. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Yorum veya yanıt gönderin

1. **Mesaj yazın…** alanına kısa, uygulanabilir bir not yazın.
2. Gönder düğmesini seçin veya **Enter** tuşuna basın. Yeni satıra geçmek için **Shift+Enter** tuşlarına basın. Giriş yöntemi metin oluştururken veya bahsetme listesi açıkken **Enter** göndermek yerine o seçimi onaylar.
3. Belirli bir yorumu yanıtlamak için mesajın üzerine gelip **Yanıtla** seçeneğini belirleyin. Dosya önizlemesinin yorum panelinde **Yanıtla** yalnızca üst düzey yorumlarda görünür.
4. Mesaj alanının üstündeki **Yanıtlanan:** çubuğunu kontrol edin. Yorumlar sayfasında seçtiğiniz yorumun yazarı ve kısa önizlemesi görünür. Önizleme panelinde yalnızca yazarın adı görünür.
5. Yanıtı yazıp gönderin. Üst düzey normal yoruma dönmek için yanıt çubuğundaki kapatma düğmesini veya önizleme panelindeki **İptal** seçeneğini kullanın.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="Mesaj alanının üstünde Maya Chen’e yanıt çubuğu bulunan dosya.dev yorum görüşmesi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Göndermeden önce yanıt çubuğunda istediğiniz kişinin adını doğrulayın. Gönderilen yanıt üst yorumdan kısa alıntı içerir. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Yorumu düzenleyin veya silin

1. Kendi mesaj balonlarınızdan birinin üzerine gelin.
2. **Düzenle** seçeneğini seçip metni değiştirin, ardından **Kaydet** seçeneğini seçin. Mesaja **(düzenlendi)** etiketi eklenir.
3. Kendi yorumunuzu kaldırmak için **Sil** seçeneğini seçin.
4. Yorumlar sayfası ve önizleme paneli **Düzenle** ile **Sil** seçeneklerini yalnızca kendi yorumlarınızda gösterir. Çalışma alanı sahipleri ve yöneticileri doğrudan `DELETE /api/comments/{id}` API isteğiyle başkasının yorumunu da silebilir, ancak iki ekranda da bunun için bir seçenek yoktur. Diğer üyeler başkasının metnini düzenleyemez ve silemez.
5. Üst yorumu silmeden önce yanıtları inceleyin. Yorum silinince ona bağlı yanıtlar da silinir.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="Oturum açan kişinin kurgusal yorumunun yanında yanıt, düzenle ve sil denetimleri bulunan dosya.dev görüşmesi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Yorumlar sayfasında görünen her yorum yanıtlanabilir. Düzenle ve Sil yalnızca kendi mesajlarınızda görünür. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Görünürlük ve izin sınırları

Yorumları okuma ve yazma, ilgili dosya veya klasörün çalışma alanı erişimine tabidir. Kişi hâlâ çalışma alanı üyesi olmalı, Dosyalar erişimine sahip olmalı, klasör kısıtlamasının içinde kalmalı ve öğenin gizlilik ve üst klasör kilidi denetimlerini geçmelidir.

Yazdığınız bir yorumu değiştirmek ayrı bir kurala bağlıdır: yorumun yazarı olmanız ve hâlâ çalışma alanı üyesi olmanız gerekir. Sonradan klasör kısıtlamasına alınan veya kilit nedeniyle erişimi kapanan üye kendi yazdıklarını yine düzeltebilir veya silebilir, ancak yeni bahsetme eklemek tüm erişim denetimlerini yeniden çalıştırır. Başkasının yorumunu silen sahibin veya yöneticinin yalnızca bu çalışma alanı rolüne sahip olması yeterlidir.

Dosyanın kendi parola kilidi yorumları herkese açık görüşmeye dönüştürmez. Yorumlar, oturum gerektiren çalışma alanı özelliğidir. Herkese açık paylaşımın alıcıları bağlantı üzerinden bu çalışma alanı görüşmesine erişemez.

Yorum metni, satır sonları korunarak düz metin olarak gösterilir. Yoruma yazılan URL özel erişim sağlayan bir paylaşım yöntemi değildir ve hedefin erişimini değiştirmez.

## Beklenen sonuç

Yeni mesaj seçilen dosyanın görüşmesinde görünür. Her yanıtta hangi yoruma verildiği görünür. Düzenlenen mesajlarda **(düzenlendi)** etiketi bulunur. **Düzenle** ve **Sil** yalnızca kendi mesajlarınızda görünür. İzni olan diğer üyeler, yorum dizisi yenilendikten sonra aynı diziyi görür.

## Sorun giderme

**Yorumlar yok.** Canlı Dosyalar görünümünde olduğunuzu ve rolünüzün Dosyalar erişimini doğrulayın. Dosya menüsünü veya yorum sayısı rozetini açın.

**Dizide dosyanın bulunamadığı yazıyor.** Dosya izin verilen klasör ağacınızın dışına taşınmış, sizden gizlenmiş veya kaldırılmış olabilir. Dosya sahibinden mevcut konumunu ve görünürlüğünü doğrulamasını isteyin.

**Dizi kilitli klasör bildiriyor.** Kilitli üst klasörün kilidini açıp görüşmeyi yeniden açın. Dizi dosyayla ilgili bilgiler içerebildiğinden üst klasör denetimi yorumlara da uygulanır.

**Düzenle veya Sil yok.** İki seçenek de yalnızca kendi yorumlarınızda görünür. Başkasının mesajını yalnızca sahip veya yöneticiler silebilir. Bunun için doğrudan API isteği gerekir.

**Uzun yorum gönderilemiyor.** En fazla 5.000 karaktere indirin. Ayrıntılı çalışmayı dosyaya ekleyip istenen işlemi yorumda açıklayın.

**Mesaj görünmedi.** Bağlantıyı kontrol edip diziyi yeniden yükleyin. İlk isteğin başarılı olup olmadığını öğrenmeden aynı metni tekrar tekrar göndermeyin.

## Sık sorulan sorular

### Kendi yorumumu düzenleyebilir veya silebilir miyim?

Evet. Mesajın üzerine gelince **Düzenle** ve **Sil** görünür. Düzenlenen mesaj etiketlenir. Üst yorum silinince yanıtları da silinir.

### Dosya yorumunu kimler görebilir?

İlgili öğeye erişebilen çalışma alanı üyeleri yorum dizisini okuyabilir. Gizli öğeler, klasör kısıtlaması ve kilitli üst klasörler erişimi engelleyebilir.

### Yardım Merkezi soruları bu dizinin parçası mı?

Hayır. Dosya yorumları çalışma alanındaki ortak çalışma içeriğidir. Yardım Merkezi soruları ayrı, moderasyon uygulanan destek bölümüdür.

## İlgili rehberler

- [Dosyayı kilitleyin veya gizleyin, erişimi öğrenin](/files/lock-and-hide)
- [Sürüm geçmişini kullanıp önceki sürümü geri yükleyin](/files/version-history)
- [Dosyaları klasörler, favoriler ve gruplarla düzenleyin](/files/organize-files)
- [Yararlı bilgilerle destekle iletişime geçin](/troubleshooting/contact-support)
