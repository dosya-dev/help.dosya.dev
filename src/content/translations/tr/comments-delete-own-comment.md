---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "tr",
  "revision": 1,
  "title": "Kendi dosya yorumunuzu silin",
  "summary": "Yazdığınız yorumu silin, yalnızca yazara görünen denetimi ve yanıtlara etkisini kontrol edin; dosyanın ve diğer konuşmaların korunduğunu doğrulayın.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx ve apps/api/src/pages/api/comments/[id].ts üzerinden 2026-10-14 tarihinde incelendi. Canlı silme yapılmadı.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "kendi yorumunu silme",
    "dosya yorumları ve yanıtları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Çalışma alanında erişilebilir olduğu sürece kendi yazdığınız yorumu kaldırabilirsiniz. İşlem, dosyanın kendisini değil konuşma kaydını etkiler.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Yorumlar, yazar denetimleri, Sil ve yorum kaldırıldıktan sonra dosyanın kaldığını doğrulama haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, yazarlık kontrolüne ve yorum ile dosyası için ayrı sonuçlara odaklanır. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Silmeden önce.** Mesajı yazan hesapta oturum açtığınızı doğrulayın. Arayüz, başkasının yorumunda **Sil** göstermez. Güncel üyelik, `access_files`, kapsam sınırı ve üstteki tam kilitli klasörün açık olması dizi erişimini belirlemeye devam eder.

## Adımlar

1. Dosyayı önizleyip **Yorumlar** seçin veya Dosyalar bağlam menüsündeki **Yorumlar** işlemiyle ayrı Yorumlar sayfasını açın.
2. Mesajınızı yazarı ve zamanıyla bulun. Yanıtları varsa devam etmeden okuyun: kök yorum silindiğinde yanıtları da silinir.
3. Mesaj menüsünden **Sil** seçin. Yayımlanmış web uygulaması onay istemez.
4. Kaydın kaybolduğunu doğrulayın. Dosya önizlemesini açıp dosyanın hâlâ yüklendiğini ve diğer mesajların kaldığını kontrol edin.
5. Bir kez yenileyin. Silinen metin dönerse istek tamamlanmamıştır; komşu kayıtları tekrar tekrar silmeyin.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdf yorum sayfasında tarihli konuşma, dosya özellikleri, dosyayı açma ve indirme denetimleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntü, oturumdaki yazarın kendi yorumunu komşu mesajlardan ayırabildiği dosyaya bağlı diziyi gösterir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Hata ve kurtarma.** İstek yapılamazsa görüntüleyici **Silinemedi**, ayrı sayfa **Silinemedi. — Yorumunuz silinemedi.** bildirir. Metni siz yazmış olsanız da üyeliğin veya dosya görünürlüğünün kaybı işlemi engelleyebilir. Başarılı silme geri alınamaz. Metni yeniden göndermek yeni zaman damgalı farklı bir yorum oluşturur; silinen yanıtları geri getirmez.

**Yönetim kapsamı.** Silme API’si, sahiplerin ve yöneticilerin başkalarının yorumlarını silmesini kabul eder; ancak mevcut web arayüzünde bu mesajlarda işlem sunulmaz. Bu kılavuz görünür yazar denetimini kapsar.

## Beklenen sonuç

Seçtiğiniz yorum yeniden yükleme sonrası yoktur. Kök yorumsa altındaki yanıtlar da yoktur; dosya, sürümler, paylaşımlar ve ayrı yorum dalları erişilebilir kalır.

## İlgili kılavuzlar

- [Hangi dosya yorumlarının kaldırılabildiğini öğrenin](/files/comments-and-replies)
- [Önizlemede dosyanın kendisini doğrulayın](/files/preview-files)
