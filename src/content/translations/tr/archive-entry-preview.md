---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Arşivin içindeki bir dosyayı önizleyin",
  "summary": "ZIP, ISO veya IMG arşivindeki desteklenen dosyayı önizleyin. dosya.dev'deki metin sınırlarını, engellenen sıkıştırmayı ve salt görüntüleme kısıtlarını öğrenin.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts ve apps/api/src/lib/container/refusals.ts üzerinden yerel doğrulama yapıldı. Canlı ortam davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "arşiv kaydı önizleme",
    "arşiv araçları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
Arşiv görüntüleyicisi, desteklenen tek kaydı önce ayrı bir dosya.dev dosyası olarak kaydetmeden açabilir. Bu, içeriği doğrulamaya yarar. İndirme izni vermez veya arşivi değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="İndeksle seçilen dosya satırını ve içeriğin görüntüleme alanında açılmasını gösteren arşiv kaydı önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Seçili kaydı satır adı ve boyutundan belirleyin. Bunları önizleme alanındaki açıklamayla karşılaştırın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Nelerin önizlemesi açılır?

Tarayıcı ve masaüstü arşiv görünümleri görselleri, PDF belgelerini, video, ses ve okunabilir metni açar. Arşiv kaydında metin tanıma yalnızca dosya adını kullanır. Yaygın kaynak kodu, yapılandırma, işaretleme, altyazı ve düz metin uzantıları ile `README` ve `Dockerfile` gibi tanınan uzantısız adlar değerlendirilir. Arşiv görüntüleyicisi bu kontrol için MIME türü sağlamaz.

2 MiB'den büyük metin kayıtları yerleşik gösterim için alınmaz. Kartta **Too large to preview inline (size)** görünür ve **Dosyayı indir** sunulur. Uygun metin kaydının tamamı alınır ancak en fazla 200.000 karakteri gösterilir. Kısaltılırsa **Showing the first 200,000 characters. Download the file to see the rest.** yazısı görünür.

## Adımlar

1. ZIP, ISO veya IMG dosyasını tarayıcıda ya da masaüstü uygulamasında açın.
2. **Arşiv içeriği** listesinde ilerleyin veya ada göre daraltmak için **Kayıtları filtrele** alanına yazın.
3. Boyut gösteren dosya satırını seçin. Klasör satırları açılır veya kapanır, önizleme için seçilmez.
4. Seçili kayıt çubuğundaki adın istediğiniz kayda ait olduğunu doğrulayın. Görsel, medya ve metin alanlarındaki açıklama temizlenmiş dosya adını ve sıkıştırılmamış boyutu içerir.
5. PDF, video veya ses önizlemesinin kendi denetimlerini gerektiğinde kullanın. Desteklenmeyen dosya türlerinde yanıltıcı içerik yerine indirme kartı gösterilir.
6. İnceleme bitince görüntüleyiciyi kapatın. Bu işlem için arşivden çıkarma gerekmez.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Arşivden görsel kaydı seçildiğinde görünmesi gereken içeriği gösteren desteklenen görsel örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Desteklenen görsel doğrudan görüntüleme alanında açılır. Aynı temel ada sahip kayıtlar varsa hangi dosyanın açıldığını arşiv satırı belirler. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim ve hata davranışı

Önizleme isteklerinde dosyayı görüntüleme izni denetlenir. Arşiv veya üst klasör salt görüntüleme modundayken önizleme yine açılabilir. Buna karşılık **İndir** ve **dosya.dev'e kaydet**, daha sıkı denetimleri nedeniyle daha sonra reddedilir. Tam kilitler, gizli içerik ve üyenin izin verilen başlangıç klasörü dışındaki klasörler erişilemez kalır.

Yalnızca STORE ve DEFLATE açılır. Parolalı kayıtlar açılmaz; **Bu kayıt için parola gerekiyor.** görünür. Diğer algoritmalar **This entry uses Deflate64 compression, which is not supported.** gibi bir hata döndürür. Veri boyutu bildirilenden farklıysa dosya.dev, doğrulanmamış veriyi aktarmadan arşivi bozuk kabul eder.

**Bu kayıt açılamadı.**, metin görünümünde alma veya çözümleme hatasını belirtir. Satırı bir kez yeniden seçin. Doğru arşiv sürümünün açık olduğunu doğrulayın. Aynı önizleme açılmıyorsa tüm arşivi indirip güvenilir bir yerel araç kullanmayı deneyin. Kayıt yanıtları özel önbellekte 3.600 saniye kalabilir. Sürüme özel URL'ler farklı sürümlerin kayıtlarının karışmasını önler.

## Beklenen sonuç

Önizleme, seçilen kaydı gösterir; gösteremiyorsa nedenini belirtip yalnızca indirme seçeneği veya ret mesajı sunar. Saklanan arşivin yeni sürümü oluşturulmaz. Bulutta çıkarılmış yeni öğe oluşmaz.

## İlgili rehberler

- [Arşivleri inceleme](/files/archive-preview)
- [Dosyaları önizleme](/files/preview-files)
