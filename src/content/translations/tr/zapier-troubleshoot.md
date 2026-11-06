---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Zapier otomasyonu sorunlarını giderin",
  "summary": "Başarısız Zap akışını davetten bağlantıya, anahtar kısıtlamalarına, aboneliğe, örnek veriye, alan eşlemeye, yüklemeye ve tekrara kadar izleyin.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/zapier.tsx; apps/web/src/lib/integrations.ts; apps/zapier/src/authentication.js; apps/zapier/src/middleware.js; apps/zapier/src/lib/hooks.js; apps/zapier/src/lib/file-row.js; apps/zapier/src/triggers/new-file.js; apps/zapier/src/triggers/new-file-in-folder.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/creates/create-share-link.js üzerinde kaynak incelemesi yapıldı. Canlı Zap yayımlanmadı veya tekrarlanmadı. Yalnızca yerel kod tabanı kanıtı kullanıldı. Üretime istek yapılmadı.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "dosya.dev Zapier hatası",
    "Zapier kimlik doğrulama hatası",
    "Zapier New File tetiklenmiyor",
    "Zapier Upload File zaman aşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Zap geçmişinde başarısız çalışmayı açıp beklenen çıktıyı üretmeyen ilk dosya.dev adımını bulun. Zamanını, bağlı hesap etiketini, girdi alanlarını, durumu ve gizli verileri ayıklanmış yanıtı not edin. Eksik tetikleyici, başarısız işlem ve yanlış eşlemeyle tamamlanan işlem farklı düzeltmeler gerektirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Zapier tanılama: özel uygulama daveti ve bağlantı, ilk başarısız görev, kapsam veya eşleme düzeltmesi ve yayımlama öncesi örnek testi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zap geçmişinde dosya.dev hiç tetiklenmedi mi, kimlik doğrulamayı reddetti mi, yanlış eşlenen değer mi aldı, belirsiz zaman aşımından önce tamamladı mı belirleyin. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

dosya.dev şu anda özel bir Zapier uygulamasıdır. Zap’in sahibi olan Zapier hesabında oturum açın. dosya.dev **Entegrasyonlar → Zapier** sayfasında **Zapier davetini aç** seçeneğini seçip aynı hesapla kabul edin. Herkese açık uygulama dizininde özel entegrasyon bulunmaz. Kuruluş, özel uygulamalar için yönetici onayı isteyebilir.

Bağlı hesap, **Profil → API anahtarları** bölümünden alınan tam `dos_…` API anahtarını kullanır. **Tam erişim** olmalı, **REST API** izni vermeli ve klasöre bağlı olmamalıdır. Tek alana sabitleme desteklenir. Zapier hesap etiketi, anahtar sahibinin e-postasıdır. Değişiklikten önce etiketi karşılaştırın.

Dönen mesajı kullanın:

- 401, Zapier içinde kimlik doğrulamanın yenilenmesini gerektirir. Süresi dolmuş, iptal edilmiş veya yanlış anahtarı değiştirip bağlantıyı yeniden deneyin.
- **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** mesajı, Salt okunur veya Yalnızca yükleme anahtarının tetikleyici aboneliğini oluşturamadığını belirtir.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** mesajı uyumsuz WebDAV/S3 türü kök klasör kısıtlamasını belirtir.
- Başka mesajla gelen 403; protokol kısıtlaması, alan sabitlemesi, etkin saatler, IP ilkesi, üyelik veya rolden kaynaklanabilir. Sürekli yeniden bağlanmak yerine belirtilen sınırı düzeltin.
- 429, Zapier sıklık sınırı hatası olarak gösterilir. Yanıtın `Retry-After` değerini veya 60 saniyeyi kullanır. Birkaç çalışmayı tekrarlamak yerine bekleyin.

Zap kullanılabilir kalmalıysa eski anahtarı iptal etmeden önce özel yenisini oluşturun. Zapier bağlantısını kaldırmak veya anahtarı iptal etmek gelecekteki istekleri durdurur. Oluşturulmuş dosyaları veya paylaşım bağlantılarını silmez.

## New File tetiklenmiyorsa

Zap açılınca dosya.dev o Zap ve olay için tek web kancası adresi oluşturur. Abone olmak için Tam erişim ile çalışma alanında **manage_settings** gerekir. Bu nedenle bağlantı testi başarılı olsa bile tetikleyici açılırken adres sınırı veya rol reddi görülebilir.

Tetikleyicinin **Workspace** değerini doğrulayın. **New File in Folder** için **Folder** değerini de doğrulayın. Boş bırakılırsa yalnızca alan kökü izlenir. Ardından gerçekten yeni, benzersiz adlı dosya yükleyip dosya.dev yüklemesinin bitmesini bekleyin.

`New File` ve `New File in Folder`, üzerine yazmayı veya yeni sürümü (`is_new_version: true`) bilerek yok sayar. Mevcut yola tekrar yüklemek geçerli tetikleyici testi değildir. Örnek yükleme, önceden var olan güncel dosyaları döndürebilir. Yayımlama eski örnekleri tekrar işlemez.

**Test trigger** yararlı kayıt döndürmezse seçili kapsamda zararsız yeni dosya oluşturup yeniden örnek isteyin. Alan genelinde örnekleme, kökü ve en fazla 12 klasörü sorgulayarak en fazla 25 güncel dosya toplar. Bu yüzden canlı olaylar çalışsa bile eski öğe görünmeyebilir.

