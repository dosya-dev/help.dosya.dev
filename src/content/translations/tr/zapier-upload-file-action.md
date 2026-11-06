---
{
  "articleId": "hc-zapier-upload-file-action",
  "locale": "tr",
  "revision": 1,
  "title": "Zapier ile dosya.dev içine dosya yükleyin",
  "summary": "İndirilebilir dosya başvurusu, açık ad ve hedefle Upload File kullanın. 50 MiB sınırını, çıktıları, yeniden denemeyi ve güvenli yayımlamayı kontrol edin.",
  "category": "integrations",
  "articleSlug": "zapier-upload-file-action",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Üretim hesabı veya yerel istemci kurulumu yapılmadı. Ürün iddiaları apps/zapier/package.json; apps/zapier/src/authentication.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/http.js; apps/zapier/src/lib/samples.js; apps/zapier/test/creates.upload-file.test.js; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/access/rest-scope.ts; apps/zapier/test/authentication.test.js; apps/zapier/test/connect-help.test.js; apps/web/src/lib/integrations.ts; src/lib/zapier-integration.ts; apps/help/src/content/articles/zapier-connect.md ile karşılaştırıldı. Harici istemci adımları https://help.zapier.com/hc/en-us/articles/8496288813453-Send-files-in-Zap-workflows ve https://docs.zapier.com/integrations/build/troubleshoot-action-timeouts ile karşılaştırıldı. Açık ve koyu işlem şemaları, belgelenen kontrol ve sonuçları gösterir. Arayüz görüntüsü değildir.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key"
  ],
  "keywords": [
    "Zapier ile bulut depolamaya dosya yükleme",
    "Upload File işlemi",
    "Zapier 50 MB yükleme sınırı",
    "Zapier File name alanı",
    "Zapier zaman aşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "02da0f69b1d55735f1d8762ba59b38eeacdd8c8717821f9b00c84fc86d339fbd"
}
---
Zap tetikleyicisinden veya önceki işlemden dosyayı dosya.dev bulut depolamasına kopyalamak için **dosya** uygulamasında **Upload File** kullanın. **File**, Zapier dosya başvurusu veya indirilebilir URL değeridir. n8n ikili verisi ya da base64 metni değildir.

## Özel uygulama davetini kabul edip hesabı bağlayın

dosya.dev şu anda özel Zapier uygulamasıdır. Zapier herkese açık uygulama aramasında görünmez. Akışın sahibi olacak Zapier hesabında oturum açın. dosya.dev web uygulamasında **Entegrasyonlar → Zapier** bölümünü açıp **Zapier davetini aç** seçeneğini seçin. Daveti aynı Zapier hesabıyla kabul edin. Kuruluşunuz özel uygulamaları kısıtlıyorsa Zap oluşturmadan önce yöneticisinden Dosya onayı isteyin. Adım seçicisinde Dosya yoksa kurulum sayfasına dönün. Daveti Zapier içinde açık olan hesabın kabul ettiğini doğrulayın.

