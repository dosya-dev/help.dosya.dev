---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev dosyalarını n8n’de listeleyin",
  "summary": "Bir dosya.dev çalışma alanı veya klasörünü sıralama, sayı ve alt klasör ayarlarıyla listeleyin. Kimlikleri ve sayfalama kaynaklı çıktı alanlarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts ve apps/n8n/test/actions.test.mts kaynakları yerel olarak incelendi. Üretimden dosya listesi alınmadı.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n dosya listeleme düğümü",
    "n8n iş akışı işlem ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
dosya.dev düğümünün **File → Get Many** işlemi, bir çalışma alanının kökünü veya tek klasörü listeler. Dosyaları düz bir öğe akışı olarak döndürür. İstenirse alt klasörler de içerikleri listelenmeden klasör kaydı olarak döndürülür.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="File Get Many seçme, öğe sayısını sınırlama, alt klasörleri dahil edip etmeme ve örnek çıktı alanlarını kontrol etme için dört aşamalı iş akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>File Get Many seçme, öğe sayısını sınırlama, alt klasörleri dahil edip etmeme ve örnek çıktı alanlarını kontrol etme için dört aşamalı iş akışı. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **dosya.dev** ekleyin, **Resource: File** ve **Operation: Get Many** seçin, ardından istediğiniz **Workspace** değerini belirleyin.
2. **Folder** seçin veya **workspace root** bırakın. Klasör seçicisi, aynı adlı son klasörleri ayırt etmek için `Clients / Acme / Final` gibi tam yollar gösterir.
3. Sınırlı deneme için **Return All** kapalı kalsın. **Limit** en az 1 olmalıdır. Varsayılan değer 50’dir. Düğüm, sınırınıza ulaştığında durarak en fazla 500 kayıt içeren API sayfaları alır.
4. **Options** altında **Sort By** seçin: **Newest First**, **Oldest First**, **Name**, **Largest First** veya **Smallest First**.
5. **Include Subfolders in Output** ayarını yalnızca sonraki işlemler `type: folder` içeren kayıtlar bekliyorsa açın. Bu ayar alt klasörlerin içeriğini taramaz.
6. Bir kez çalıştırın. Örnek `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` ve `updated_at` değerlerini dosya.dev ile karşılaştırın.

**Return All** açıkken düğüm, API son sayfayı bildirene kadar dosya sayfalarını izler. API, tam alt klasör listesini her dosya sayfasında tekrarladığı için alt klasörler yalnızca ilk yanıttan alınır.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="dosya.dev dosyalarını n8n’de listeleme için başvuru görseli: n8n entegrasyonuna genel bakış." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya.dev dosyalarını n8n’de listeleme için başvuru görseli: n8n entegrasyonuna genel bakış. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Çıktı yalnızca seçilen çalışma alanı kökü veya klasöründeki dosyaları, seçilen sırayla içerir. Return All açık değilse istenen sınırda durur. İstenirse yalnızca doğrudan alt klasör kayıtlarını ekler.

Seçilen kapsamda görünür dosya yoksa boş çıktı geçerlidir. Çalışma alanı seçilmediyse işlem, istek gönderilmeden reddedilir. Erişim hatalarında erişim bilgisinin çalışma alanı sınırını, Tam erişim/Okuma kapsamını ve anahtar sahibinin dosya görüntüleme iznini kontrol edin.

## İlgili rehberler

- [dosya.dev hesabınızı n8n’e bağlayın](/integrations/n8n-connect)
- [n8n iş akışı oluşturun](/integrations/n8n-workflow)
