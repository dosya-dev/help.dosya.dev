---
{
  "articleId": "hc-n8n-upload-file-node",
  "locale": "tr",
  "revision": 1,
  "title": "n8n iş akışından dosya yükleyin",
  "summary": "File → Upload için ikili girdi, tam erişimli anahtar ve çalışma alanı ayarlayın. Dönen dosya üstverisini, çok parçalı aktarımları, denemeleri ve sürümleri doğrulayın.",
  "category": "integrations",
  "articleSlug": "n8n-upload-file-node",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Kaynaklar 2026-10-14 tarihinde incelendi. Üretim hesabında işlem veya yerel istemci kurulumu yapılmadı. Ürün bilgileri apps/n8n/package.json; apps/n8n/credentials/DosyaApi.credentials.ts; apps/n8n/nodes/Dosya/Dosya.node.ts; apps/n8n/nodes/Dosya/actions.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/nodes/Dosya/methods.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/access/rest-scope.ts; apps/n8n/test/actions.test.mts; apps/n8n/test/transport.test.mts; apps/n8n/test/package.test.mts kaynaklarına göre kontrol edildi. Harici istemci adımları https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httpRequest/; https://docs.n8n.io/integrations/community-nodes/installation/gui-install/; https://docs.n8n.io/code/expressions/ kaynaklarıyla karşılaştırıldı. Açık/koyu süreç şemaları, yakalanmış arayüz değil belgelenmiş denetim ve sonuçları gösterir.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n bulut depolamaya dosya yükleme",
    "Input Data Field Name alanı",
    "n8n ikili veri",
    "n8n çok parçalı yükleme",
    "No workspace selected hatası"
  ],
  "sourceRevision": 6,
  "sourceHash": "8f74960593fb848ec08c600341491f0e5ae43a27bac4a59ab8a0d346eb8f8050"
}
---
**dosya.dev** n8n düğümü, önceki iş akışı adımından gelen ikili dosyayı seçilen dosya.dev çalışma alanına yükler. **Resource → File** ve **Operation → Upload** seçin. JSON alanındaki URL, bu işlemin beklediği ikili girdi değildir.

## Düğümü ve erişim bilgisini kurun

Kendi sunucunuzda barındırdığınız n8n örneğinde Owner/Admin, **Settings → Community Nodes → Install** açıp **n8n-nodes-dosya** yazabilir, topluluk kodu onayını inceleyebilir ve **Install** seçebilir. Örneğiniz topluluk paketlerine izin vermelidir. Güncel paket sürümü **0.1.1**. Node.js **20.15 veya üstü** gerekir. Düğüm yoksa başka bir düğümde hedef alanı aramak yerine paket kurulumunu ve n8n yöneticinizin politikasını kontrol edin.

**dosya.dev API** türünde erişim bilgisi oluşturun. Tek gizli alan **API Key** alanıdır. dosya.dev üzerinde **Profil → API anahtarları** bölümünde **Tam erişim** kapsamlı, **REST API** açık ve klasör sınırı olmayan anahtar oluşturun. Anahtarı akışın kullandığı tek çalışma alanıyla sınırlayabilirsiniz. Gösterilen ön eki değil, gizli değerin tamamını girin. Erişim bilgisi denemesi, salt okunur anahtarı **This key is read-only. Uploads, folders and share links need a key with Full access scope.** mesajıyla reddeder. Yalnızca yükleme anahtarları, bu düğümün kullandığı hesap/listeleme işlemlerini geçemez.

Anahtar sahibinin çalışma alanı rolü yüklemeye izin vermeli, seçilen hedef üyenin klasör sınırları içinde olmalıdır. Tam erişim, yönetici rolü değil erişim bilgisi kapsamıdır. Anahtar süresi, izin verilen adresler/saatler, depolama kotası, dosya türü ilkesi ve belirlenmiş boyut ve aktarım sınırları geçerlidir. Düğüm bunları aşamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" alt="n8n ikili yükleme süreci: HTTP Request data döndürür, dosya.dev File Upload klasörü hedefler, çıktı id, size ve version içerir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İkili özellik adı, önceki düğümün Binary sekmesinden gelir. Yüklenen dosyanın File Name değerinden ayrıdır. <a class="workflow-map-full" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: küçük dosya için akış kurun

