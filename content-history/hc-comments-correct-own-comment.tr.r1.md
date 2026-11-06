---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "tr",
  "revision": 1,
  "title": "Kendi dosya yorumunuzu düzeltin",
  "summary": "Yazdığınız yorumu düzenleyin, özgün dosya bağlantısını koruyun, bahsetmeleri güvenle güncelleyin ve diziyi yinelemeden düzeltmeyi doğrulayın.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts ve apps/api/src/lib/notifications/comments.ts üzerinden 2026-10-14 tarihinde incelendi. Canlı davranış denenmedi.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "kendi yorumunu düzeltme",
    "dosya yorumlarında işbirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Küçük bir anlam düzeltmesi gerektiğinde mevcut mesajı düzenleyin. Düzenlemek, yorumun yerini ve ilk gönderimde kaydedilen sayfa, oynatma konumu ve dosya sürümü bağlantısını korur.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Dosya dizisini açma, küçük hatayı düzenleme, kaydetme ve yenileyip düzeltilmiş yorumu okuma haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, yeni mesaj oluşturmadan tek yorumu düzeltmek için denetimleri ve kontrolleri gösterir. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kim düzenleyebilir?** Mevcut web arayüzü **Düzenle** işlemini yalnızca kendi yorumlarınızda gösterir. Hedef dosyaya erişebilen bir üye olmayı sürdürmelisiniz; API, başkasının mesajını `You can only edit your own comments` ile reddeder.

## Adımlar

1. İlgili dosyayı açıp **Yorumlar** seçin. Mesajınızı metni, yazarı ve zamanıyla bulun. Ayrı Yorumlar sayfasında düzenlenenler **(düzenlendi)** ile işaretlenir.
2. Yorum menüsünden **Düzenle** seçin. Yazma alanı **Kaydet** durumuna geçer ve **İptal** sunar.
3. Yalnızca gereken en küçük bölümü düzeltin. Baştaki ve sondaki boşluklar silindikten sonra kayıt metin içermeli ve 5.000 karakteri aşmamalıdır.
4. `@mentions` öğelerini inceleyin. En fazla 20 uygun üye kalabilir. Bahsetmenin kabulü için kişi hâlâ dosyayı görebilmelidir.
5. **Kaydet** seçin. Mesajın değiştiğini ve ikinci üst düzey yorum oluşmadığını doğrulayın.
6. Sayfa veya medya bağlantısını yeniden açın. Düzenlemek özgün bağlantıyı başka PDF sayfasına, oynatma zamanına veya sürüme taşıyamaz; inceleme bağlamı değiştiyse yeni yorum gönderin.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Düzenlenen yorumu bulmak için zaman sıralı mesajları ve dosya ayrıntıları panelini gösteren Launch review.pdf konuşması." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntü, yazarın düzenlemeden önce doğru mesajı bulabildiği dosyaya bağlı diziyi gösterir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Bildirim davranışı.** Yalnızca metni düzeltmek olağan sahip ve dizi katılımcısı bildirimlerini yinelemez. Yeni eklenen uygun bahsetmeler bildirilir; düzeltmeyle incelemeye yeni bir kişi atandığında bu işe yarar.

**Kaydedilemiyorsa.** `Comment body is required` boş düzenlemeyi belirtir. `Comment too long (max 5000 characters)` için kısaltın; `Too many mentions (max 20)` için alıcı listesini azaltın. Erişim veya üyelik değiştiyse tekrar denemeden önce doğru çalışma alanını açıp dosyanın göründüğünü doğrulayın. İstenen değişikliği doğrulayamıyorsanız **İptal** seçin; kayıtlı yorum aynı kalır.

## Beklenen sonuç

Mevcut mesajınız düzeltilmiş metni gösterir; özgün dizi konumu ve bağlam bağlantısı korunur. Yalnızca yeni eklenen geçerli bahsetmeler yeni bahsetme bildirimi oluşturabilir.

## İlgili kılavuzlar

- [Dosya yorumu yazarlığını ve yanıtları öğrenin](/files/comments-and-replies)
- [Düzenlemeden önce doğru konuşmayı bulun](/files/comments-open-file-thread)
