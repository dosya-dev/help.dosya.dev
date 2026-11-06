---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev MCP araçlarını ve kaynaklarını listeleyin",
  "summary": "Dokuz salt okunur MCP aracını, şemalarını ve izin kapsamı gereksinimlerini inceleyin. Sunucunun neden şu an MCP kaynağı yayımlamadığını öğrenin.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts yerel kaynakları incelendi. “dosya.dev MCP araçlarını ve kaynaklarını listeleyin” üretimde test edilmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP araç ve kaynak listesi",
    "MCP istemci işlemi ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
Şu an MCP kaynak nesneleri değil araçlar yayımlanır. Korunan kaynak URL’si `https://mcp.dosya.dev/mcp`, OAuth hedef kaynağını tanımlar; `resources/list` içinde dosya var demek değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Yetenekleri yenileme, dokuz araç adını ve salt okunur işaretleri kontrol etme, MCP kaynağı yayımlanmadığını doğrulama panelleri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>MCP yeteneklerini yenileyip dokuz araç adını ve salt okunur işaretleri kontrol edin. MCP kaynağı yayımlanmadığını doğrulayın. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. MCP istemcisinde bağlı dosya.dev sunucusunun yeteneklerini yenileyin. **dosya** kimliğini ve zorunlu `files.read` erişimiyle doğrulandığını kontrol edin.
2. Listeleme araçlarına bakın: `list_workspaces`, `list_folder`, `search_files`, `get_file_info`. `list_folder`, üst düzey için `folder_id` verilmemesini ve `list_workspaces` tarafından dönen isteğe bağlı `workspace_id` değerini kabul eder.
3. İçerik araçları `read_file` ve `get_download_link` için kontrol yapın. `read_file` sınırlı metin ve devam imleci döndürür. `get_download_link` yeni beş dakikalık taşıyıcı URL oluşturur. Salt okunur olsa da tekrarı ek sonuç üretir.
4. `get_account_info` aracını kontrol edin. Yalnız bu araç isteğe bağlı `account.read` ister. İlk onayda yoksa istemci ek OAuth izin kapsamı onayı açabilir.
5. Araştırma uyarlayıcıları `search`/`fetch`, gereken biçimde ad araması ve belge metni sunar. `search_files`/`read_file` ötesinde yazma yeteneği eklemez.
6. İşaretleri ve kaynak görünümünü inceleyin. Dokuz araç da `readOnlyHint: true`/`destructiveHint: false` bildirir. Sunucu kaynak kaydetmediğinden boş/desteklenmeyen MCP kaynak görünümü beklenir.

Liste sınırları vardır. `list_folder` varsayılan 25 birleşik kayıt, en fazla 100 kabul eder. `search_files` klasör ve dosyayı ayrı sayfalar; varsayılan en fazla 25 klasör artı 25 dosya, üst sınır 100 klasör artı 100 dosyadır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="MCP araç/kaynak başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“dosya.dev MCP araçlarını ve kaynaklarını listeleyin” başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstemci şemaları ve salt okunur işaretleriyle dokuz araç gösterir. Veri değişikliği yapan araç yoktur. MCP kaynak nesnesinin yokluğu bağlantı hatası değil güncel tasarımdır.

**Araç eksik.** Sunucu tanımını yenileyin veya yeniden bağlanın. Yalnız `get_account_info` çalışmıyorsa tüm bağlantıyı körlemesine değiştirmek yerine **Planınızı ve depolama alanınızı görme** izni verin.

**Dosyalar Resources altında görünmüyor.** `list_folder` veya `search_files` kullanın. Bu sürümde dosyalar araçlarla döner.

## İlgili kılavuzlar

- [MCP istemcisi bağlayın](/developers/mcp-connect)
- [MCP sorunlarını giderin](/troubleshooting/mcp)