1. Elle tetikleyici ve **HTTP Request** düğümü ekleyin. Kontrolünüzdeki küçük örnek dosyanın doğrudan HTTPS URL’si için **GET** kullanın. **Options → Response** altında **Response Format → File** ve **Put Output in Field → data** ayarlayın. Düğümü çalıştırıp çıktının **Binary** sekmesini açın. `data` alanının beklenen veriyi, dosya adını ve türünü tuttuğunu doğrulayın. Örnek URL’ye gizli bilgi koymayın.
2. **dosya.dev** düğümü bağlayıp kayıtlı **dosya.dev API** erişim bilgisini seçin. **Resource → File** ve **Operation → Upload** ayarlayın.
3. **Workspace** için **From List** veya **By ID** (`ws_…`) kullanın. **Folder** için hedefi seçin. Üst düzey için boş bırakın veya **workspace root** seçin. Klasör kimlikleri `fld_` ile başlar. Klasörle sınırlı üye, köke erişebildiğini varsaymak yerine yazma izni olan klasörü seçmelidir.
4. **Input Data Field Name** için `data` girin. Önceki düğüm `attachment_0` veya başka ad kullanıyorsa Binary sekmesindeki özelliğin tam adını girin. Bu alan adı, dosya adı veya URL döndüren JSON ifadesi değildir.
5. **File Name** için uzantısıyla birlikte benzersiz deneme adı girin. Örnek: `n8n-proof-20261014.txt`. Boş bırakırsanız gelen ad korunur. Gelen ad yoksa `file` kullanılır. Girdiğiniz adda uzantı yoksa ikili dosyanın uzantısı, mevcutsa eklenir.
6. dosya.dev düğümünü bir kez çalıştırın. Zamanlanmış veya olayla çalışan akışları açmadan önce dönen `id`, `name`, `size`, `workspace_id` ve `folder_id` değerlerini hedefle karşılaştırın.

Değişken dosya adları için, gelen JSON gerçekten `outputName` içeriyorsa **File Name** alanını `{{ $json.outputName }}` gibi bir ifadeye geçirin. Çalışma alanı/klasör seçicileri önceki adımlardan eşlenen **By ID** değerlerini destekler. Düğüm parametreleri gelen her öğe için çözülür. Boş ifade hedef seçmez. Resource ve Operation, veri ifadeleri değil sabit seçeneklerdir.

## Sonucu doğrulayın

Seçilen çalışma alanı ve klasörde dosya.dev **Dosyalar** bölümünü açın. Benzersiz deneme adını, boyutu ve içeriği doğrulayın. Yükleme çıktısı, yüklenen veri veya herkese açık paylaşım URL’si değil JSON üstverisidir. `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` ve `upload_method` içerir. Köke yüklemede `folder_id: null` bulunur.

Yeni ad dosya oluşturur. Aynı klasörde görünür olan mevcut dosya adı, o dosyanın yeni sürümünü oluşturur. `is_new_version`, dönen sürümün 1’den büyük olup olmadığını gösterir. Farklı deneme adı seçmek, kurulum kontrolünün mevcut dosyanın güncel içeriğini değiştirmesini önler. Yükleme, alıcılar için paylaşım bağlantısı oluşturmaz. Yalnızca paylaşmak istediğinizde bilinçli bir **Share Link → Create** adımı kullanın.

## Boyut, süre ve tekrar çalıştırma

**52.428.800 bayta (50 MiB)** kadar dosyalar tek istek kullanır. Daha büyük ikili dosyalar, dosya.dev yanıtına göre boyutlandırılan ardışık parçalarla çok parçalı oturum kullanır. n8n’de saklanan ikili dosyalar, çok parçalı yüklemede veri akışı olarak okunur. Satır içi base64 veri zaten bellektedir. Böylece tek istek sınırı kalkar. Plan, çalışma alanı/anahtar sınırları ve n8n sunucu kapasitesi yine de yüklemeyi sınırlar.

