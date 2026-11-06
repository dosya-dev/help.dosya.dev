---
{
  "articleId": "hc-cli-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI çalışma alanını seçip doğrulayın",
  "summary": "Çalışma alanı kimliklerini listeleyin. CLI varsayılanını ayarlayın veya geçersiz kılın. Yol önceliğini öğrenin. Yükleme, taşıma veya silmeden önce hedefi doğrulayın.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/cli/src/commands/workspace.ts; apps/cli/src/commands/config-cmd.ts; apps/cli/src/commands/ls.ts; apps/cli/src/resolver.ts; apps/cli/src/config.ts; apps/cli/tests/integration/workspace.test.ts; apps/cli/tests/unit/resolver.test.ts; ve apps/cli/README.md üzerinden çalışma alanı listeleme/seçme komutları, kayıtlı ayarlar, çözümleme önceliği, yol sözdizimi, listeleme davranışı ve tam eksik bağlam hataları doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim isteği gönderilmedi.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "dosya.dev CLI çalışma alanı",
    "dosya workspace use komutu",
    "default_workspace ayarı",
    "CLI çalışma alanı kimliği",
    "çalışma alanı yol ön eki"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
Çoğu CLI yolu bir çalışma alanına göredir. Rutin komutlar için varsayılan ayarlayın. Tek komutluk değişiklikte `--workspace` verin. Yol kendi alanını belirtmeliyse `ws_ID:` ön eki kullanın. Yükleme, taşıma, kopyalama veya silmeden önce oluşan bağlamı doğrulayın.

## Adımlar

Önce kimlik doğrulayın. Sonra erişim bilgisinin görebildiği tüm çalışma alanlarını listeleyin:

```bash
dosya workspace list
```

Tabloda **ID**, **NAME** ve **STORAGE** görünür. `ws_` ile başlayan değeri kullanın. Görünen adlar çalışma alanı kimliği olarak kabul edilmez. Betiklerde `dosya workspace list --json`, `workspaces` dizisi içeren sunucu yanıtını döndürür.

Çalışma alanına bağlı API anahtarı yalnız o alanı gösterebilir. Hesap geneli anahtar da yalnız sahibinin üye kaldığı alanları görür. Beklenen satır yoksa varsayılan seçmeden anahtarın **Erişim** değerini, mevcut üyeliği ve adresi kontrol edin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="Kimlik listeleme, varsayılan veya tek komutluk bağlam ve zararsız hedef kontrolüyle dosya.dev CLI çalışma alanı seçimi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dönen çalışma alanı kimliğini kopyalayın. Komutta nasıl belirtileceğini seçin. Veri yazmadan bilinen klasörü karşılaştırın. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Varsayılanı ayarlayıp inceleyin

Seçilen kimliği kaydedin:

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use`, CLI ayarlarına `default_workspace` yazar. `Default workspace set to …` çıktısı verir. API ile iletişime geçmez, kimliğin varlığını doğrulamaz. Ardından `dosya ls` belirleyici kontroldür. Bilinen kök klasör veya dosyayı web uygulamasındaki aynı alanla karşılaştırın.

Etkin dosyayı bulmak için `dosya config path` kullanın. Normalde `~/.dosya/config.json` veya `$XDG_CONFIG_HOME/dosya/config.json` olur. Yeniden oturum açmak doğrulama değerlerini dosyayla birleştirir. Varsayılan çalışma alanını korur.

## Varsayılanı bilinçli olarak geçersiz kılın

Yolları çözümleyen komutlarda çalışma alanı önceliği:

1. Başvurudaki açık `ws_ID:path/to/item` ön eki.
2. Komuttaki `--workspace ws_ID` veya `-w ws_ID`.
3. Kayıtlı `default_workspace`.

Örnekler:

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

`file_…` gibi ham dosya kimlikleri genel olarak adreslenebilir. Aramada çalışma alanı gerektirmez. Çalışma alanı isteyen komutlarda ham klasör kimlikleri ve adlar yine bağlam isteyebilir. Yolda bağlam yoksa çözümleyici `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.` bildirir.

`dosya ls` kendi konumsal biçimine sahiptir. `dosya ls ws_ID`, ilk argümanı `--workspace` ve kayıtlı varsayılandan önce seçer. Her komutta tek bağlam yöntemi kullanın. Böylece inceleyen kişi çakışan değerleri çözmek zorunda kalmaz.

## Yazma veya silmeden önce kontrol edin

Kullanacağınız aynı bağlamla zararsız okuma çalıştırın:

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

`workspace_id`, bilinen klasör adları ve dönen dosya kimliklerini inceleyin. Sonra aynı `--workspace` değerini yazmaya iletin:

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Otomasyonda açık `--workspace` veya `ws_ID:` ön ekini denetlemek, değişebilen makine varsayılanını kullanmaktan kolaydır. Varsayılan değişince sonraki yol tabanlı komutlar etkilenir. Mevcut dosyalar taşınmaz. Web uygulamasının etkin alanı değişmez.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Anahtarın erişimini CLI çalışma alanı seçimiyle karşılaştırmak için dosya.dev API anahtarı listesi." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>CLI çalışma alanı API anahtarının kayıtlı erişimini genişletemez. Beklenen alan yoksa veya reddediliyorsa ikisini de kontrol edin. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenmedik bağlam sorunları

**`Workspace ID required.`** `dosya ls ws_ID` sağlayın, `--workspace ws_ID` ekleyin veya `default_workspace` ayarlayın.

**Yol yanlış çalışma alanında çözümleniyor.** Önce `ws_ID:` ön ekini, sonra komut bayraklarını, sonra `dosya config get default_workspace` kontrol edin.

**Varsayılan kabul edildi ama listeleme çalışmıyor.** `workspace use` doğrulamadan yerel metin saklar. Güncel kimliği `dosya workspace list` içinden kopyalayıp yeniden ayarlayın.

**Çalışma alanı listede ama işlem 403 döndürüyor.** Seçim başarılıdır. Denenen işlem için anahtar izni, protokol erişimi, alan rolü, klasör sınırı, kilitler ve kaynak koşullarını karşılaştırın.

**İki çalışma alanında aynı dosya yolu var.** Tekrarlanabilir betiklerde `ws_ID:path` veya ham dosya kimliği kullanın. Yalnız klasör ve dosya adları hesap geneli kimlik değildir.

## Beklenen sonuç

Zararsız liste ve web uygulaması aynı çalışma alanını ve bilinen içeriği gösterir. Sonraki komutlar hedef alanı açıkça taşır veya doğrulanmış varsayılanı kullanır. Görünen adla belirsiz arama yapılmaz.

## İlgili rehberler

- [CLI kimlik doğrulama](/developers/cli-authenticate)
- [CLI adresini ve ayarlarını inceleme](/developers/cli-review-config)
- [Web uygulamasında çalışma alanı değiştirme](/account/switch-workspaces)
