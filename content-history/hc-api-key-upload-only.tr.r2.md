---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "tr",
  "revision": 2,
  "title": "Yalnızca yükleme için dosya.dev API anahtarı oluşturun",
  "summary": "Yalnızca yükleme REST anahtarıyla listeleme izni olmadan dosya aktarımını başlatıp tamamlayın. Yanıtla veya ayrı güvenilir görünümle sonucu doğrulayın.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/create-only.ts ve apps/api/src/pages/api/upload/init.create-only.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: aynı adlı yüklemenin reddi canlıdadır. Bu revizyon için örnekler canlı hizmette çalıştırılmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-backup"
  ],
  "keywords": [
    "yalnızca yükleme API anahtarı",
    "API anahtarı işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "7d549988f2ebec5acea0718b4959210b0ef977afc754564b5cd4fa74e6d12508"
}
---
**Yalnızca yükleme** REST erişim bilgisi klasör oluşturabilir. Durum isteği dahil yükleme işlemini yürütebilir. Sonrasında aynı anahtarla dosyayı listeleyemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Dört panelde Yalnızca yükleme REST anahtarı oluşturulur. Benzersiz adlı aktarım başlatılır. Tamamlama yanıtı saklanır. GET files isteğinin reddedildiği doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde Yalnızca yükleme REST anahtarı oluşturulur. Benzersiz adlı aktarım başlatılır. Tamamlama yanıtı saklanır. GET files isteğinin reddedildiği doğrulanır. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Uyumlu ayarlar

İzin kartında **Yeni dosya ekler. Mevcut dosyaları okuyamaz veya silemez.** yazar. **REST API** protokolünü seçin. Mümkünse çalışma alanıyla sınırlayın. Kök klasör seçmek REST erişimini tümüyle engeller. Hedefi bunun yerine her yükleme başlatma gövdesinde `folder_id` ile seçin.

Normal REST yüklemesi çalışma alanı rolünde hem `upload_files` hem `access_upload` gerektirir. Yalnız SFTP `access_upload` denetimini atlar. O ağ geçidini `access_sftp` yönetir. Hedef klasör oluşturmak ayrıca `create_folders` gerektirir.

## Adımlar

1. **Profil → API anahtarları** açıp **Yeni API anahtarı** seçin. Veri alma işini adlandırıp **Yalnızca yükleme** seçin.
2. **Kısıtlamalar ve geçerlilik süresi** altında **REST API** etkinleştirin. Hedef çalışma alanıyla sınırlayın. Kök klasör seçmeyin.
3. Bir kez gösterilen gizli anahtarı oluşturun. `POST /api/upload/init` ve hedef `folder_id` ile küçük, benzersiz adlı bir deneme başlatın.
4. Baytları dönen tek PUT veya çok parçalı URL adresleriyle gönderin. Tamamlama yanıtındaki `file.id` ve gerçek `size_bytes` değerlerini saklayın.
5. Yükleme anahtarıyla `GET /api/files?workspace_id=wks_…` deneyin. Liste yerine kapsam reddi dönmesini doğrulayın.
6. Yeni dosyayı tamamlama yanıtından, dosya.dev arayüzünden veya ayrı güvenilir okuma anahtarından doğrulayın. Geçici deneme anahtarıysa sonra geçersiz kılın.

## İzinli ve reddedilen işlemler

`/api/upload` ön ekinin tamamı, GET durum yolu dahil yazma işlemi sayılır. Böylece oturumu oluşturan anahtar onu sürdürebilir. `POST /api/folders` de yazma işlemidir. Normal okumalar, taşıma, silme ve yönetim değişiklikleri Yalnızca yükleme kapsamı dışındadır.

Reddedilen listeleme `This credential's scope is 'upload' and cannot perform GET /api/files` döndürür. Protokol, çalışma alanı bağı, rol, boyut, kota, uzantı, kilit ve eşzamanlılık kuralları yüklemeyi daha önce kendi mesajlarıyla reddedebilir.

Yalnızca yükleme anahtarı, zaten var olan bir dosyayı hiçbir zaman değiştirmez. Hedef klasörde aynı adlı canlı bir dosya varsa ya da istek mevcut bir dosya kimliğini belirtiyorsa yükleme, hiçbir bayt saklanmadan reddedilir: `This API key can only upload new files; it cannot replace an existing file.` Çöp kutusundaki aynı adlı dosya yüklemeyi engellemez. Yeni dosya onun yanında oluşturulur. İş değişen dosyaları yeni sürüm olarak yeniden göndermeliyse bunun yerine [Yedekleme anahtarı](/developers/api-key-backup) kullanın. Yüklenen bir dosyayı sonra kaldırmak normal çöp kutusu akışını gerektirir.

## Beklenen sonuç

Yükleme yanıtı saklanan dosyayı tanımlar. Hedef ayrı bir görünümden doğrulanır. Aynı anahtar çalışma alanı dosyalarını listelemeyi deneyince 403 alır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Yalnızca yükleme API anahtarı başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Yalnızca yükleme için dosya.dev API anahtarı oluşturun” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
- [Yedekleme API anahtarı oluşturun](/developers/api-key-backup)