Zap düzenleyicisine dönüp **dosya → Upload File** ekleyin ve **dosya API key** ile bağlayın. Anahtarı [Profil → API anahtarları](https://app.dosya.dev/profile/api) bölümünde oluşturun. **Tam erişim** seçeneğini seçin, **REST API** iznini açın, kök klasör kısıtlamasını boş bırakın. Zap yalnızca tek alana erişecekse o alana sabitleyin. dosya.dev parolanızı kullanmayın. Bağlantı etiketinde anahtar sahibinin e-postası görünür.

Entegrasyon dosya olaylarına da abone olduğundan kimlik doğrulama kontrolü tam kapsam gerektirir. Kapsam hatası şöyledir: **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** Tam erişim anahtarında da üyenin hedefe yükleme izni gerekir. Alan sabitlemesi, geçerlilik süresi ve açık anahtar sınırları uygulanır. Klasöre bağlı WebDAV/S3 anahtarları bu REST entegrasyonuna uygun değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" alt="Zapier Upload File: indirilebilir File, Workspace ve Folder seçimi, File name girişi ve dönen File ID kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zapier önce kaynağı indirir. Açık File name, varsayılan upload adını önler. Hedef yayımlamadan önce kontrol edilir. <a class="workflow-map-full" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: Upload File ayarlama ve test

1. Tetikleyiciyi veya dosya üreten işlemi yeni, hassas bilgi içermeyen dosyayla deneyin. Örnekte gerçek dosya başvurusu veya doğrudan indirme URL’si arayın. Önizleme, oturum açma veya normal bulut paylaşım sayfası, istenen dosya yerine HTML döndürebilir.
2. **dosya → Upload File** ekleyip bağlı hesabı seçin. Aşağıdaki alanları ayarlayın.

| İşlem alanı | Seçilecek değer |
| --- | --- |
| **Workspace** (zorunlu) | Hesabın kullanılabilir listesinden hedef çalışma alanı. |
| **Folder** (isteğe bağlı) | O alandaki klasör. Boş değer alan kökünü belirtir. |
| **File** (zorunlu) | Önceki adımın dosya başvurusu veya Zapier tarafından etkileşimli oturum açmadan indirilebilen URL. |
| **File name** (isteğe bağlı) | `zap-proof-20261014.pdf` gibi uzantılı açık ad. |

3. İlk kontrolde benzersiz File name kullanın. Alan ipucu gelen adın korunduğunu söylese de File name boşsa işlem şu anda **upload** kullanır. Uzantı ve tür korunsun diye kaynak dosya adını eşleyin veya ad girin.
4. İşlem testini bir kez çalıştırın. Sonuçta **File ID**, **File name**, **Size in bytes** ve **Folder ID** değerlerini okuyun. Testi yinelemeden önce dosyayı dosya.dev içinde inceleyin.
5. Tüm Zap akışının tetikleyici filtrelerini ve sonraki işlemlerini kontrol edin. Gerçek hedefi ve tekrar davranışını doğruladıktan sonra yayımlayın veya açın. Başarılı kurulum testi zaten gerçek dosya yazar. Yayımlama bunu geri almaz.

Zapier işlem için dosya nesnelerini URL değerlerine çözer. dosya.dev entegrasyonu, API anahtarınızı harici sunucuya göndermeden kaynağı indirir, sonra alınan baytları yükler. Herkese açık URL doğrudan dosya içeriği döndürmeli ve Zap çalışırken geçerli kalmalıdır. Süresi dolan başvurularda eski test verisini yenileyin. Tarayıcı çerezi isteyen bağlantılar yerine kaynak uygulamanın dosya veya indirme çıktısını kullanın. HTTP 200 dönen oturum açma ya da önizleme sayfası da dosya olarak kaydedilebilir. Yalnızca başarı durumunu değil, içeriği doğrulayın.

## Sonucu ve sonraki alan eşlemelerini doğrulayın

Sonuç `id`, `file_id`, `name`, `size` ve `folder_id` içerir. `file_id`, `id` ile aynıdır. Seçilebilir alanlar File ID, File name, Size in bytes ve Folder ID gösterir. En üst düzeye yüklemede Folder ID null olur. İşlem `version` alanı veya başka uygulamanın indirebileceği, gerektiğinde çözülen `file` işaretçisi döndürmez. Örneğinden ikisini de eşlemeyin. Kayıtlı dosyada işlem gerektiğinde başka dosya.dev işleminde File ID kullanın.

Seçili dosya.dev alanında **Dosyalar** bölümünü açın. Hedef klasörü bulup tam adı ve boyutu kontrol edin. İçeriğini doğrulamak için örneği indirin. Upload File herkese açık paylaşım bağlantısı oluşturmaz. Başka Zap adımı bilerek göndermedikçe veya paylaşmadıkça alıcıya hiçbir şey gitmez.

## Yükleme sınırları ve yeniden denemeler

İşlem en fazla **52.428.800 bayt (50 MiB)** kabul eder. Görünen mesaj **50 MB** der. Kaynağın bildirdiği boyut, belleğe alınmadan önce kontrol edilir. Gerçek indirilen boyut da kontrol edilir. Content-Length yoksa veya yanıt açılmışsa gerçek baytlar ölçülür. Daha büyük dosyada **Upload File From URL** seçeneğini seçin. Bu işlemden dosyayı geçirmek yerine dosya.dev tarafında içe aktarır. Plan depolaması ve yükleme ilkeleri o içe aktarmada da geçerlidir.

Zapier işlemlerinde **30 saniye** yürütme sınırı vardır. İndirme ve yükleme yavaşsa sınır altındaki dosya bile zaman aşımına uğrayabilir. **The app did not respond in-time. It may or may not have completed successfully.** sonrasında tekrarlamadan önce dosya.dev ve çalışma geçmişini inceleyin. Çalışmaya dayalı tekrarlı istek anahtarı, aynı yüklemeyi yineleyince kayıtlı sonucu kullanmayı sağlar. Yeni çalışma ayrıdır. Bilerek tekrarlamanın ilk çalışma kimliğini kullandığını varsaymayın. Klasörde aynı ad varsa dosya.dev ayrı aynı adlı dosya yerine yeni sürüm yazar. Sürüm isteniyorsa sabit, ayrı dosya isteniyorsa olaya özel ad kullanın.

İptal edilmiş anahtar gelecek çalışmalara izin veremez. Bağlı hesabı kaldırmak kaydedilmiş dosyaları silmez. Aynı adla güncelleme güncel içeriği değiştirir. Üretim adlarını eşlemeden önce özel deneme klasöründe test edin.

## Başarısız testi düzeltin

| Hata | Düzeltme |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Kaynak URL’sini veya erişimi düzeltin ya da dosya başvurusunu yenileyin. 404/500, dosya.dev yüklemesinden önce reddedilir. |
| Dosya web sayfası içeriyor | Önizleme veya oturum açma URL’si yerine doğrudan dosya çıktısı kullanın. Yeni test adıyla doğrulayın. Yalnızca 200, doğru içeriği kanıtlamaz. |
| **This file is larger than 50 MB, which is the limit for the Upload File action.** | Upload File From URL kullanın. İçe aktarma hizmetinin kaynağa eriştiğini ve planda kapasite olduğunu doğrulayın. |
| Kimlik doğrulama veya tam kapsam hatası | Klasöre bağlı olmayan, tam ve geçerli Tam erişim API anahtarıyla yeniden bağlanın. |
| Workspace/Folder eksik veya 403 | Hesap e-postasını, sabitlemeyi ve üye izinlerini kontrol edip seçenekleri yeniden yükleyin. Başka alanda benzer adlı klasörü seçmeyin. |
| Depolama veya dosya ilkesi reddi | Tekrardan önce yanıttaki hesap, alan veya anahtar sınırını düzeltin. |
| Zaman aşımı | Dosya veya sürüm kaydedilmiş mi kontrol edin. Daha küçük ya da hızlı kaynak veya eşzamansız URL işlemi kullanın. |

## Beklenen sonuç

Test edilen Zap işlemi, seçili dosya.dev klasöründe baytları kaynakla eşleşen gerçek File ID döndürür. Otomatik yüklemelere güvenmeden önce yayımlama sonrası ilk canlı çalışmayı ve ad veya sürüm davranışını izleyin.

## İlgili kılavuzlar

- [Zapier bağlantısı](/integrations/zapier)
- [API anahtarlarını yönetme](/developers/api-key)
