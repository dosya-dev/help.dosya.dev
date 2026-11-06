---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı değiştirmeden önce inceleme bağlamını koruyun",
  "summary": "Yeni sürüm yüklemeden önce inceleme bağlamını kaydedin, sayfa veya oynatma bağlantılarını koruyun; sonra eski sürüm yorumlarını ayırt edin.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx ve apps/api/src/lib/comments/anchor.ts üzerinden 2026-10-14 tarihinde incelendi. Canlı sürüm yüklemeleri denenmedi.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "sürümden önce yorum bağlamını koruma",
    "dosya yorumlarında işbirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
Yorumlar yeni sürüm yüklenince kalır; bağlantılı yorum, bağlantı oluşturulduğunda güncel olan sürümü anlatmaya devam eder. Sonraki okuyucular eski geri bildirimi yeni dosyadan ayırabilsin diye içeriği değiştirmeden önce kararı kaydedin.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="İncelemeyi özetleme, sürümü not etme, yeni içerik yükleme ve eski yorumları güncel dosyadan ayırma haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, sürüme bağlı konuşmayla sonraki yükleme arasındaki geçişi gösterir. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Bağlantının sakladıkları.** Üst düzey PDF yorumu 1 veya üzeri sayfa numarası tutabilir. Ses ve video yorumları 0’dan başlayan tam milisaniye konumu tutabilir. dosya.dev, bağlantıyla güncel sürüm numarasını da kaydeder. Yanıtların kendi bağlantıları yoktur.

## Adımlar

1. Güncel dosya sürümünü açıp **Yorumlar** seçin. Yeni yorum alanına odaklanmadan ilgili sayfaya veya oynatma konumuna gidin; medya yorumuna odaklanmak konumu kaydederken oynatmayı duraklatır.
2. Onaylananları, açık kalanları ve yeni sürümden beklenen değişikliği özetleyin. İşi devrederken dikkat edilmesi gereken bir nokta varsa uygun inceleyenden bahsedin.
3. Yorumu gönderip sayfa veya zaman denetimiyle konumu doğrulayın. Yorumu 5.000 karakterin altında, bahsetme sayısını en fazla 20 tutun.
4. Yalnızca bağlam dizide göründükten sonra dosyanın sürüm akışıyla yeni içeriği yükleyin.
5. Yeni sürümde **Yorumlar** seçeneğini yeniden açın. Bağlantılı yorum eski sürüme aitse dosya.dev `vN` etiketi koyar; seçildiğinde eski konumu güncel baytlara ait göstermeye çalışmak yerine **Yorum vN sürümüne yapıldı** bildirir.
6. Yeni belge veya medya yeni bağlantı gerektiriyorsa güncel sürüme yeni yorum ekleyin. Eski mesajı düzenlemek özgün sürüm bağlantısını taşıyamaz.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Yeni sürüm yüklenmeden önce inceleme kararlarını korumak için dosya ayrıntıları yanında Launch review.pdf dizisi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntü, dosya kimliğini ve özelliklerini denetlerken inceleyenlerin kalıcı bağlam bırakabildiği yeri gösterir. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kalanlar ve değişenler.** Sürüm yüklemek mevcut konuşmayı silmez. Eski yorum metni, yazarı, zamanı ve sürüm bağlantısı kalır. Sayfa numaraları ve medya konumları yeni içerikte aynı görseli anlatmayabilir; okuyucular eşdeğerlik varsaymak yerine `vN` işaretini izlemelidir.

**Bağlam yoksa.** Yüklemeden önce doğru dosya kimliğine gönderdiğinizi kontrol edin. Eski sürüm yorumu silindiyse yorum geçmişinden kurtarılamaz; önceki sürümü ve kurtarılan bilginin kaynağını açıkça belirten yeni mesaj yazın.

## Beklenen sonuç

Yeni içerik güncel dosya sürümü olur; önceki inceleme okunabilir kalır ve özgün `vN` bağlamıyla ilişkisi görünürdür. Yeni geri bildirim güncel sürüme yeni bağlantı kullanabilir.

## İlgili kılavuzlar

- [Dosya konuşmalarındaki bağlantıları öğrenin](/files/comments-and-replies)
- [Sürümleme sonrası aynı diziyi açın](/files/comments-open-file-thread)
