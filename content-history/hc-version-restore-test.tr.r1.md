---
{
  "articleId": "hc-version-restore-test",
  "locale": "tr",
  "revision": 1,
  "title": "Önceki sürümü güvenlik kontrolüyle geri yükleyin",
  "summary": "Eski baytları geçmişe eklenen yeni sürüm olarak geri yükleyin. İzinleri, kilitleri ve En yeni’yi kontrol edin; gereken işi saklama sınırlarında koruyun.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts ve apps/api/src/pages/api/files/[id]/versions/restore.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/[id]/versions/restore.ts üzerinden geçmişe ekleyen geri yükleme, apps/api/src/pages/api/internal/files/trim-versions.ts üzerinden süregelen yaş/sayı budaması doğrulandı. Kurtarma vaatleri gerçek saklama koşuluyla sınırlandı. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "sürüm geri yükleme testi",
    "Sürüm geçmişi işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Geri yüklemek geçmişi geri sarmaz veya silmez. dosya.dev eski nesnenin varlığını doğrular; o baytlara işaret eden yeni sürüm oluşturup yeni satırı En yeni olarak işaretler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Eski satırı önizleme, Geri yükle’yi seçme, bildirimi bekleme ve yeni En yeni sürümü doğrulamanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, geçmişi silen geri dönüşü değil yeni sürüm ekleyerek geri yüklemeyi gösterir. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Sürümler** bölümünü açıp aday sürümü önizleyin. Güncel yapmadan numara, boyut, zaman ve içeriğini kaydedin.
2. Geri yüklemeden mevcut En yeni sürümde gereken işi koruyun. Başarı güncel içeriği değiştirir. Eski baytlar yalnızca planın yaş aralığı ve çalışma alanının sürüm sayısı sınırı içinde saklanırken kurtarılabilir.
3. Uygunluğu kontrol edin: `upload_files` gerekir. Dosyanın kendi kilit modu olmamalı, sizden gizlenmemeli, klasör kapsamı dışında kalmamalı veya kilitli WordPress yedeğine ait olmamalıdır.
4. Eski satırda **Geri yükle** seçin. İstek sırasında düğme devre dışıdır. Başarıda **Geri yüklendi — vN sürümüne geri yüklendi.** görünür.
5. Sürümler listesinin yenilenmesini bekleyin. Geri yüklenen baytlar, **En yeni** işaretli yeni numaralı üst satırdadır. Gereken eski satırların kaldığını kontrol edin. Saklama ve sürüm sayısı sınırları geçerlidir.
6. Önizlemeyi açın veya yenileyip dosyayı sınayın. Boyut ve içeriği kaynak sürümle karşılaştırın. Doğrulanmazsa mevcut hâli tutun veya başka bir sürümü yeni sürüm olarak geri yükleyin.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="v3 En yeni satırının altında v2/v1 için Geri yükle denetimleri bulunan Sürümler paneli." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Eski satırdaki Geri yükle, yeni üst sürüm oluşturur. Eski satırın etiketini yerinde En yeni yapmaz. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Tam hata mesajları.** API `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` veya `Version data no longer exists in storage` döndürebilir. Geri yüklemek güncel boyutu ve değiştirilme üstverisini de değiştirir; sürüm geri yüklendi etkinliği/bildirimi oluşturur.

## Beklenen sonuç

Yeni en yüksek sürüm numarası En yeni olur; seçilen eski baytları sunar. Geri yüklemek geçmişi geri sarmak yerine satır ekler. Önceki sürüme yalnızca o sürüm saklanırken dönülebilir.

## İlgili kılavuzlar

- [Sürümler panelini anlayın](/files/version-history)
- [Geri yükleme sonrası dosya ayrıntılarını kontrol edin](/files/file-details)
