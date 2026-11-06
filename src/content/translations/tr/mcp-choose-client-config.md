---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev MCP istemci yapılandırmasını seçin",
  "summary": "Uzak sunucu ve OAuth destekli MCP istemcisine URL’yi ekleyin. Tek çalışma alanını onaylayıp API anahtarı olmadan salt okunur dosya araçlarını doğrulayın.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts ve apps/api/src/lib/oauth/token-shape.ts yerel olarak incelendi. Üretimde OAuth izni verilmedi.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP istemci yapılandırması seçme",
    "MCP istemci işlemi ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
MCP, `https://mcp.dosya.dev/mcp` adresinde barındırılan uzak OAuth bağlayıcısıdır. Yerel stdio sunucusu değildir. Yapılandırmada dosya.dev REST API anahtarı, istemci gizli anahtarı veya kabuk komutu kabul etmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Uzak sunucu/OAuth destekli istemci seçme, tek MCP URL’si, tek çalışma alanı onayı ve salt okunur arama testi gösteren dört panel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uzak OAuth istemcisi seçin, tek MCP URL’sini girip bir çalışma alanını onaylayın. Salt okunur aramayı test edin. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Uzak HTTP MCP ve OAuth destekleyen istemci seçin. Claude **Settings → Connectors → Add custom connector** sunar. ChatGPT’de plana bağlı olarak geliştirici modu açılınca özel bağlayıcı/uygulama kullanılır.
- Yetkilendirme tek çalışma alanını bağlantıya sabitler.
- Dokuz salt okunur araç vardır. Temel dosya işlemleri `files.read`; hesap bilgisi ayrı `account.read` ek izni ister.

## Adımlar

1. İstemcinin bağlayıcı ayarlarını açın. Yalnız yerel komut, stdio programı veya sabit taşıyıcı belirteç kabul ediyorsa uzak sunucu ve OAuth destekli istemci seçin.
2. Sunucu URL’si tam `https://mcp.dosya.dev/mcp` olan tek bağlayıcı ekleyin. API anahtarı, istemci gizli anahtarı, komut ve ortam alanları boş kalsın.
3. OAuth’u başlatıp oturum açın; izin kapsamlarını inceleyip doğru çalışma alanını seçin. Adı kontrol etmeden kolayınıza gelen alanı onaylamayın.
4. İstemciye dönüp bağlantının kurulduğunu doğrulayın. Araçları gösteriyorsa modele bağlam vermeden salt okunur kümeyi kontrol edin.
5. Düşük etkili listeleme/arama çalıştırın. Sonuç sabitli çalışma alanından gelsin; oluşturma, adlandırma, taşıma, yükleme, paylaşma veya silme aracı sunulmasın.
6. Hesap bilgisini yalnız gerektiğinde isteyip `account.read` ek iznini bilerek onaylayın. Çalışma alanını değiştirmek için kaldırıp yeniden bağlanın.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya.dev MCP istemci yapılandırması seçimi için API/SDK giriş noktaları sunan geliştirici özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici özeti, “dosya.dev MCP istemci yapılandırmasını seçin” için API ve SDK giriş noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstemci uzak OAuth’u tamamlar, salt okunur dosya.dev araçlarını listeler ve yalnız onaylı çalışma alanından veri döndürür. Yapılandırmada REST API anahtarı yoktur.

## Sorun giderme

**Komut veya stdio paketi istiyor.** Uzak bağlayıcı biçimini desteklemiyordur. Uzak HTTP MCP/OAuth istemcisi kullanın.

**MCP URL’sinde REST API doğrulaması çalışmıyor.** API anahtarını kaldırın. MCP belirteçleri `mcp.dosya.dev` kaynağıyla sınırlıdır; REST API ara katmanı da bunları kabul etmez.

**Yanlış çalışma alanı var.** Bağlantıyı kesip OAuth’ta doğru alanı seçerek yeniden onaylayın. Araç argümanı sabitli iznin dışına çıkamaz.

## İlgili kılavuzlar

- [MCP istemcisi bağlayın](/developers/mcp-connect)
- [MCP sorunlarını giderin](/troubleshooting/mcp)