## İşlem yanlış öğeyi hedefliyorsa

Başarısız adımın **Data in** bölümünü inceleyin. Görünen ad yerine tetikleyici veya arama çıktısından **File ID** (`file_id`/`id`) veya **Folder ID** değerini eşleyin. Adlar klasörler arasında yinelenebilir. Kök öğesinde null Folder ID gerçek konumu belirtir, eksik veri değildir.

**Create Share Link** için **Share a → File** veya **Folder** seçip ilgili kimliği eşleyin. **Choose a file to share.** veya **Choose a folder to share.** gerekli eşlenen kimliğin boş olduğunu belirtir. İşlem testi gerçek, herkese açık bağlantı oluşturur. Hedefini ve geçerliliğini dosya.dev içinde doğrulayıp istenmeyen deneme bağlantısını iptal edin. İsteğe bağlı **Access code** alıcıları korur. dosya.dev hesap parolası değildir.

## Upload File hata veriyor veya zaman aşımına uğruyorsa

**File**, Zapier dosya nesnesi veya doğrudan indirilebilir URL olmalıdır. Önizleme veya oturum açma sayfası HTTP 200 döndürüp HTML olarak yüklenebilir. Kaydedilen baytları doğrulayın. **File name** değerini açıkça verin. Boşsa güncel varsayılan ad `upload` olur.

**Upload File** en fazla 52.428.800 bayt (50 MiB) kabul eder. Zapier işlemi için 30 saniye sınırı vardır. Tam sonucu kullanın:

| Hata | Düzeltme |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Kaynak dosya başvurusunu yenileyin veya erişimine izin verin. dosya.dev erişim bilgileri üçüncü taraf sunucuya gönderilmez. |
| **This file is larger than 50 MB…** | Herkese açık HTTPS kaynakla **Upload File From URL** kullanın. dosya.dev içe aktarmayı eşzamansız yapar. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Tekrarlamadan önce hedef klasörü ve Zap geçmişini kontrol edin. İlk yükleme kaydedilmiş olabilir. |
| Dosya web sayfası olarak kaydedildi | Tarayıcı önizleme veya oturum açma URL’si yerine doğrudan indirme çıktısı kullanıp yeni deneme adı verin. |
| Depolama, uzantı veya izin reddi | Gerçek alan, anahtar veya rol ilkesini düzeltip küçük öğeyle yeniden deneyin. |

Aynı Zap çalışması Upload File için sabit tekrarlı istek anahtarı üretir. O çalışmayı yeniden denemek kayıtlı sonucu geri alabilir. Yeni çalışma farklı kimliktir. Aynı klasörde aynı görünen adı yüklemek dosya.dev sürümü oluşturur. Ayrı dosyalar isteniyorsa olaya özel ad kullanın.

**Upload File From URL**, dosya.dev Zapier dönüş çağrısını yapana kadar duraklar. Başarısız dönüş **dosya could not import that file: …** olarak görünür. İş kimliğini ve hata kodunu not edin. Zapier örnek alanları yüklerken test etmek, uzun indirme başlatmadan örnek çıktı döndürür. Yayımlanmış veya canlı bir çalışmayı ayrıca doğrulayın.

## Yinelenen etkiler olmadan yeniden çalıştırın

Görevi tekrarlamadan önce dosya.dev içinde dönen File ID, Share ID, istek kimliği veya tam olaya özel adla arayın. Beklenen kaynak varsa Zapier izin veriyorsa başarısız sonraki adımdan devam edin. Oluşturma işlemini yeniden çalıştırmak dosya sürümü, bağlantı, klasör veya istek ekleyebilir.

Düzeltmeden sonra tek dosya.dev adımını hassas bilgi içermeyen bir öğeyle deneyin. Çıktı kimliklerini ve gerçek dosya.dev kaynağını doğrulayın. Ardından Zap’i açıp yeni bir canlı olay tetikleyin. Üretim dosyalarını veya alıcıları etkileyebilecek eşlemeyi düzeltirken kapalı tutun.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Eksik özel uygulama bağlantısını düzeltmek için API anahtarı açıklaması ve Zapier davetini aç düğmesi olan dosya.dev sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier seçicisinde Dosya yoksa güncel davete dönün. Uygulama eklendikten sonra bağlantı ve görev hataları Zapier içinde incelenir. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Çözülemeyen hatalarda özel desteğe Zap adımı adını, işlemi, çalışma zamanını ve saat dilimini, hesap etiketini, alan kimliğini, eşlenen alan adlarını, dönen durum veya hatayı, gizli olmayan kaynak ve iş kimliklerini gönderin. API anahtarlarını, özel paylaşım URL değerlerini, erişim kodlarını, harici imzalı dosya URL değerlerini ve dosya içeriğini ayıklayın.

## Beklenen sonuç

Düzeltilen Zap doğru dosya.dev hesabını ve çalışma alanını kullanır. Tek deneme öğesini işler, Task history ve dosya.dev içinde tek eşleşen sonuç bırakır.

## İlgili kılavuzlar

- [Zapier bağlantısı](/integrations/zapier)
- [Anahtar izni seçme](/developers/api-key-scopes)
- [Anahtarı geçersiz kılma](/developers/revoke-api-key)
