---
{
  "articleId": "hc-n8n-connect",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev hesabınızı n8n’e bağlayın",
  "summary": "Güncel dosya.dev topluluk düğümünü kurun, ayrı bir REST erişim bilgisi ekleyin ve dosya otomasyonunu etkinleştirmeden önce çalışma alanı erişimini doğrulayın.",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/package.json; apps/n8n/README.md; apps/n8n/credentials/DosyaApi.credentials.ts; apps/n8n/nodes/Dosya/Dosya.node.ts; apps/n8n/nodes/Dosya/methods.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/package.test.mts; apps/n8n/test/actions.test.mts; apps/n8n/test/transport.test.mts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/plans.ts; apps/api/src/lib/kv-cache.ts; apps/api/src/pages/api/me/api-keys/index.ts ve apps/api/src/pages/api/me/api-keys/[id].ts kaynakları yerel olarak incelendi. Paket sözleşmeleri, taklit istekler ve API anahtarı önbelleğinin geçersiz kılınması yerel olarak incelendi. Herkese açık paket kaydının kullanılabilirliği, üretimdeki bir n8n örneği ve canlı dosya.dev API sorgulanmadı.",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "n8n dosya.dev",
    "n8n erişim bilgisi",
    "n8n düğümü",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
`n8n-nodes-dosya` paketi n8n’i REST API ile dosya.dev’e bağlar. Dosya yükler, indirir ve listeler, klasör oluşturur veya mevcut klasörü kullanır, dosya ve klasör paylaşım bağlantıları oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="n8n bağlantı haritası: topluluk düğümü kurulumu, dosya.dev REST anahtarı oluşturma, erişim bilgisini doğrulama ve sınırlı çalışma alanı denemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Paketi n8n’e kurun, dosya.dev için ayrı bir erişim bilgisi kaydedin ve zararsız bir işlemle çalışma alanı erişiminin tam sınırını doğrulayın. <a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler ve sınırlar

- Depodaki paket `n8n-nodes-dosya`, sürümü **0.1.1**. Uyumluluk hedefi n8n **2.42** ve Node.js **22**. Topluluk düğümü kurabilmeniz, n8n kurulumunuzun politikasına da bağlıdır.
- Düğüm, dosya.dev parolanızı değil API anahtarınızı kullanır. Mevcut beş işlemin tümü için **Tam erişim** kullanın, **REST API** protokolünü ekleyin ve **Klasör erişimi** alanını boş bırakın. Anahtarı bir çalışma alanıyla sınırlandırabilirsiniz.
- Anahtar sahibinin çalışma alanı üyeliği ve rolü geçerliliğini korur. Tam erişim kapsamı, üyenin yapmasına izin verilmeyen bir işlemi mümkün kılmaz.
- Mevcut işlemler **File: Upload**, **File: Download**, **File: Get Many**, **Folder: Create** ve **Share Link: Create**. Bu sürümde dosya.dev tetikleyicisi, silme, taşıma, yeniden adlandırma, senkronizasyon veya dosya isteği işlemi yoktur.
- Plan ve çalışma alanı sınırlarını dosya.dev uygular. Kaynak koddaki ücretsiz plan varsayılanları **5 GB** depolama alanı, günlük **100 GB** veri çıkışı ve en fazla **5 etkin paylaşım bağlantısı** sağlar. Bağlantı geçerlilik süresi en fazla **7 gün** olabilir. Çalışma alanı ve dosya başına sınırlar daha düşük olabilir.

## Adımlar

1. Topluluk paketlerine izin veren, kendi sunucunuzda barındırdığınız bir n8n örneğinde **Settings → Community Nodes → Install** yolunu açın.
2. `n8n-nodes-dosya` yazıp kurulumu onaylayın. Kurulumdan sonra düğüm seçicisinde **dosya.dev**, erişim bilgisi seçicisinde **dosya.dev API** görünmelidir.
3. dosya.dev üzerinde **Profil → API anahtarları → Yeni API anahtarı** yolunu açın. Anahtarı bu n8n örneğine göre adlandırın, **Tam erişim** seçin, **Protokoller** ayarını **REST API** ile sınırlandırın ve isterseniz tek bir çalışma alanı seçin.
4. Anahtarı oluşturup yalnızca bir kez gösterilen gizli değeri kopyalayın. Klasör sınırı eklemeyin. API, klasörle sınırlandırılmış anahtarları WebDAV ve S3 dışında reddeder.
5. n8n’de **dosya.dev API** türünde bir erişim bilgisi oluşturup belirteci **API Key** alanına yapıştırın. Kaydetme işlemi, anahtarı `GET https://api.dosya.dev/api/me` ile sınar.
6. Geçici bir iş akışı oluşturup **dosya.dev** düğümü ekleyin. Kaydettiğiniz erişim bilgisini seçin. **Resource** alanında **File**, **Operation** alanında **Get Many** seçin.
7. **Workspace** altında **From List** seçip istediğiniz adı seçin. **Folder** altında **workspace root** seçin, **Return All** kapalı kalsın ve **Limit** için `1` gibi küçük bir değer girin.
8. Düğümü çalıştırın. Yazma işlemi eklemeden önce dönen `workspace_id`, `folder_id`, `id`, `name` ve `type` değerlerini beklediğiniz zararsız öğeyle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Ayrı olan n8n topluluk düğümü kurulumu ve erişim bilgisi süreciyle karşılaştırılan dosya.dev Zapier kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier, dosya.dev üzerindeki bu entegrasyon sayfasını kullanır. n8n ise Community Nodes üzerinden kurulur ve yukarıda açıklanan **dosya.dev API** erişim bilgisiyle kimlik doğrular. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Erişim bilgisi denemesi başarılı olur. **Get Many** denemesi, seçilen kökten belirlediğiniz sınırı aşmayan sayıda öğe döndürür. Düğüm yalnızca anahtar sahibinin çalışma alanı sınırı ve rolü içinde erişebildiği kaynakları alır.

Seçiciler **From List** ve **By ID** seçeneklerini destekler. Çalışma alanı kimlikleri `ws_`, klasör kimlikleri `fld_`, dosya kimlikleri `file_` ile başlar. Klasör seçenekleri `Clients / Acme / Final` gibi yollar gösterir. Boş arama kökteki en yeni dosyaları listeler. Metin girildiğinde çalışma alanının tamamında **50** öğelik sayfalarla arama yapılır.

## Bağlantı sorununun nedenini bulun

- **dosya.dev did not accept the API key** mesajı, belirtecin eksik, süresi dolmuş veya geçersiz kılınmış olabileceğini belirtir. Kaydedilen n8n erişim bilgisini, yalnızca bir kez gösterilen geçerli gizli değerle değiştirin.
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.** mesajı, `GET /api/me` kimliği doğrulasa bile salt okunur bir anahtar için erişim bilgisi denemesinde gösterilir.
- **api surface** ifadesini içeren bir `403`, anahtarın REST erişimi olmadığını belirtir. **REST API** içeren bir anahtar oluşturun.
- Anahtarın **anchored at a folder** olduğunu belirten bir `403` için klasör sınırı olmayan yeni bir anahtar gerekir. Bir klasörü hedeflemek için desteklenen yöntem, o klasörü düğümde seçmektir.
- **No workspace selected**, n8n doğrulama hatasıdır. Listeden bir çalışma alanı seçin veya `ws_…` kimliğini girin.
- Çalışma alanı görünmüyorsa anahtar başka bir çalışma alanıyla sınırlı olabilir veya anahtar sahibi üye olmayabilir. Erişim bilgisinin doğrulanması, tüm çalışma alanlarına erişilebileceğini göstermez.
- `Retry-After` değeri **30 saniye veya daha az** olduğunda istemci, `429` için toplamda en fazla **3 deneme** yapar. Bekleme süresi daha uzunsa iş bekletilmez; bu süre çalıştırma sonucunda bildirilir.

n8n paketini kaldırmak, dosya.dev anahtarını geçersiz kılmaz. Geçersiz kılma kalıcıdır. Ancak önbelleğe alınmış başarılı bir doğrulama, en fazla **5 dakika** boyunca kabul edilebilir. Anahtarı değiştirmeden önce etkilenen iş akışlarını listeleyin, ardından bu süre dolduğunda yeniden deneyin.

## İlgili rehberler

- [API anahtarı iznini seçin](/developers/api-key-scopes)
- [Zapier bağlantısını kurun](/integrations/zapier)
