---
{
  "articleId": "hc-trash-file",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı Silindi bölümüne taşıyın",
  "summary": "Dosyayı Silindi bölümüne taşıyın. Live Photo eşini dâhil edin veya dışlayın; depolama etkisini anlayıp geri alınabilir silmeyi doğrulayın.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "dosyayı çöp kutusuna taşıma",
    "çöp kutusu ve geri yükleme",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
Mevcut dosyayı silmek geri alınabilir silmedir: satır normal klasörden **Silindi** bölümüne geçer. Baytları kalıcı silmeye kadar çalışma alanının depolama alanını kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Dosyada Sil’i seçme, adı ve isteğe bağlı Live Photo eşini kontrol etme, onaylama ve Silindi’yi açmanın açık/koyu akış haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, sonraki kalıcı temizliği değil geri alınabilir ilk silmeyi gösterir. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde doğru mevcut dosyayı bulun. Adını, klasörünü ve ayrıntılarını inceleyin. Rolde `delete_any_file` veya öğeyi kendisi yüklediyse `delete_own_files` gerekir.
2. Satırın veya görüntüleyicinin menüsünden **Sil** seçin. Kilitli dosya, kilidinin açılması gereken klasördeki dosya veya kilitli WordPress yedeği içeriği reddedilir.
3. **Silinsin mi?** içinde adı doğrulayın. Öğenin çöp kutusuna taşınıp kalıcı silinene kadar depolamayı kullanacağı belirtilir.
4. Live Photo fotoğrafında **Bunu da sil [video name]** seçili kalıp kalmayacağına karar verin. Kitaplık çifti birlikte gösterse de eşlikçi ayrı bulut dosyasıdır.
5. **Sil** seçeneğini bir kez seçip **Silindi — Silindi: [name].** bildirimini bekleyin. İstek sırasında onay devre dışıdır; ikinci tıklama yeni çöpe taşınan öğeyi kalıcı silemez.
6. **Silindi** bölümünü açıp satırı bulun. İlk klasöründe görünmemelidir. Silinmiş durum için **Geri yükle** ve **Kalıcı olarak sil** işlemleri kullanılabilir olur.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Çöp kutusunun depolamadan sayıldığını belirten uyarı ve üç silinmiş kayıtla dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Normal dosya silmeden sonra kurtarma yeri Silindi görünümüdür. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Silinemezse.** API `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` veya `You don't have permission to delete this file` bildirebilir. Tekrar tekrar onaylamak yerine ilgili engeli giderin.

## Beklenen sonuç

Seçili dosya mevcut klasöründen kaybolur, **Silindi** bölümünde görünür ve kurtarılabilir kalır. Baytları hâlâ saklandığı için bu aşamada depolama kullanımı azalmaz.

## İlgili kılavuzlar

- [**Silindi** bölümünden dosya geri yükleyin](/files/restore-deleted)
- [Geri alınamaz kalıcı silmeyi anlayın](/files/permanently-delete-files)
