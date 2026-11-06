---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "tr",
  "revision": 1,
  "title": "Yerine geçecek dosyayı yeni sürüm olarak yükleyin",
  "summary": "Yeni sürüm yükle ile dosyayı değiştirin; yükleme panelini izleyin. Aynı dosya kimliğinde daha yüksek sürüm numarasını doğrulayın; eşzamanlı işlem sınırlarını dikkate alın.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts ve apps/web/src/components/file-viewer.tsx ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "yerine geçen dosyayı sürüm olarak yükleme",
    "Sürüm geçmişi işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**Yeni sürüm yükle**, seçili yerel dosyayı mevcut bulut dosyasının kimliğiyle ortak yükleme yürütücüsüne gönderir. Bu akışta yerel ad, ikinci bulut kaydı oluşturmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Yeni sürüm yükle’yi seçme, tek yerel dosya seçme, yükleme panelini izleme ve yeni En yeni satırını kontrol etmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yerine dosya yükleme akışı yeni baytları eklerken bulut kaydını korur. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde hedef bulut dosyasını ad, konum, ayrıntı ve güncel sürümle doğrulayın. Bağlam menüsü işleminin görünmesi için `upload_files` gerekir.
2. Hedef menüsünden **Yeni sürüm yükle** seçin. Gizli dosya seçici hedef için tek yerel dosya kabul eder.
3. Yerine geçecek dosyayı seçin. Hemen **Sürüm yükleniyor — Yükleniyor: [local name]. Yükleme panelinden takip edebilirsiniz.** görünür.
4. Uygulamayı açık tutun. İlerleme, iptal veya sürdürme için yükleme panelini kullanın. Ortak yürütücü, ayarlı eşik üzerinde çok parçalı aktarım kullanır; plan, depolama alanı, uzantı, üye ve eşzamanlılık sınırlarını uygular.
5. Bitince hedefi yeniden açıp **Sürümler** seçin. Yeni en yüksek satır **En yeni** olmalıdır. Bulut dosyası ilk kimliğini ve listedeki kaydını korur.
6. Yeni satırı önizleyip boyut, MIME davranışı ve içeriği karşılaştırın. Başarısızsa gereksiz tekrar denememek için yerel dosyayı yeniden seçmeden paneli inceleyin.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="v3 En yeni ve korunan iki eski satırla tek bulut dosyasını gösteren sürüm inceleme paneli." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Başarılı yükleme, aynı dosyanın zaman çizelgesine yeni numaralı satır ekler. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Eşzamanlı işlem sınırı.** Yükleme API’si `expected_version` destekler; eski durumdaki istemcileri reddedebilir. Ancak bu Dosyalar işlemi kuyruğa yalnızca çalışma alanı kimliği, hedef dosya kimliği ve seçili dosyayı ekler. Seçici açılmadan görülen sürüme sabitlemez. Başkaları eşzamanlı yükleyebiliyorsa bitince En yeni’yi yeniden inceleyin.

## Beklenen sonuç

Mevcut bulut kaydı yeni En yeni sürümü kazanır; öncekileri ve aynı dosya kimliğiyle erişimi korur. Aynı adda ayrı dosya satırı eklenmez.

## İlgili kılavuzlar

- [Hedefin tüm sürümlerini inceleyin](/files/version-history)
- [Dosya ayrıntılarında kayıt kimliğini doğrulayın](/files/file-details)
