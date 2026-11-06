---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru dosya yorumuna yanıt verin",
  "summary": "Doğru üst yorumu yanıtlayın, dosyayı ve konuşma bağlamını doğrulayın; yanıt bağlantılarını, izinleri ve bildirimleri öğrenin.",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx, apps/api/src/pages/api/comments/index.ts ve apps/api/src/lib/notifications/comments.ts üzerinden 2026-10-14 tarihinde incelendi. Canlı bildirim gönderilmedi.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "doğru yorum dizisini yanıtlama",
    "dosya yorumlarında işbirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
Yanıt, yanıtladığı mesajın altında kalmalıdır. Özellikle benzer incelemeleri olan birden çok dosyada, yazmadan önce üst yorumu ve dosyayı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="İstenen dosya dizisini açma, Yanıtla seçimi, odaklı yanıt yazma ve doğru üst yorum altında göründüğünü kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, dosya yorumu yanıtında üst yorum seçimini ve yerleşim kontrollerini gösterir. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yanıtlamadan önce.** Güncel çalışma alanı üyeliği, `access_files`, hedef görünürlüğü ve klasör sınırından erişim gerekir. Üst yorum aynı dosyaya ait olmalıdır; API, eşleşmeyen veya eksik üst yorumu `Parent comment not found` ile reddeder.

## Adımlar

1. Dosyayı açıp **Yorumlar** seçin. Üst yorumu yazar, zaman, metin ve varsa `vN`, PDF sayfası veya medya zamanı bilgisiyle eşleştirin.
2. O mesajdaki **Yanıtla** seçeneğini kullanın. Önizlemede alt yazma alanının üstünde **Yanıtlanan: {name}** göründüğünü doğrulayın. Ayrı Yorumlar sayfasında tek alt yazma alanının üzerindeki **Yanıtlanan:** çubuğunun doğru üst yorumun adını ve alıntısını gösterdiğini kontrol edin.
3. Odaklı yanıt yazın. Baştaki ve sondaki boşlukları silinen metin boş olmamalı ve 5.000 karakteri aşmamalıdır. En fazla 20 uygun kişiden bahsedebilirsiniz.
4. **Gönder** seçin veya Enter tuşuna basın; yeni satır için Shift+Enter kullanın.
5. Önizlemede mesajın istenen üst yorum altında iç içe veya ayrı sayfada doğru üst yorum alıntısıyla göründüğünü doğrulayın. Yenileyip ilişkiyi tekrar kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Doğru üst yorumu seçmek için dosya ayrıntılarıyla zaman sıralı Launch review.pdf konuşması." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Başvuru dizisinde yazar, zaman, çevredeki mesajlar ve dosya paneli doğru yanıt yerini belirler. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yanıt bağlantıları.** Yanıtlar konuşma bağlamını üst yorumdan alır; ayrı sayfa, oynatma veya sürüm bağlantısı taşıyamaz. İstemci eklemeyi denerse API `Replies cannot carry an anchor` döndürür. Başka sayfa, zaman veya sürüm için o konumdan yeni üst düzey yorum oluşturun.

**Kim bilgilendirilir?** Uygun bahsetmelerin her biri tek bildirim alır. Başkası yanıtladığında dosya sahibi de bildirim alabilir; diziye katılan mevcut kişiler sahip veya bahsetme olarak zaten dâhil değilse bilgilendirilebilir. Dosyayı artık göremeyen kişi, kişi seçicide ifşa edilmez.

**Yanıt yanlış yere gittiyse.** Kendi yanıtınızı silip doğru üst yorum altında gönderin. Silme anındadır ve geri alınamaz; yanıtın altında başka yanıtlar oluştuysa o dal da silinir. `Comment body is required`, `Comment too long (max 5000 characters)` ve `Too many mentions (max 20)` gerekli düzeltmeyi doğrudan belirtir.

## Beklenen sonuç

Yeni mesaj seçili üst yorum ilişkisiyle bir kez görünür: Önizlemede iç içe veya ayrı sayfada üst yorumun alıntısıyla. Bağımsız içerik bağlantısı yoktur; yorum bildirimlerini yalnızca uygun alıcılar alabilir.

## İlgili kılavuzlar

- [Üst düzey yorumları yanıtlarla karşılaştırın](/files/comments-and-replies)
- [Yanıtlamadan önce dosya dizisini doğrulayın](/files/comments-open-file-thread)
