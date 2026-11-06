---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "tr",
  "revision": 1,
  "title": "Metin dosyasını düzenlemek için açma sorununu giderin",
  "summary": "Düzenle denetimi yoksa veya Düzenleyici kullanılamıyor bildirimi varsa 2 MiB sınırını, türü, kilidi, ham erişimi ve yükleme kurallarını kontrol edin.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts ve apps/api/src/pages/api/upload/init.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici üzerindeki düzenleme katmanı; güncel içerik yükleme, kaydetme, taslak ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "metin düzenleyicisi kullanılamıyor",
    "Tarayıcıda metin düzenleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
**Düzenle** düğmesinin yokluğu genellikle metin uygunluğundan, boyuttan veya dosyanın kilidinden kaynaklanır. Yükleme hatası iki yolda farklı görünür: düz metin/Markdown tam sayfa hata ekranı, diğer okunabilir metinler görüntüleyici katmanında **Düzenleyici kullanılamıyor** bildirimi kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Metin uygunluğunu, 2 MiB sınırını, dosya kilidini ve Düzenleyici kullanılamıyor yükleme hatasını kontrol etmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tanılama haritası, açmadan önceki uygunluk koşullarını Düzenle seçildikten sonraki hatalardan ayırır. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayrıntılar** bölümünden boyutu doğrulayın. Metin önizleme ve Düzenle tam olarak 2 × 1024 × 1024 baytla sınırlıdır. Daha büyük dosyayı indirip yerelde düzenleyin.
2. Uzantıyı veya MIME türünü kontrol edin. Desteklenmeyen ikili biçimlerin adında okunabilir karakterler olsa da metin düzenleyicisi sunulmaz.
3. Dosyanın kendi kilit modunu kontrol edin. `full_lock` dosyasında geçerli parolayla kilit açılsa bile **Düzenle** denetimi yoktur.
4. **Düzenle** varsa bir kez seçin. **Dosyalar** bölümündeki `.txt`, `.md` ve `.markdown` yüklenemezse tam sayfa hata ekranında **Yeniden dene** kalır. Diğer metinlerin katmanı, ham içerik getirme veya düzenleyici başlatma hatasında kapanıp **Düzenleyici kullanılamıyor — Metin düzenleyicisi açılamadı.** bildirir.
5. Bağlantıyı düzelttikten sonra görüntüleyiciyi yenileyip yeniden deneyin. Normal önizleme de açılamıyorsa **İndir** seçeneğini deneyin. Erişim, gizli öğe, üst klasör kilidi veya dosya bulunamaması ham baytları engelleyebilir.
6. Açılıp kaydedilemiyorsa ayrı sorun olarak ele alın. Tam sayfadaki **Bu dosya kaydedilemedi.** veya katmandaki **Kaydedilemedi**; `upload_files`, depolama alanı, uzantı ilkesi, eşzamanlılık, hedef veya kilitli yedek kurallarından kaynaklanabilir.

**Tam kilit kuralı.** Kilidi açmak, kayıtlı `full_lock` modunu değiştirmeden baytlara erişim verir. Düzenleyici bu modu her zaman dışlar. Yetkiniz varsa görüntüleyiciyi yeniden açmadan tam kilidi kaldırın veya değiştirin. Yoksa dosyayı indirip yerelde düzenleyin.

**Arayüzün teşhis etmedikleri.** Katmandaki **Düzenleyici kullanılamıyor** bildirimi, içerik getirme ve başlatma hatalarını tek mesajda toplar. Tam sayfa yükleme hatasını ve yeniden deneme denetimini gösterir. Hiçbiri dosyanın bozuk olduğunu kanıtlamaz. Düzenleyici önbelleğini sıfırlama düğmesi yoktur.

## Beklenen sonuç

Dosyayı CodeMirror’da açarsınız veya engeli belirlersiniz: desteklenmeyen metin sınıfı, 2 MiB üzeri boyut, değişmemiş tam kilit, baytlara erişim hatası ya da geçici düzenleyici yükleme sorunu.

## İlgili kılavuzlar

- [Okunabilir metin dosyalarını düzenleyin](/files/edit-text)
- [Kayıt sorunundan sonra sürüm geçmişini kullanın](/files/version-history)
