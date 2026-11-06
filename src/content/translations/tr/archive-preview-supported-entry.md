---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Desteklenen arşiv kaydını önizleyin",
  "summary": "Uygun arşiv kaydının yolunu, sıkıştırmasını, boyutunu ve görüntüleyici sınırlarını kontrol ederek önizleyin. Buluttaki özgün arşiv değişmez.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts ve apps/api/src/lib/container/refusals.ts üzerinden yerel doğrulama yapıldı. Canlı ortamdaki önizleme davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "desteklenen arşiv kaydı önizleme",
    "Arşiv inceleme ve çıkarma ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosya.dev seçilen kayıtları doğrudan ZIP veya desteklenen disk görüntüsünden önizler. Önizleme tek kaydı okur. Arşivi bulut depolamaya çıkarmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Arşiv kaydını önizleme: uygun Store veya Deflate dosya satırını seçin, yol ve boyutu doğrulayıp ilgili görüntüleyiciyi açın. Kaynak arşiv değişmez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşiv kaydını önizleme: uygun Store veya Deflate dosya satırını seçin. Yolunu ve boyutunu doğrulayıp ilgili görüntüleyiciyi açın. Kaynak arşiv değişmez. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Şifrelenmemiş dosya seçin. ZIP kayıtları Store (0) veya Deflate (8) kullanmalıdır. Diğer sıkıştırma yöntemleri görünür ancak kullanılamaz.
- Kayıt isteği arşivin görüntüleme denetimini devralır. Üst klasör kilitleri ve gizli yollar buna dahildir.
- Görsel, PDF, video, ses ve tanınan metin dosyaları desteklenir. Medya için kullanılabilirlik tarayıcının çözümleme desteğine de bağlıdır.

## Adımlar

1. **Dosyalar** sayfasında arşivi açıp **Arşiv içeriği** bölümünde doğru klasöre kadar genişletin.
2. Yolu ve sıkıştırılmamış boyutu incelemek istediğiniz öğeyle eşleşen dosya satırını seçin.
3. Satırda kilit veya desteklenmeyen sıkıştırma işareti olmadığını kontrol edin. Varsa tüm arşivi indirip güvenilir yerel araç kullanın.
4. Sağdaki görüntüleme alanının açılmasını bekleyin. Görsel, PDF, ses veya video kendi görüntüleyicisinde açılır. Adı tanınan metin dosyaları metin alanında açılır.
5. **İndir** veya **dosya.dev'e kaydet** işlemi yapmadan önce önizlemeyi seçili satırla karşılaştırın.


### Önizleme sınırları ve kurtarma

Yerleşik gösterim için yalnızca 2 MiB veya daha küçük metin alınır. En fazla 200.000 karakter gösterilir ve **Showing the first 200,000 characters. Download the file to see the rest.** yazısı görünür. MIME değeri olmadığından metin, dosya adı veya uzantısıyla tanınır.

Daha büyük uygun kayıtta **Too large to preview inline (size)** ve **Dosyayı indir** görünür. Desteklenmeyen içerik türünde de indirme kartı sunulur. **Bu kayıt açılamadı.**, seçilen kaydın alınamadığını belirtir. İndeksi yenilemek için arşivi yeniden açın. Dosya sürümünü değiştirmediğinizi doğrulayın.

Parola koruması 409 ret yanıtı üretir. Desteklenmeyen sıkıştırma, yöntemi belirten 415 yanıtı döndürür. Bozuk veya değişmiş arşiv, dış dosyası hâlâ mevcut olsa da 422 döndürebilir.

## Beklenen sonuç

Görüntüleme alanı sayısal indeksle seçilen kaydı açar. Temizlenmiş adı ve boyutuyla kaydı tanımlar. Arşiv bayt düzeyinde değişmeden kalır. Daha sonra **dosya.dev'e kaydet** seçmediğiniz sürece bağımsız bir dosya.dev dosyası oluşmaz.

## İlgili rehberler

- [Dosya çıkarmadan önce arşivi inceleme](/files/archive-preview)
- [Arşivden kayıt kaydetme](/files/archive-save-entry)
