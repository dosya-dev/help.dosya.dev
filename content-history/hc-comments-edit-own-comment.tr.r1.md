---
{
  "articleId": "hc-comments-edit-own-comment",
  "locale": "tr",
  "revision": 1,
  "title": "Kendi dosya yorumunuzu düzenleyin",
  "summary": "Yazdığınız yorumu düzenleyin, bahsetmeleri koruyun veya değiştirin; kayıt sınırlarını, erişim kontrollerini, hataları ve geri alma olmadığını öğrenin.",
  "category": "files",
  "articleSlug": "comments-edit-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, apps/web/src/pages/comments.tsx, apps/mobile/app/comments.tsx, apps/mobile/src/comments/thread.ts, apps/api/src/pages/api/comments/[id].ts, apps/api/src/lib/comments/gate.ts ve yol birim testlerinden yerel olarak incelendi. Canlı yorum düzenlenmedi.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "kendi yorumunu düzenleme",
    "dosya yorumları ve yanıtları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8f208fadc683beadb101606ab6361e9db4cc3808e09a1521c621734a7881b977"
}
---
Yorumunuzu düzenlemek, kayıtlı metni değiştirir. Görünür sürüm geçmişi oluşturmaz, üst yorumu değiştirmez; zaman veya PDF sayfa bağlantısını taşımaz. Kullanılabilir düzenleyici konuşmayı nereden açtığınıza bağlıdır.

<figure class="help-screenshot"><a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp" alt="Düzenle denetiminden dolu yazma alanına, Kaydet düğmesine ve yenilenmiş düzeltilmiş metne kendi yorumunu düzenleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yalnızca kendi yorumunuzu açın, hazır metni düzeltin ve Kaydet başarılı olduktan sonra yenilenmiş diziyi doğrulayın. <a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Doğru dosya konuşmasını açıp oturumdaki hesabın gönderdiği yorumu bulun.
- **Düzenle** yalnızca yazara görünür. Çalışma alanı sahipleri ve yöneticileri başkasının yorumunu silebilir, düzenleyemez; yazarın da çalışma alanı üyeliği sürmelidir.
- Önce önemli özgün ifadeleri başka yere kopyalayın. Ürün yeni metni saklar; yorum sürümü görüntüleyicisi yoktur.

## Adımlar

1. Konuşmanın açık olduğu düzenleyiciyi kullanın:
   - Ayrı tarayıcı **Yorumlar** sayfasında balonunuzun üzerine gelip **Düzenle** seçin. Düz metin alanı yalnızca metni değiştirir; **Kaydet** veya **İptal** kullanın.
   - Tarayıcı dosya önizleme yorum panelinde yorumunuzun altındaki **Düzenle** seçeneğini kullanın. Mevcut metin ve bahsedilen kişi kimlikleriyle bahsetme destekli alan açılır.
   - Mobilde kendi balonunuzun altındaki **Düzenle** işlemine dokunun. Metin alanı, **İptal** ve **Kaydet** balonun içinde kalır.
2. Hazır metni düzeltin. Baştaki ve sondaki boşlukları silinen kayıt her arayüzde 1–5.000 karakter içermelidir.
3. Yalnızca dosya önizleme panelinde @bahsetmeleri inceleyin. Sayaç 4.500 karakterin üzerinde görünür; kişi seçici kapalıyken Escape iptal eder, Kaydet etkin bahsetme listesini gönderir. En fazla 20 farklı alıcı kabul edilir; yeni bahsedilen kişiler hedefi görebilmelidir.
4. Ayrı Yorumlar sayfasında veya mobilde yalnızca metni kaydedin. Bu istemciler `mention_user_ids` göndermediğinden API, mevcut bahsetmeleri silmeden veya yeniden doğrulamadan korur.
5. Dizinin yeniden yüklenmesini bekleyip görünen metni düzeltmenizle karşılaştırın. Ayrı tarayıcı Yorumlar sayfası ve mobil **(düzenlendi)** işareti gösterir; dosya önizleme paneli bu işareti göstermeden metni yeniler.

API, başkası düzenlerse “You can only edit your own comments”, kimlik yoksa “Comment not found”, metin boşsa “Comment body is required”, sınır aşılırsa “Comment too long (max 5000 characters)” döner. Her düzenleme için yazarlık ve güncel çalışma alanı üyeliği gerekir. Yalnızca önizleme panelinin bahsetme destekli isteği, Dosyalar erişimini, kapsam sınırını, gizlilik durumunu ve üst klasör kilitlerini de yeniden kontrol eder.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Yeniden yükleme sonrası düzeltilen metni yazar ve çevredeki yanıtlarla karşılaştırmaya yarayan dosya yorumu dizisi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yeniden yüklemede yorumun konuşmadaki yeri korunur; yeni kaydedilen metin görünür. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Aynı yorum kimliğinde ve dizi konumunda, baştaki ve sondaki boşlukları silinmiş yeni metin görünür. Oluşturma zamanı, üst yorum ilişkisi ve bağlantı korunur; güncelleme zamanı ve düzenlenme durumu değişir.

Tek tıkla geri alma yoktur. Eski sürümü kurtarmak için yeniden düzenleyip ayrı sakladığınız metni yapıştırın.

## Sorun giderme

**Düzenle yok.** Yorumun yazarının mevcut hesabınız olduğunu doğrulayın. Yöneticilere başkasının sözlerini değiştirme ayrıcalığı verilmez.

**Erişim değişince kaydedilemedi.** Önce çalışma alanı üyeliğinizin sürdüğünü doğrulayın. Bahsetme içeren önizleme düzenlemesi dosya görünürlük kontrollerini de geçmelidir; yalnızca metin düzenleyen arayüzden yeniden denemeden önce geçerli erişimi geri alın veya bahsetme değişikliğini kaldırın.

**Düzeltmeniz alanda kalıyor.** İstek başarılı olmamıştır. Tarayıcı düzenleme kipini, mobil düzenleme metnini hata hâlinde korur; yeniden denemeden önce gösterilen hatayı giderin.

## İlgili kılavuzlar

- [Dosyaya yorum yapın](/files/comments-and-replies)
- [Dosyaları önizleyin](/files/preview-files)
