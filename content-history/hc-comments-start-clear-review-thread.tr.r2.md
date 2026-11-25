---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "tr",
  "revision": 2,
  "title": "Net bir dosya inceleme dizisi başlatın",
  "summary": "İsteğinizi açıkça belirtin, sayfa veya oynatma konumunu ekleyin ve uygun kişilerden bahsederek dosya incelemesini başlatın. Yanıtların aynı yorum dizisinde kaldığını doğrulayın.",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/mention-composer.tsx, apps/web/src/components/comments/comments-panel.tsx ve apps/api/src/pages/api/comments/mentionable.ts üzerinden 2026-10-14 tarihinde incelendi. Canlı iletim denenmedi.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "açık inceleme dizisi başlatma",
    "dosya yorumlarında işbirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
İncelemeyi yapılacak işi açıkça belirten tek üst düzey yorumla başlatın. Kesin istek, yanıtlara sabit bir üst yorum sağlar; kararı ayrı mesajlara dağıtmak yerine dosyaya bağlı tutar.

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="Doğru dosyayı seçme, bölüm veya zaman bilgisi ekleme, değişikliği belirtme ve inceleyenlerin yanıt verebildiğini kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, açık bir ilk inceleme yorumunun hangi bilgileri sağlaması gerektiğini gösterir. <a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Bağlamı hazırlayın.** Doğru dosyayı ve güncel sürümü açın. PDF için hedef sayfayı gösterin. Ses veya videoda ilgili ana gidin. Yoruma veya ekran görüntüsüne parola, kurtarma kodu, ödeme bilgisi veya başka sır eklemeyin.

## Adımlar

1. Önizlemede **Yorumlar** seçip dosya adını ve çalışma alanını doğrulayın. Yeni üst düzey dizi için **Yanıtla** yerine genel yazma alanını kullanın.
2. Konumu, gözlenen sorunu, istenen değişikliği ve kabul kontrolünü belirtin. Örnek: “Sayfa 4, fiyat tablosu: yıllık toplamı aylık sütunla hizalayın; PDF dışa aktarımı değiştirildikten sonra yanıtlayın.”
3. `@mentions` öğelerini yalnızca işlem yapması gerekenler için ekleyin. Arama 150 ms duraklama sonrası başlar; çalışma alanındaki en fazla 50 uygun adayı değerlendirip en fazla 10 eşleşme gösterir. Sorgu sınırı 64 karakterdir.
4. Metni en fazla 5.000 karakterle, bahsetme sayısını da en fazla 20 ile sınırlayın. **Gönder** düğmesine bir kez basın.
5. Kimliğinizi, zamanı ve varsa sayfa veya oynatma bağlantısını doğrulayın. Konuşmanın gruplanması için inceleyenlerden mesajın altındaki **Yanıtla** seçeneğini kullanmalarını isteyin.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Zaman sıralı konuşmayı ve dosya ayrıntıları kenar çubuğunu gösteren Launch review.pdf yorum sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntü, odaklı inceleme dizisi başlatmak için ortak dosya bağlamını, tarihli mesajları ve yazma alanını gösterir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Görünürlük ve iletim.** Yalnızca hedefi görebilen üyeler bahsetme alıcısı olabilir; erişilemeyen adaylar sessizce çıkarılır. Bahsedilen kişiler, yazardan farklıysa dosya sahibi ve uygun dizi katılımcıları bildirim alabilir; çakışan roller yüzünden yinelenen iletim yapılmaz.

**Dizi başlatılamıyorsa.** Boş metin `Comment body is required`, fazla uzun metin `Comment too long (max 5000 characters)`, fazla alıcı `Too many mentions (max 20)` üretir. Gizli veya klasörle sınırlanan hedef, eksik `access_files` ya da kilitli üst klasör yazmadan önce erişimi engelleyebilir. Konuşmayı ilgisiz dosyaya taşımak yerine erişim sorununu giderin.

## Beklenen sonuç

Tek üst düzey yorum dosyayı, inceleme konumunu, istenen sonucu ve sorumluları belirtir. Yanıtlar altında kalabilir; sonraki sürümler özgün mesajın sürüm bağlamını korur.

## İlgili kılavuzlar

- [Tam dosya inceleme konuşmasını yapılandırın](/files/comments-and-replies)
- [İnceleyenleri davet etmeden doğru diziyi açın](/files/comments-open-file-thread)
