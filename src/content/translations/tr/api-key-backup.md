---
{
  "articleId": "hc-api-key-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Yedekleme API anahtarı oluşturun",
  "summary": "Gözetimsiz yedeklemeler için Yedekleme anahtarı oluşturun. Bu anahtar okur, yükler ve yeni sürüm ekler. Silme, yeniden adlandırma, taşıma veya paylaşma istekleri reddedilir.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts ve apps/api/migrations/0553_api_key_backup_scope.sql üzerinden yerel inceleme yapıldı. Üretim durumu: Yedekleme izni canlıdadır. Bu revizyon için örnekler canlı hizmette çalıştırılmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "yedekleme API anahtarı",
    "API anahtarı yedekleme izni",
    "yalnızca ekleme yapan anahtar",
    "gözetimsiz yedekleme",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
**Yedekleme** anahtarı, kimse başında beklemeden çalışan işler içindir: gece çalışan bir `dosya sync`, bir NAS görevi veya kendi betiğiniz. Dosyaları okuyabilir, yükleyebilir ve dosyalara yeni sürüm ekleyebilir. Böylece iş değişen dosyaları gönderip kendi sonucunu kontrol edebilir. Hiçbir şeyi silemez, çöp kutusuna taşıyamaz, yeniden adlandıramaz, taşıyamaz, kopyalayamaz veya paylaşamaz. Bu sayede bozulan ya da çalınan bir iş anahtarı, saklanan verileri silemez veya dışarı sızdıramaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Dört panelde anahtar formunda Yedekleme seçilir. Anahtar yedekleme çalışma alanıyla sınırlanır. Bir yükleme ve bir listeleme çalıştırılır. Silme isteğinin reddedildiği doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema Yedekleme seçimini, anahtarı sınırlamayı, işin yükleyip okuyabildiğini ve silemediğini kanıtlamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yedekleme ne zaman seçilir

Anahtar formundaki kartta **Okur, yükler ve yeni sürüm ekler. Silemez, yeniden adlandıramaz, taşıyamaz veya paylaşamaz.** yazar. Yanındaki seçeneklerle karşılaştırın:

- **Yalnızca yükleme** yeni dosya ekler ama hiçbir şeyi listeleyemez. Canlı bir dosyanın yerine geçecek yüklemeyi de reddeder. Bu anahtarı kullanan iş, zaten var olan dosyaları atlayamaz ve sonucunu kontrol edemez.
- **Yedekleme** listeleyip indirebilir, yeni dosya yükleyebilir, değişen dosyayı yeni sürüm olarak yeniden yükleyebilir ve klasör oluşturabilir. `dosya sync` yolları ve `dosya upload --skip-existing` bu anahtarla çalışır.
- **Tam erişim** ayrıca silebilir, yeniden adlandırabilir, taşıyabilir ve paylaşabilir. Bunu zamanlanmış kopyalama işlerine değil, dosyaları yöneten kişilere ve araçlara ayırın.

## Adımlar

1. **Profil → API anahtarları** açıp **Yeni API anahtarı** seçin. Anahtara işin ve çalıştığı makinenin adını verin, örneğin `nas-nightly-backup`.
2. **Hangi işlemleri yapabilir?** altında **Yedekleme** seçin. Form **Tam erişim** ile açılır. Seçili kartın Yedekleme olduğunu kontrol edin.
3. **Kısıtlamalar ve geçerlilik süresi** açın. Yedeklemenin yazdığı çalışma alanını sabitleyin. Yalnızca işin kullandığı protokollere izin verin. Makinenin sabit adresi varsa izin verilen IP listesi ekleyin.
4. **Anahtar oluştur** seçin. Gizli anahtarı gösterilirken kopyalayın. İşin okuyacağı yerde saklayın, örneğin o makinede `dosya auth login` ile ya da işin gizli bilgi deposunda.
5. Anahtarla gerçek bir yükleme yapın. Ardından aynı anahtarla hedef klasörü listeleyin. Yeni dosyanın beklenen boyutla göründüğünü doğrulayın.
6. Deneme dosyası üzerinde `DELETE /api/files/<test-file-id>` gibi zararsız bir kaldırma isteği deneyin. `This credential's scope is 'backup' and cannot perform DELETE …` reddini bekleyin. Sonra deneme dosyasını kendi hesabınızla silin.

## Anahtarın yapabildikleri ve yapamadıkları

REST üzerinde Yedekleme anahtarı tüm okuma yollarını, tüm `/api/upload/*` yollarını, `POST /api/folders` isteğini ve `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` ile `/api/sync/chunks/*` senkronizasyon yollarını çağırabilir. WebDAV ve S3 üzerinde nesne okuyup yazabilir. Mevcut bir yola yazmak yeni sürüm oluşturur. SFTP, REST kurallarını izler.

Şu işlemler reddedilir: silme ve çöp kutusuna taşıma, çöp kutusunu boşaltma, eski bir sürümü geçerli sürümün yerine geri yükleme, yeniden adlandırma, taşıma ve kopyalama (WebDAV MOVE ve COPY ile S3 CopyObject dahil), dosya kilitleme veya gizleme, paylaşım bağlantıları, üyeler, roller, davetler, çalışma alanı ayarları, faturalandırma ve API anahtarı yönetimi. dosya.dev'e sonradan eklenen bir yol, sınıflandırılana kadar Tam erişim işlemi sayılır. Böylece yeni bir özellik Yedekleme anahtarının erişimini fark edilmeden genişletmez.

## Sürüm geçmişi

Değişen bir dosya her yeniden yüklendiğinde önceki baytlar dosyanın sürüm geçmişinde kalır. Her çalışma alanı dosya başına sınırlı sayıda sürüm saklar. Aynı dosyayı defalarca yeniden yükleyen bir iş, en eski sürümü zamanla geçmişin dışına iter. Yedekleme anahtarı sürüm geri yükleyemez. Eski sürümü dosyanın geçmişinden kendi hesabınızla geri yükleyin.

## Beklenen sonuç

İş yeni anahtarla yükleme ve listeleme yapar. Bilerek gönderilen silme isteği kapsam mesajıyla reddedilir. Bu erişim bilgisiyle çalışma alanındaki hiçbir şey kaldırılamaz veya paylaşılamaz.

## Sorun giderme

**`This credential's scope is 'backup' and cannot perform …`.** İş, yedeklemenin ihtiyaç duymadığı bir işlemi denedi. Örneğin yerelde silinen dosyaları uzakta da kaldırmaya çalıştı. dosya.dev üzerinde hiçbir zaman silme yapmayan `push-safe` gibi bir senkronizasyon modu kullanın ya da bu adımı Tam erişim anahtarı olan bir kişiye bırakın.

**Aynı adlı yükleme yeni dosya yerine yeni sürüm oluşturdu.** Yedekleme anahtarı böyle davranır. Her yüklemenin ayrı bir dosya oluşturması gerekiyorsa Yalnızca yükleme anahtarı kullanın.

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
- [dosya.dev CLI ile klasör yedekleyin](/developers/cli-backup-folder)
