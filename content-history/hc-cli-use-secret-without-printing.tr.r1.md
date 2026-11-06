---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "tr",
  "revision": 1,
  "title": "CLI erişim bilgisini yazdırmadan iletin",
  "summary": "dosya.dev API anahtarını standart girdiden veya gizli ortam değişkeninden sağlayın. Özel dosya izinlerini koruyun. Kaydettiğiniz erişimi günlüklere yazmadan geçersiz kılın.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts ve apps/cli/tests üzerinden yerel inceleme yapıldı. Üretim erişim bilgileri oluşturulmadı veya geçersiz kılınmadı.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI gizli bilgiyi yazdırmadan kullanma",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
dosya.dev API anahtarları `dos_` ile başlar. Gizli anahtarı doğrudan bağımsız değişkene yazmayın. İşlem listesi ve kabuk geçmişi açığa çıkarabilir. Anahtar doğrudan komut satırında verilirse CLI uyarır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Dört panelde anahtar gizli yüklenir. argv dışında geçirilir. Geçici gizli değer temizlenir. Yerel çıkış veya sunucuda geçersiz kılma seçilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema anahtarı gizli yüklemeyi, argv dışında geçirmeyi, geçici gizli değeri temizlemeyi ve yerel çıkış veya sunucuda geçersiz kılmayı seçmeyi gösterir. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Anahtarı çalışma anında onaylı gizli bilgi yöneticisinden alın.
- Kaydederken özel `XDG_CONFIG_HOME` kullanın. Ayar klasörleri ve dosyaları 0700 ve 0600 izinlerinde kalmalıdır.
- `config get` anahtarı gizler. Onu geri okumaya çalışan akışlar kurmayın.

## Adımlar

1. Gizli değeri yazdırmadan geçici ortam değişkenine yükleyin. Alma ve CLI çağrısı sırasında komut izlemeyi kapatın.
2. Tek komutta `DOSYA_API_KEY` yalnız o işleme aktarılsın. Kayıtlı kimlik doğrulama için `--key -` ile desteklenen standart girdiden anahtar alma biçimine yönlendirin.
3. `dosya whoami --json` çalıştırıp beklenen kimliği doğrulayın. Ortamı yazdırmadan stdout ve stderr yakalayın.
4. İşlemden hemen sonra kabuk değişkenini kaldırın. İş günlükleri, çökme raporları ve hata ayıklama sarmalayıcıları ortamı dökmesin.
5. Yalnız makinedeki kayıtlı erişim bilgisi kaldırılacaksa yerel çıkış kullanın. Sunucu anahtarı da geçersiz kılınacaksa `logout --revoke` kullanın.
6. Sonucu kontrol edin. Sunucuda geçersiz kılma çalışmazsa yerel anahtar tekrar denemek için kalır. 401, zaten kullanılamayan yerel erişim bilgisini temizler. Ayar çıktısında anahtarın gizli kaldığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="CLI erişim bilgisini yazdırmadan iletme için kurulum ve komut başvuruları sunan dosya.dev CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “CLI erişim bilgisini yazdırmadan iletin” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

CLI, anahtarı argv veya günlüklere koymadan kimlik doğrular. Kaydedilen dosya özel kalır. Çıkış davranışı, seçilen yerel kaldırma veya sunucuda geçersiz kılma amacına uyar.

## Sorun giderme

**CLI doğrudan anahtar kullanımını uyarıyor.** Açığa çıkan erişim bilgisini yenileyin. Standart girdi veya gizli ortam değişkeniyle aktarmaya geçin.

**Ağ hatasıyla geçersiz kılınamıyor.** Sunucu işlemi tekrar denensin diye yerel anahtar kalır. O zamana kadar ayar dosyasını koruyun.

**CI günlüğü ortam çıktısı içeriyor.** Ortam döken adımları kaldırıp anahtarı yenileyin. `config get` gizlemesi ilgisiz günlük araçlarını temizleyemez.

## İlgili rehberler

- [dosya.dev CLI kimlik doğrulaması](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanma](/developers/cli-json-output)
