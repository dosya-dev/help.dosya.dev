---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "tr",
  "revision": 3,
  "title": "MCP bağlantısını kesin ve erişim iznini yenileyin",
  "summary": "MCP OAuth erişim iznini Bağlı yapay zekâ uygulamaları bölümünden geçersiz kılın. Kısa doğrulama önbelleği süresini bekleyip yeni izinle güvenle bağlanın.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts, apps/api/src/lib/oauth/connections.ts yerel kaynakları incelendi. “MCP’yi kesip yeni erişim izni alın” üretimde test edilmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP kesme ve erişim yenileme",
    "MCP istemci işlemi ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
MCP bağlantısı API anahtarı değil OAuth iznidir. Yerel kaydı kaldırmak erişimi iptal etmez. **Bağlı yapay zekâ uygulamaları** ile sunucu iznini geçersiz kılın; entegrasyon sürecekse yeniden bağlanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Doğru Bağlı yapay zekâ uygulamaları satırı, OAuth erişim iznini geçersiz kılma, önbelleği bekleme ve yeni onayla bağlanmayı gösteren dört panel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğru Bağlı yapay zekâ uygulamaları satırını bulun. OAuth erişim iznini geçersiz kılıp önbelleği bekleyin; yeni onayla bağlanın. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkileşimli tarayıcı oturumunda **Ayarlar → Bağlı yapay zekâ uygulamaları** bölümünü açın. API anahtarları ve bağlı yapay zekâ uygulamaları bu izinleri adınıza listeleyip yönetemez.
2. İstemci, çalışma alanı, bağlantı yaşı ve **Dosyaları oku**/**Plan ve depolama alanı** gibi izin kapsamı işaretleriyle satırı eşleyin. Her satır tek çalışma alanına sabitli izindir.
3. İstemcideki işi durdurup doğru satırda **Bağlantıyı kes** seçeneğini seçin. İzin iptal olur; **Uygulamanın bağlantısı kesildi** ve `_client_ can no longer read _workspace_.` bildirilir.
4. Eski belirteci test etmeden en fazla 60 saniyelik doğrulama önbelleğinin dolmasını bekleyin. Doğrulamayı yakın zamanda yapan çalışma süreci, bir dakikalık kayıt bitene kadar belirteci kabul edebilir. Sonra araç `This connection is not authenticated. Sign in to dosya again to reconnect.` döndürür.
5. Erişim sürecekse MCP istemcisinden `https://mcp.dosya.dev/mcp` ile yeni bağlantı başlatın. Çalışma alanını ve isteğe bağlı hesap izin kapsamını yeniden seçin; yerinde anahtar yenileme işlemi yoktur.
6. Yeni bağlantıyla `list_workspaces` çalıştırın. Önbellek bitince eskiyi deneyin. Yeni izin seçili çalışma alanını listeler; eskisi doğrulanmamış kalır.

Bağlantıyı kesme işlemi yalnızca yeni bir onay oluşturarak geri alınabilir. Dosya silmez, ilgisiz API anahtarını değiştirmez; eski OAuth erişim izni geri yüklenemez.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="MCP erişim yenileme başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“MCP’yi kesip yeni erişim izni alın” başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili izin **Bağlı yapay zekâ uygulamaları** bölümünden kaybolur. Bu izinle yapılan MCP çağrıları, en geç doğrulama önbelleği süresinin sonunda reddedilir. Yeni bağlantı yeni çalışma alanı ve izin kapsamı seçimleriyle ayrı izin taşır.

**Bağlantı kesilemedi**, o anda iptal edilemediğini belirtir. İstemci durmuş kalsın. **Bağlı yapay zekâ uygulamaları** bölümünü yenileyip yalnız satır duruyorsa tekrar deneyin.

**Eski istemci kısa süre çalışıyor.** İptal hatası saymadan tam 60 saniye bekleyin. Başarılı belirteç doğrulaması bilerek bir dakika önbelleğe alınır.

## İlgili kılavuzlar

- [MCP istemcisi bağlayın](/developers/mcp-connect)
- [MCP sorunlarını giderin](/troubleshooting/mcp)
