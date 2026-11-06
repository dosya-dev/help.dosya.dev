---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "tr",
  "revision": 1,
  "title": "n8n dosya.dev erişim bilgisini sınayın",
  "summary": "n8n’de tam erişimli, klasör sınırı olmayan dosya.dev API erişim bilgisi oluşturup sınayın. Kapsam hatalarını ayırt edin, sahibini ve çalışma alanı erişimini doğrulayın.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts ve apps/web/src/components/api-keys/create-key-dialog.tsx kaynakları yerel olarak incelendi. “n8n dosya.dev erişim bilgisini sınayın” işlemi üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n dosya.dev erişim bilgisi denemesi",
    "n8n iş akışı işlem ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
n8n erişim bilgisi, **API Key** adlı tek gizli alanı saklar ve `https://api.dosya.dev` adresine taşıyıcı belirteç olarak gönderir. Denemede `GET /api/me` çağrılır. HTTP yanıtı başarılı olsa bile anahtar salt okunursa erişim denetiminden geçilemeyebilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="n8n API anahtarı oluşturma, tek sefer gösterilen gizli değeri kopyalama, dosya.dev API erişim bilgisini sınama ve Workspace listesini kontrol etme için dört aşamalı akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>n8n API anahtarı oluşturma, tek sefer gösterilen gizli değeri kopyalama, dosya.dev API erişim bilgisini sınama ve Workspace listesini kontrol etme için dört aşamalı akış. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. dosya.dev üzerinde **Profil → API anahtarları** bölümünü açıp **Yeni API anahtarı** seçin. Anahtara bu n8n örneğini tanımlayan bir ad verin.
2. **Tam erişim** seçin, REST/API kullanımını açın ve klasör sınırını boş bırakın. İş akışının anahtar sahibinin diğer üyeliklerine erişmemesi gerekiyorsa tek bir çalışma alanıyla sınırlandırın.
3. Anahtarı oluşturup gizli değerin tamamını bir kez kopyalayın. n8n’e dosya.dev parolanızı girmeyin.
4. n8n Credentials bölümünde **dosya.dev API** oluşturun, gizli değeri **API Key** alanına yapıştırın ve **Test connection** seçeneğini çalıştırın.
5. `/api/me` okunabilse bile **This key is read-only. Uploads, folders and share links need a key with Full access scope.** mesajını bu paket için başarısız erişim bilgisi denemesi olarak kabul edin.
6. Bir dosya.dev düğümü ekleyin, erişim bilgisini seçin ve Workspace listesini açın. Üretim iş akışını kaydetmeden önce beklediğiniz çalışma alanının göründüğünü doğrulayın.

Yalnızca yükleme izni olan anahtar, kimlik doğrulamalı `/api/me` denemesini geçemez. Klasörle sınırlı anahtar bu REST düğümüne uygun değildir. Klasör sınırı olmayan anahtar oluşturmanızı isteyen 403 açıklaması döndürür. n8n erişim bilgisini saklasa bile anahtarın geçersiz kılınması veya süresinin dolması sonraki istekleri geçersiz kılar.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="n8n dosya.dev erişim bilgisini sınama için başvuru görseli: n8n entegrasyonuna genel bakış." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>n8n dosya.dev erişim bilgisini sınama için başvuru görseli: n8n entegrasyonuna genel bakış. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

n8n erişim bilgisini kabul eder. dosya.dev düğümü hedef çalışma alanını yükleyebilir. Yazma işlemleri, anahtarın çalışma alanı sınırı ve üyenin izinleriyle sınırlı kalır. Gizli değer, erişim bilgisi arayüzünde maskelenir.

**dosya.dev did not accept the API key**, değerin yanlış yazıldığını, süresinin dolduğunu veya geçersiz kılındığını belirtir. Kapsam mesajında tam erişimli yeni anahtar gerekir. Yalnızca n8n erişim bilgisinin adını değiştirmek izinleri değiştirmez.

## İlgili rehberler

- [dosya.dev hesabınızı n8n’e bağlayın](/integrations/n8n-connect)
- [n8n iş akışı oluşturun](/integrations/n8n-workflow)
