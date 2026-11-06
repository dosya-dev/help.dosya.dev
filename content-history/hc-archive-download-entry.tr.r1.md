---
{
  "articleId": "hc-archive-download-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Bir arşiv kaydını indirin",
  "summary": "ZIP, ISO veya IMG arşivinden uygun tek dosyayı indirin. Saklanan arşivi değiştirmeyin ve salt görüntüleme erişim denetimlerine uyun.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts ve apps/api/src/lib/container/refusals.ts üzerinden yerel doğrulama yapıldı. Canlı ortam davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "arşiv kaydı indirme",
    "arşiv araçları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
ZIP veya disk görüntüsünün tamamı gerekmiyorsa tek öğeyi indirin. İşlem, merkezi dizinde seçilen kaydı veri akışı olarak aktarır. dosya.dev'de saklanan arşiv değişmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Dizindeki dosyayı seçmekten kaydedilen yerel kopyayı kontrol etmeye kadar tek arşiv kaydı indirme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam olarak istediğiniz arşiv satırını seçip indirme işlemini kullanın. Arşivin tamamını indirmek yerine oluşan yerel dosyayı doğrulayın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler

- Kayıt, STORE veya DEFLATE ile sıkıştırılmış dosya olmalıdır. Klasörler, şifrelenmiş öğeler ve desteklenmeyen sıkıştırma yöntemleri akışla aktarılamaz.
- Arşiv görüntülenebilir kalmalı ve veri kopyalama denetiminden geçmelidir. Kayıt yolu, rolün `download_files` iznini ayrıca kontrol etmez. Salt görüntüleme işaretli arşivi ve salt görüntüleme, kilit veya gizlilik nedeniyle engellenen üst klasörleri reddeder.
- Tarayıcı, ayarlarındaki indirme konumunu kullanır. Masaüstü uygulaması sistemin kaydetme penceresini açar. Tüm arşivi değil, seçilen kayıt indeksini ister.

## Adımlar

1. **Dosyalar** sayfasından arşivi açıp öğenin bulunduğu klasörü genişletin.
2. Satırı seçin. Görünen dosya adını ve sıkıştırılmamış boyutunu almak istediğiniz dosyayla karşılaştırın.
3. Seçili kayıt başlığında **İndir** seçeneğini seçin. Biçimin yerleşik görüntüleyicisi yoksa alternatif karttaki **Dosyayı indir** seçeneğini kullanın.
4. Masaüstü uygulamasında sistemin kaydetme penceresinden yerel hedefi seçin. Tarayıcıda indirmenin bitmesini bekleyin.
5. Kaydedilen öğeyi uygun bir yerel uygulamayla açın. Kaynak arşivi silmeden veya değiştirmeden önce adını, boyutunu ve içeriğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="İndirilen arşiv kaydının listedeki ad ve görsel içerikle eşleştiğini doğrulamak için seçili görsel içeriği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel dosyasında indirilen öğeyi, kayıt önizlemesi ve arşiv görüntüleyicisindeki ad-boyut açıklamasıyla karşılaştırın. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Ret nedenleri ve kurtarma

İndirme isteği `dl=1` içerir. Arşiv önizleme yolundan geçtikten sonra bu parametre veri kopyalama denetimini çalıştırır. Kendi kilit modu salt görüntüleme olan arşiv, 403 ile **This file is view-only and cannot be downloaded** döndürür. Engellenen üst klasör, 404 ile **Dosya bulunamadı.** olarak gizlenir. İlgili öğenin tam kilidini açın veya bir yöneticiden kilidi, gizli durumu ya da klasör erişimini değiştirmesini isteyin. Aynı URL'yi yeniden açmak bu denetimleri aşmaz.

Diğer sunucu yanıtları hatayı ayırt eder:

- **That entry is a folder, not a file.**, seçilen indeksin klasöre ait olduğunu belirtir.
- **This entry is password-protected.**, dosya.dev'in şifreyi çözemediğini gösterir.
- **This entry uses … compression, which is not supported.**, desteklenmeyen yöntemi belirtir.
- **No such entry in this archive.**, seçilen sürüm ve kayıt indeksi artık eşleşmiyorsa görülebilir.
- **Archive not found in storage.**, üstveri bulunduğunu ancak arşiv verisinin okunamadığını gösterir.

Akış başlamadan önce indirme kullanımı ve aktarım sınırları, kaydın sıkıştırılmamış boyutuna göre hesaplanır. Kullanım, veri çıkışı veya eşzamanlılık sınırı işlemi reddederse süren aktarımın bitmesini bekleyin ya da hesap sınırına ilişkin sorunu giderip yeniden deneyin. Kısmen yazılmış yerel dosya doğrulanmış sonuç değildir. Dosyayı kaldırıp indirmeyi yeniden başlatın.

## Beklenen sonuç

Seçilen arşiv indeksinden tam olarak bir yerel dosya oluşur. İçeriği liste ve önizlemeyle eşleşir. Buluttaki arşiv, sürüm geçmişi ve diğer tüm kayıtlar değişmeden kalır.

## İlgili rehberler

- [Arşivleri inceleme](/files/archive-preview)
- [Dosyaları önizleme](/files/preview-files)