Yükleme/parça/tamamlama istekleri istek başına **10 dakika** süre tanır. Olağan API isteklerinde süre **60 saniyedir**. Güvenle yinelenebilen geçici istekler en fazla **3 kez** denenir. **30 saniyeyi** aşan istek sınırı beklemeleri, düğümü süresiz bekletmek yerine akışın ele alması için bildirilir. Daha uzun süreler için Wait düğümü veya bilinçli yeniden deneme ilkesi kullanın.

Tek istekli yükleme, çalıştırma, düğüm, öğe, hedef, dosya adı ve içerikten yinelenmeyi önleme anahtarı türetir. Aynı yüklemeyi yeniden denemek, `deduplicated: true` ile kayıtlı sonucu döndürebilir. Yeni akış çalıştırmasının anahtarı farklıdır. Bu nedenle aynı ad yeni sürüm oluşturabilir. Çok parçalı yükleme parçaları güvenle yeniden denenebilir. Sonucu belirsiz başlatma veya tamamlama isteği otomatik olarak yeniden gönderilmez. Hata durumunda düğüm açık çok parçalı oturumu iptal etmeye çalışır. Zaman aşımına uğrayan çalıştırmayı tekrarlamadan dosya.dev’i inceleyin. Zaman aşımının dosyanın kaydedilmediği anlamına geldiğini varsaymayın.

## Hatalı alanı veya yanıtı düzeltin

| Hata | İşlem |
| --- | --- |
| **No workspace selected** | Workspace seçin veya eşlenen kimliği düzeltin. **Workspace IDs start with ws_**, elle girilen geçersiz kimlikleri belirtir. |
| İkili girdi yok | Dosyayı üreten önceki adımı çalıştırıp Binary sekmesini inceleyin. Özellik adını Input Data Field Name alanına kopyalayın. Yalnızca JSON içeren öğeler yüklenemez. |
| **dosya.dev did not accept the API key** | Erişim bilgisindeki yanlış yazılmış, süresi dolmuş veya geçersiz kılınmış anahtarı değiştirin. |
| **anchored at a folder** içeren 403 | API açık, klasör sınırı olmayan anahtar kullanın. Klasör sınırları bu REST düğümünde değil WebDAV/S3 üzerinden çalışır. |
| Diğer 403 veya görünmeyen hedef | Anahtarın çalışma alanı sınırını, üye rolünü ve klasör erişimini kontrol edin. Süresi dolan izin, File Name değişince düzelmez. |
| 413 | Planın, çalışma alanının veya anahtarın fiili dosya boyutu sınırını kontrol edin. Çok parçalı yükleme bu sınırı aşamaz. |
| Depolama sınırı engeli | İlgili depolama alanını boşaltın veya çalışma alanı yöneticisinden sınırını yükseltmesini isteyin. Çalışma alanı sınırı her zaman plan yükseltmeyle çözülmez. |
| **dosya.dev did not open a multi-part upload** | Hizmet durumunu kontrol edip yeniden deneyin. Sorun sürerse destek için çalıştırma ayrıntılarını saklayın. |
| 429 | Gösterilen süreye uyun, eşzamanlı akış sayısını azaltın veya gruplar arasına Wait ekleyin. |

## Beklenen sonuç

Her başarılı girdi öğesi, doğru hedefin dosya üstverisini üretir ve özgün ikili dosyayla karşılaştırılabilir. n8n erişim bilgisinin bağlantısını kesmek veya anahtarını geçersiz kılmak gelecekteki API kullanımını durdurur. Önceki çalıştırmalarda oluşan sürümler dahil yüklenmiş dosyalar dosya.dev üzerinde kalır.

## İlgili rehberler

- [dosya.dev hesabınızı n8n’e bağlayın](/integrations/n8n-connect)
- [n8n iş akışı oluşturun](/integrations/n8n-workflow)
