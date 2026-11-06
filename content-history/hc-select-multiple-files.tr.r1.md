---
{
  "articleId": "hc-select-multiple-files",
  "locale": "tr",
  "revision": 1,
  "title": "Birden fazla dosyayı güvenle seçin",
  "summary": "Toplu işlem için dosya ve klasör seçin. Sayfa ve kilit sınırlarını öğrenin; taşıma, paylaşma, indirme veya silmeden önce sayıyı doğrulayın.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts ve apps/api/src/pages/api/files/batch-delete.ts içindeki yerel uygulama üzerinden doğrulandı. Canlı toplu işlem yapılmadı.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "birden fazla dosya seçme",
    "toplu dosya işlemleri",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
Tarayıcıdaki Dosyalar sayfasında çoklu seçim dosya ve klasör içerebilir. Rozet iki türü de sayar. Her toplu işlemin kendi izin ve birleşim kuralları vardır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Satır kutuları, vurgulu kartlar, seçim sayısı ve izne bağlı toplu işlemlerle tarayıcıdaki Dosyalar seçim akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kümeyi görünür öğelerden oluşturun, her vurguyu rozetle karşılaştırın. Toplu işlemi yalnızca bundan sonra seçin. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Web Dosyalar sayfasını doğru çalışma alanı, klasör, filtre veya kişisel grupta açın.
- Sil işlemini öğrenirken gözden çıkarılabilir öğeler kullanın. Klasör silme, seçili her klasörün altındaki tüm içeriği kapsar. Seçili Live Photo fotoğrafı eş videosunu da kapsayabilir.
- Tam kilitli dosyayı kilidini açmadan seçemezsiniz. **Tümünü seç**, kilit açma belirteci olmayan kilitli dosyaları atlar; görünür klasörleri yine kapsar.

## Adımlar

1. Liste satırının veya ızgara kartının üzerine gelip kutusunu seçin. Windows/Linux’ta Ctrl-tıklama, macOS’ta Command-tıklama da öğeyi açmak yerine seçimini değiştirir.
2. **N öğe seçildi** rozeti vurgulu dosya ve klasörlerle eşleşene kadar sürdürün.
3. Kümeyi güncel sonuçtaki tüm öğelerle değiştirmek için **Tümünü seç** seçin:
   - Olağan klasör veya grup listesinde görünür her klasör ve varsayılan olarak en fazla 100 dosyalı güncel sayfa seçilir.
   - Fotoğraflar, Videolar veya Belgeler’de henüz görülmemiş sonraki sonuçlar değil, 60 öğelik isteklerle yüklenmiş kitaplık öğeleri seçilir.
4. İstenmeyen öğeyi kutusuna tekrar basarak çıkarın. Tüm dosya ve klasör kümesini kaldırmak için **Temizle** kullanın.
5. Kullanılabilir işlemi inceleyin:
   - **ZIP olarak indir**, indirme izni gerektirir.
   - **Paylaş**, paylaşım bağlantısı izni gerektirir. Tek klasör veya bir ya da daha fazla dosya kabul eder. Karma seçimlerde ve birden fazla klasörde kapalıdır.
   - **Taşı**, rol dosya yükleyebiliyor veya klasör yeniden adlandırabiliyorsa görünür.
   - **Sil**, rolün kendi dosyalarını veya tüm dosyaları silme iznine uyar ve onay açar.
6. Yalnızca rozet, öğe türleri ve hedef veya silme onayı doğruysa gönderin.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Olağan klasör ve grup listelerinde Tümünü seç’in kullandığı görünür sayfa sınırını gösteren Dosyalar genel görünümü." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Sayfalama ve kitaplığın aşamalı yüklenmesi, güncel Tümünü seç işleminin hangi satırlara ulaşabileceğini belirler. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstenen her öğe bir kez vurguludur. Rozet, seçili dosya ve klasör kimliklerinin toplamına eşittir. Toplu işlem gönderilene kadar bulut verisi değişmez.

Seçim görünüme aittir. Farklı sayfaya, klasöre, çalışma alanına, filtreye, gruba, aramaya veya kitaplık sırasına geçmek seçimi temizler. Böylece görünmeyen kimlikler yeni sonuca taşınmaz.

## Sorun giderme

**Kilitli dosya seçilmedi.** Önce dosyayı açıp kilidini açın, sonra seçime dönün. Seçim denetimi açılmamış tam kilitli dosyayı bilerek yok sayar.

**Tümünü seç, çalışma alanındaki her şeyi kapsamadı.** Güncel liste sayfasını veya yüklenmiş kitaplık satırlarını kapsar. Sonraki sayfaya geçin veya daha fazla sonuç yükleyin. Ayrı ve doğrulanmış toplu işlem yapın.

**Sil bildirimi, Silindi’de görünenden fazla öğe söylüyor.** Web, HTTP ile başarılı dönen 20 kimliklik parçayı gönderilen her kimlik silinmiş gibi değerlendirir. Uç noktanın gerçek `deleted` ve `folders_deleted` sayılarını kullanmaz. API; gizli, bulunamayan, zaten silinmiş veya yalnızca kendi dosyalarını silme sınırına takılan dosya satırlarını sessizce dışlayabilir. Seçili klasörü de sahiplik, doğrudan veya üst klasör kilidi, alt ağaç izni, gizli durum veya iç klasör silme hatası nedeniyle atlayabilir. Hem kaynağı hem **Silindi** bölümünü yenileyin. Yeniden denemeden kalan kimlikleri uzlaştırın.

**Farklı sahiplerin seçimi kısmen tamamlandı.** `delete_own_files` izninde başkasının yüklediği dosyalar dışlanır. Gerekli alt öğelerden biri `delete_any_file` gerektiriyorsa klasör atlanır. Kendi kilidi veya kilitli üst klasörü olan seçili görünür dosya ise HTTP parçasının tamamını reddettirir. Kalan satırları sahip veya kilit durumuna göre ayırın. Yalnızca düzeltilmiş seçimi gönderin.

**Başka toplu işlem hata bildiriyor.** Taşıma ve geri yükleme, öğe başına başarı ve hataları sayar. Klasörü yenileyip bildirimi gerçek satırlarla karşılaştırın. Yalnızca kaynakta kalan öğeleri yeniden deneyin.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyıp yeniden adlandırın](/files/move-and-rename)
