---
{
  "articleId": "hc-version-vs-copy",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya sürümünü kopyalanmış dosyadan ayırın",
  "summary": "Yeni sürümü kopya kayıttan dosya kimliği, klasör konumu, bağımsız zaman çizelgesi, yükleyen, kaynak ve sonraki düzenleme geçmişleriyle ayırın.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts ve apps/api/src/pages/api/files/[id]/copy.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "sürüm ile kopya farkı",
    "Sürüm geçmişi işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Sürüm, tek dosya kimliğine ve tek **Sürümler** çizelgesine aittir. İki kayıt başta aynı bayt ve ada sahip olsa bile **Kopyala**, kendi kimliği ve sonraki geçmişi olan başka dosya kaydı oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Aynı adlı iki kaydı bulma, ayrıntıları ve sürüm çizelgelerini karşılaştırma, kopyayı belirlemenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita yalnızca dosya adını değil kalıcı kayıt kimliğini kullanır. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İki aday kaydı bulun. Her birinin klasör/grup bağlamını kaydedip ayrı açın. Aynı ad incelemenizi tek kayda indirgemesin.
2. URL veya bilgi alanından dosya kimliklerini karşılaştırın. Farklı kimlik ayrı kayıt demektir. Sürüm satırları ait oldukları dosyanın kimliğini değiştirmez.
3. Her kayıtta **Sürümler** bölümünü açın. Yerine dosya yüklemek tek çizelgeyi ilerletir; kopya bağımsız başlar ve gelişir.
4. Destekleyici kanıt olarak **Oluşturulma tarihi**, **Değiştirilme tarihi**, **Yükleyen** ve **Kaynak** alanlarını karşılaştırın. Kopyalama, kaynak zaman damgalarını ve içerik özetini içeride korur; yeni kayıtta kopyalayan istemci ve kişiyi kaydeder.
5. Yalnızca gerekirse zararsız test yapın. Gözden çıkarılabilir olduğunu bildiğiniz kopyaya küçük bir yeni sürüm yükleyip yalnızca onun Sürümler sayısının değiştiğini doğrulayın.
6. Belirledikten sonra test kaydını kaldırın veya eski baytlarını geri yükleyin. Kimlik ve çizelge kesinleşmeden iki adayı da kalıcı olarak silmeyin.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Tek dosya kimliği için v1’den v3 En yeni’ye üç satırlık tek zaman çizelgesi gösteren Sürümler paneli." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Paneldeki her satır tek dosya kaydına aittir. Kopyanın inceleme paneli ve dosya kimliği ayrıdır. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Taşımak da farklıdır.** Taşımak aynı dosya kaydının yalnızca klasör referansını değiştirir. Kimliği ve sürüm çizelgesi sürer. **Kopyala** başka kayıt oluşturur; **Yeni sürüm yükle** mevcut kayda bayt ekler.

## Beklenen sonuç

Eşleşen ad veya baytlara dayanmadan kimlikler ve sürüm geçmişleriyle hangi kaydın ilk çizelgeyi sürdürdüğünü, hangisinin bağımsız kopya olduğunu söyleyebilirsiniz.

## İlgili kılavuzlar

- [Dosyanın tam sürüm çizelgesini inceleyin](/files/version-history)
- [Kimlik ve konum ayrıntılarını okuyun](/files/file-details)
