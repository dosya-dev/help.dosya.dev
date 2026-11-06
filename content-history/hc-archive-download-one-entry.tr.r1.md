---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Arşivden indirdiğiniz kaydı doğrulayın",
  "summary": "Uygun arşiv kaydını dizindeki satırından indirin. Erişim ve sıkıştırma engellerini kontrol edin. Arşivi değiştirmeden yerel kopyayı doğrulayın.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts ve apps/web/src/lib/archive-tree.ts üzerinden yerel doğrulama yapıldı. Canlı ortamdaki indirme davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "arşivden tek kayıt indirme",
    "Arşiv inceleme ve çıkarma ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Bir kaydı indirmek o kaydın yerel kopyasını oluşturur. Tüm öğeleri çıkarmaz veya dosya.dev'de saklanan ZIP, ISO ya da IMG dosyasını değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Arşivden kayıt indirme: içeriği açın, dizindeki dosya satırını seçip indirin. Yerel dosya adı temizlenebileceğinden kaydedilen veriyi doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşivden kayıt indirme: **Arşiv içeriği** bölümünü açın, dizindeki dosya satırını seçip **İndir** seçeneğini kullanın. Yerel dosya adı temizlenebileceğinden kaydedilen veriyi doğrulayın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Arşivi klasör yolu üzerinden görüntüleyebilmeniz gerekir. `view_only` durumundaki dosya veya kilitli ya da gizli üst klasör, kayıt isteğini engelleyebilir.
- Store (yöntem 0) veya Deflate (yöntem 8) kullanan ZIP kayıtları uygundur. Parolalı kayıtlar ve desteklenmeyen sıkıştırma yöntemleri bu görüntüleyiciden indirilemez.
- Farklı klasörlerde aynı dosya adına sahip kayıtları ayırmak için kayıt yoluna ve sıkıştırılmamış boyuta bakın.

## Adımlar

1. **Dosyalar** sayfasında arşivi açıp **Arşiv içeriği** bölümünün açılmasını bekleyin.
2. İlgili klasörleri genişletin veya **Kayıtları filtrele** alanına adın bir kısmını yazın. Klasör yerine istediğiniz dosya satırını seçin.
3. Görünen yolu, temizlenmiş adı ve boyutu kontrol edin. Engellenen satırda **Bu kayıt için parola gerekiyor.** veya **Compressed with a method this viewer cannot open (method N)** açıklaması görünür.
4. Kayıt ekranında **İndir** seçeneğini seçin. Yerleşik görüntüleyicisi olmayan biçimlerde alternatif karttaki **Dosyayı indir** seçeneğini kullanın.
5. Tarayıcının dosyayı kaydetmesini bekleyin. İndirme başlığında UTF-8 dosya adı olarak ham yolun son parçası kullanılır. Tarayıcı veya işletim sistemi bu adı dosya.dev'dekinden farklı biçimde temizleyebilir. Bayt boyutunu ve içeriği seçtiğiniz kayıtla karşılaştırın.


### İndirme reddedilirse

**That entry is a folder, not a file.**, sayısal indeksin artık bir klasöre karşılık geldiğini belirtir. Arşivi yeniden açıp dosya seçin. 409 yanıtı şifrelenmiş kaydı, 415 yanıtı desteklenmeyen sıkıştırmayı belirtir. Listelemede 413 yanıtı, arşiv dizininin işleme sınırını aştığını gösterir. Bu durumda tüm arşivi indirip cihazınızda inceleyin.

Arşiv isteklerinde URL'den yol adı alınmaz. Kayıtlar, dizindeki sayısal indeksleriyle belirlenir. Görünen adlardan denetim karakterleri, çift yönlü metin denetimleri ve `.` veya `..` parçaları çıkarılır. Sayısal indeks, özel hazırlanmış bir yolla sunucudaki başka bir kaydın seçilmesini önler. Yerel hedefi tarayıcının ve işletim sisteminin dosya adı kuralları belirler. Ayrı bir klasör seçin ve indirilen verinin güvenilir olduğunu varsaymayın.

## Beklenen sonuç

Tarayıcı, seçilen kaydı arşivdeki ham yolun son parçasından türetilen yanıt adıyla kaydeder. Dosya adının yerel kurallara göre temizlenmesi, diskte görünen adı değiştirebilir. dosya.dev'e dosya veya klasör eklenmez. Saklanan arşiv ve sürümü değişmez. Yerel kopya artık gerekmiyorsa işletim sisteminizden silin.

## İlgili rehberler

- [Dosya çıkarmadan önce arşivi inceleme](/files/archive-preview)
- [Bir arşiv kaydını dosya.dev'e kaydetme](/files/archive-save-entry)
