---
{
  "articleId": "hc-n8n-workflow",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenli bir n8n dosya akışı oluşturun",
  "summary": "Gerçek düğüm etiketleriyle bir dosya.dev işlemi eşleyin, dönen veriyi sınayın. Yükleme sürümlerini, deneme sürelerini ve yinelenen bağlantıları hesaba katın.",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/nodes/Dosya/Dosya.node.ts; apps/n8n/nodes/Dosya/actions.ts; apps/n8n/nodes/Dosya/methods.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/actions.test.mts; apps/n8n/test/transport.test.mts; apps/n8n/examples/01-archive-gmail-attachments.json; apps/n8n/examples/02-store-and-share-pdf.json; apps/n8n/examples/03-create-client-folder.json ve apps/n8n/README.md kaynakları yerel olarak incelendi. Düğüm davranışı ve taklit HTTP testleri yerel olarak kontrol edildi. İş akışı etkinleştirilmedi, üretimde dosya veya paylaşım bağlantısı oluşturulmadı.",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "n8n iş akışı",
    "dosya otomasyonu",
    "n8n yükleme",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
dosya.dev iş akışını açıkça belirlediğiniz tek işlem etrafında kurun. Etkinleştirmeden önce elle çalıştırıp sonucu inceleyin. Topluluk düğümünde işlemler vardır, dosya.dev tetikleyicisi yoktur. Akış n8n tetikleyicisi veya önceki bir uygulamayla başlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="Tetikleyici çıktısı ve dosya.dev hedef seçiminden elle çalıştırma, çıktı inceleme ve etkinleştirmeye uzanan güvenli n8n dosya otomasyonu haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tetikleyiciyi gözetimsiz çalıştırmadan önce atılabilir tek girdiyle ikili alan eşlemesini, hedefi ve oluşacak etkiyi doğrulayın. <a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İşlemi bilinçli seçin

| Kaynak ve işlem | Girdi ve etki |
| --- | --- |
| **File → Upload** | Gelen ikili alanı okur. Varsayılan `data`. Seçilen **Workspace** ve **Folder** içine kaydeder. Aynı klasörde aynı adlı dosya yeni sürüm alır. |
| **File → Download** | Seçilen veya eşlenen dosya kimliğini kullanıp veriyi sonraki düğümler için **Output Data Field Name** alanına yazar. |
| **File → Get Many** | Bir klasörü veya **workspace root** listeler. **Return All** sonuçları sayfalayarak alır. Aksi halde **Limit** varsayılanı `50`. |
| **Folder → Create** | **Parent Folder** altında belirtilen klasörü oluşturur veya mevcut olanı döndürür. İsteğe bağlı eğik çizgi değiştirme, `A/B` gibi adları tek klasörde tutar. |
| **Share Link → Create** | İsteğe bağlı geçerlilik süresi, en az **8 karakterli** erişim kodu ve **View Only** ile yeni herkese açık dosya veya klasör bağlantısı oluşturur. Her başarılı çağrı başka bağlantı oluşturur. |

Sabit hedef ayarlarken **From List** kullanın. Önceki düğüm kimlik sağlıyorsa **By ID** veya ifade kullanın. Kimlik, görünen addan daha kalıcıdır.

## Adımlar

1. n8n iş akışı oluşturup elle veya uygulamaya özel tetikleyici ekleyin. JSON ve ikili alanlarını görebilmek için deneme sonunda silebileceğiniz tek bir öğe alın.
2. **dosya.dev** ekleyin, istediğiniz **Resource** ve **Operation** seçin, ardından ayrı **dosya.dev API** erişim bilgisini belirleyin.
3. **Workspace** ve hedef **Folder** seçin. Boş klasör değeri veya **workspace root** üst düzeyi hedefler. İndirme ve paylaşımda eşlenen hedef kimliği yeterlidir. **Workspace** yalnızca seçicilerde gezinmek içindir.
4. **Upload** için önceki düğümün **Binary** sekmesine bakıp alan adını **Input Data Field Name** içine girin. Yaygın değerler `data` ve `attachment_0` gibi Gmail ek adlarıdır. Gelen adı korumak için **File Name** boş kalsın veya belirlediğiniz yeni bir adı eşleyin.
5. Yalnızca dosya.dev düğümünü çalıştırın. Sonraki adımları bağlamadan çıktısını inceleyin. Yükleme `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` ve `upload_method` döndürür.
6. Reddedilen işlemler için dallanma veya hata akışı ekleyin. Erişim bilgilerini ve dosya içeriğini hata mesajlarına koymayın. HTTP durumunu, dosya.dev mesajını ve n8n çalıştırma kimliğini saklayın.
7. Aynı girdiyi ikinci kez yalnızca aşağıdaki etki kurallarını inceledikten sonra deneyin. Sonucu hedef dosya.dev klasöründe doğrulayıp akışı etkinleştirin.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="n8n dosya.dev düğümündeki Resource ve Operation denetimleriyle karşılaştırılan dosya.dev Zapier kurulum ekranı." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Bu ekran görüntüsü Zapier’a aittir. n8n akışını kendi düzenleyicisinde **dosya.dev** düğümüyle kurup düğüm çıktısını çalıştırma kaydında doğrulayın. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Elle çalıştırma yalnızca seçilen hedefi değiştirir ve sonraki adımların eşleyebileceği kimlikler döndürür. Yüklemede `hash_verified: true`, dosya.dev’in verilen SHA-256 değerini eşleştirdiğini doğrular. `is_new_version: true` aynı adlı dosyanın yeni sürümünü, `deduplicated: true` o çalıştırmada ek etki oluşturmadan yinelenen isteğin sonucunu belirtir.

Klasör oluşturma, aynı adlı mevcut klasörü kullandıysa `created: false` döndürür. Paylaşım oluşturma `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` ve `created_at` döndürür. Bağlantıyı yalnızca hedefini ve kısıtlamalarını kontrol ettikten sonra gönderin.

## Süreler, denemeler ve yinelenen etkiler

- **50 MiB** (**52.428.800 bayt**) ve altındaki dosyalar, sağlama toplamı ve **10 dakikalık** zaman aşımıyla tek yükleme isteği kullanır. Büyük dosyalar **10 MiB** (**10.485.760 baytlık**) parçalar kullanır. Her parça başarılı olduktan sonra yükleme tamamlanır.
- Normal isteklerin zaman aşımı **60 saniye**. `429` için düğüm, `Retry-After` değerine **30 saniyeye** kadar uyar ve **toplam 3 denemeden** sonra durur.
- Kısa ömürlü imzalı indirme URL’si isteği dahil kimliği doğrulanmış okumalar, klasör oluşturma ve yükleme parçaları; bağlantı kesilirse veya `502`, `503`, `504` olursa yeniden denenebilir. İmzalı URL’den ayrı veri alımının zaman aşımı **10 dakika**. İç yeniden denemesi yoktur. Hatayı kontrol edip düğümü yeniden çalıştırın. Sunucu mevcut adı kullandığı için klasör oluşturma güvenle tekrarlanabilir.
- Tek istekli yükleme; çalıştırma, düğüm, hedef, dosya adı ve içerikten türetilen yinelenmeyi önleme anahtarı taşır. Aynı çalıştırmadaki n8n **Retry On Fail**, iki kez yazmak yerine tamamlanan yüklemeyi alabilir.
- **Create Share Link**, belirsiz ağ hatasından sonra yeniden denenmez. Tekrar çalıştırmadan önce dosya.dev’i kontrol edin. Başka deneme ikinci etkin bağlantı oluşturabilir.
- Tüm akışı tekrar çalıştırmak yeni çalıştırma oluşturur. Aynı adlı yinelenen yükleme yeni sürüm, yinelenen paylaşım adımı başka URL oluşturur.

Etkinleştirme, sonraki tetikleyici olaylarının dış sistemde değişiklik yapmasına yol açar. Yükleme veya klasör oluşturma, ortak çalışma alanının durumunu değiştirebilir. Alıcılar, süresi dolana veya geçersiz kılınana kadar paylaşım URL’sini açabilir. Akışı kapatmak yeni n8n çalıştırmalarını durdurur. Daha önce oluşan dosyaları, sürümleri, klasörleri veya bağlantıları kaldırmaz.

## Sık karşılaşılan hatalar

- **No workspace selected**, **No file selected** veya **No folder selected**, gereken seçicinin boş değere çözümlendiğini belirtir. İfadeyi başarısız öğeyle kontrol edin.
- **The folder name is empty**, adın veya ifadesinin kullanılabilir bölüm içermediğini belirtir.
- **The access code is shorter than 8 characters** denetimi paylaşım isteğinden önce yapılır. Alıcı kodunu uzatın.
- `401`, **dosya.dev did not accept the API key** mesajına dönüşür. Süresi dolmuş, geçersiz kılınmış veya yanlış yazılmış erişim bilgisini değiştirin.
- `403`; anahtar kapsamını, üye iznini, çalışma alanı sınırını veya desteklenmeyen klasör sınırını belirtebilir. Her kısıtlamayı genişletmek yerine sunucunun özel mesajına göre hareket edin.
- `404`; kimliğin yanlış, öğenin silinmiş veya çöp kutusunda olduğu ya da anahtarın göremediği anlamına gelebilir.
- `413`, dosyanın planın, çalışma alanının veya API anahtarının dosya başına sınırını aştığını belirtir. Depolama sınırı hataları hesap sahibini faturalandırmaya veya çalışma alanı yöneticisini ayarlanan sınıra yönlendirir.

## İlgili rehberler

- [n8n bağlantısını kurun](/integrations/n8n-connect)
- [Web kancası olaylarını seçin](/developers/webhook-events)
- [Dosya yükleyin](/uploading/files-and-folders)
