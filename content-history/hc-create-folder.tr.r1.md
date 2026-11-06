---
{
  "articleId": "hc-create-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü doğru çalışma alanında oluşturun",
  "summary": "Doğru dosya.dev çalışma alanında tek klasör veya iç içe yol oluşturun. Ad sınırlarına uyup kilitli, gizli veya kısıtlı konumlardan kaçının.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts ve packages/shared/src/validation/policy.ts ile yerelde incelendi. Bu belge güncellemesinde üretim test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/files.tsx handleCreateFolder incelendi. Başarı, yaprağa otomatik gitmek yerine mevcut listeyi yeniler. Grup ekleme, iç içe yolda bile dönen yaprak kimliğini kullanır. apps/api/src/pages/api/folders/index.ts üzerinden iç içe oluşturma doğrulandı. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "klasör oluşturma",
    "klasör yönetimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Yeni klasör oluştur**, tek istekte bir klasör veya birkaç iç içe düzey oluşturabilir. İlk eksik bölümün yerini etkin çalışma alanı ve mevcut klasör belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="Mevcut gezinti yolu altında iç içe Projects Q2 Designs yolu gösteren dosya.dev Yeni klasör oluştur iletişim kutusu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oluşturma alanı, eğik çizgiyle ayrılan metni yol sayar. Yalnızca henüz bulunmayan bölümleri ekler. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- İstenen çalışma alanını seçip üst klasörü açın. Klasöre sınırlandırılmış üye kökte oluşturursa üyeliğinin kök klasörüne yönlendirilir.
- Rolde `create_folders` gerekir. Yoksa web/mobilde **Yeni klasör** gizlenir veya API **You don’t have permission to create folders** döndürür.
- Tam yazılan yol en fazla 500 karakterdir. Korunan her bölüm en fazla 100 karakterdir; `.`, `..` olamaz veya kontrol karakteri içeremez. Ayırıcılar arasındaki boş parçalar yok sayılır.
- `/` ve `\` düzeyleri ayırır. Örneğin `Projects/Q2/Designs`, en fazla üç iç içe klasör oluşturur.

## Adımlar

1. **Dosyalar** bölümünde çalışma alanı seçicisini ve gezinti yolunu doğrulayıp **Yeni klasör** seçin.
2. **Yeni klasör oluştur** içinde tek ad veya iç içe yol yazın. Web’in örnek metni **ör. Brand Assets veya Projects/Q2/Designs** olur.
3. **Oluştur** düğmesine veya Enter tuşuna basın. Mevcut üstten başlanır; mevcut bölümler kullanılıp eksikler oluşturulur.
4. **Klasör oluşturuldu.** bildirimini bekleyin. Grup görünümünde oluşturma çalışma alanı kökünde başlar. Ayrı takip isteği başarılı olursa dönen yaprak gruba eklenir. İç içe yolda yaprak, kökten birkaç düzey aşağıda olabilir.
5. Dönen yaprağı açıp gezinti yolunu kontrol edin. İç içe yolda her ara düzeyi bir kez doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Oluşturma sonrası üstü ve iç içe düzeyleri doğrulamak için dosya.dev klasör hiyerarşisi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Gezinti yolu ve ağaç, ilk yol bölümünün nerede başladığını ve hangi yaprağın döndüğünü doğrular. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Son klasör istenen üstte bulunur; hiyerarşiyi izleyip açın. Mevcut bölümler ve içerikleri değişmez. Yeni üst bölümler istenen alt klasörleri içerir; yeni yaprakta henüz dosya yoktur. Aynı tam yolun tekrar isteği `created_count: 0` ile başarılı olup kopya yerine mevcut yaprağı döndürebilir.

## Sorun giderme

- **“Path too long (max 500 chars).”** Ayırıcılar dâhil tam iç içe yolu kısaltın.
- **“Folder name ‘…’ is too long (max 100 chars)” veya “Folder name ‘…’ contains invalid characters.”** Belirtilen bölümü düzeltip yeniden gönderin.
- **“Parent folder not found.”** Görünen üst silinmiş veya erişilemez olmuştur. Mevcut gezinti yoluna dönüp iletişim kutusunu açın.
- **Kilit istemi veya `folder_locked` reddi var.** Üst zincirin kilidini açın. Geçerli kilit açma durumu olmadan tam kilitli klasörde yeni içerik oluşturulamaz.
- **Klasör var ama grupta yok.** Ayrı gruba ekleme isteği başarısız olsa da oluşturma tamamlanmıştır. Kökten oluşturulan yolu izleyip dönen yaprağı bulun; klasörü yeniden gruba ekleyin.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)
