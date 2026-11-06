---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "tr",
  "revision": 1,
  "title": "Salt okunur dosya.dev MCP işlemini test edin",
  "summary": "Sabitli çalışma alanında list_workspaces ve list_folder çalıştırın. Yapılandırılmış sayfalama alanlarını inceleyip içeriğin değişmediğini doğrulayın.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts yerel kaynakları incelendi. “Salt okunur dosya.dev MCP işlemini test edin” üretimde test edilmedi; yayımlanmayı bekliyor. 2026-10-23 tarihli dar kontrol: apps/api/src/mcp-gateway.ts listFolder ve folderListingCore/folderChildrenCore çağrıları doğrulandı. folder_id verilmezse klasörle sınırlı üye izinli köke gider. Liste/karşılaştırma ve sonuç bu köke göre açıklandı. İlk tam inceleme tarihi korundu; dış istemci veya üretim çağrısı yapılmadı.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP salt okunur işlem testi",
    "MCP istemci işlemi ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
İlk MCP testinde listeleme kullanın. Bayt indirmeden veya günlük içerik okuma hakkını tüketmeden giriş, çalışma alanı sınırı, yapılandırılmış çıktı ve salt okunurluğu doğrular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="list_workspaces, seçili çalışma alanı kökü, yapılandırılmış sayfalama ve kayıtlı dosyaların değişmediği kontrolünü gösteren dört panel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>list_workspaces çağırın, seçili çalışma alanı kökünü listeleyin. Yapılandırılmış sayfalama alanlarını okuyup kayıtlı dosyaların değişmediğini doğrulayın. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. MCP istemcisinde `list_workspaces` aracını argümansız çağırın. `workspace_id` değerini kaydedin. Geçerli izin yalnız OAuth onay ekranında seçili çalışma alanını listeler.
2. Bu `workspace_id` ile `list_folder` aracını çağırın; erişilebilir kök için `folder_id` vermeyin. Sınırlı üyede tüm çalışma alanı kökü değil izinli klasördür. Varsayılan 1. sayfa ve 25 kayıt için sayfalama değerlerini de vermeyin.
3. `structuredContent.entries` alanını inceleyin. Klasör/dosya satırlarında `kind`, `id`, `name`, `folder_id` ve uygulama URL’si vardır. Dosyada varsa bayt boyutu, MIME türü ve değiştirme zamanı da bulunur.
4. `page`/`next_page` değerlerini okuyun. `next_page` sayıysa o sayfayı çağırın; `null` olunca durun. Sayfada 1–100 kayıt istenebilir.
5. Aynı hesapla ayrıca dosya.dev açın. Adları seçili çalışma alanının erişilebilir köküyle, sınırlı üyede izinli klasörle karşılaştırın. Gizli/silinmişler dışlanır. Başka çalışma alanı veya uçtan uca şifreli alan açığa çıkmamalıdır.
6. Web listesini yenileyin; dosya, klasör, paylaşım veya sürüm değişmesin. Sunucuda veri değiştiren araç yoktur; her işlemin salt okunur ve yıkıcı olmayan bir işlem olduğu bildirilir.

`list_folder` API kapasitesi kullanır ama içerik okuma sayılmaz. Sonra `read_file` denerseniz varsayılan metin 100.000 karakter, dönüşüm 25 MiB, süre 45 saniyedir. Ücretsiz planda UTC gününde 100 dosya okuma/25 görsel dönüşümü; ücretli planda bu sayaçlar varsayılan olarak sınırsızdır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Salt okunur MCP test başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Salt okunur dosya.dev MCP işlemini test edin” başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

`list_workspaces` sabitli çalışma alanını, `list_folder` üyenin erişilebilir kökünün yapılandırılmış ve sayfalı anlık görüntüsünü döndürür. Sınırlı üyede izinli klasör kökü kullanılır. Yeniden kontrol, dosya.dev’de hiçbir şeyin oluşturulmadığını, değiştirilmediğini, paylaşılmadığını veya silinmediğini gösterir.

**Sonuç `Not visible to this connection.` diyor.** Kimliğin OAuth onayında seçili çalışma alanına ait olduğunu ve üyenin hâlâ erişebildiğini doğrulayın.

**Hizmet kullanılamıyor.** Yeniden bağlanmadan kısa süre sonra deneyin. Geçici ağ geçidi hatası izni geçersiz kılmak yerine bilerek `dosya could not be reached just now` üretir.

## İlgili kılavuzlar

- [MCP istemcisi bağlayın](/developers/mcp-connect)
- [MCP sorunlarını giderin](/troubleshooting/mcp)
