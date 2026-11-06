---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör adı çakışmasını çözün",
  "summary": "Benzersiz ad seçip dosya.dev’in otomatik geri yükleme eklerini anlayarak oluşturma, adlandırma, taşıma veya geri yüklemede klasör adı çakışmasını çözün.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts ve çakışma testleriyle yerelde incelendi. Bu belge güncellemesinde üretim davranışı test edilmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "klasör adı çakışması",
    "klasör yönetimi",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
dosya.dev aynı üst klasörde belirli adda tek mevcut klasöre izin verir. Oluşturma, yeniden adlandırma, taşıma ve geri yükleme çakışmayı farklı çözer. Doğru çözüm mesajı üreten işleme bağlıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Oluşturma, yeniden adlandırma, taşıma ve Silindi’den geri yüklemede klasör çakışması karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oluşturma mevcut yolu kullanır; adlandırma ve taşıma çakışmayı reddeder; geri yükleme uygun numaralı ad seçer. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Tam gezinti yolunu karşılaştırın. Farklı üst klasörlerde aynı ad kullanılabilir.
- Klasör adının baş/son boşlukları temizlenir. En fazla 100 karakterdir; `.`, `..` olamaz, `/`, `\` veya kontrol karakteri içeremez.
- Oluşturma alanı en fazla 500 karakterlik yol kabul eder. Eğik/ters eğik çizgi ada dâhil olmaz; yolu klasör bölümlerine ayırır.
- Sunucu aynı üstteki adları SQLite’ın harf büyüklüğüne duyarlı `BINARY` karşılaştırmasıyla eşleştirir. `Foo` ve `foo` ayrı adlardır. Hangi klasörün çakıştığını kontrol ederken harf büyüklüğünü dikkate alın.

## Adımlar

1. İşlemi belirleyip kuralını kullanın:
   - **Yeni klasör oluştur:** mevcut yol başarılı olur; mevcut yaprak döner. `created_count` sıfır olabilir; kopya oluşmaz.
   - **Yeniden adlandır:** **A folder with this name already exists in this folder** ile değişiklik reddedilir.
   - **Klasöre taşı:** kaynak değişmeden **A folder with this name already exists in the target folder** döner.
   - **Geri yükle:** önce asıl adla; sonra `name (2)`, `name (3)` ile `name (99)` arasından otomatik geri yüklenir. Olağan dışı büyük çakışma kümesinde zaman damgası eklenir.
2. Adlandırma/taşıma reddinde hedef üst klasörü açın. İstenen adı hangi klasörün tutacağını belirleyin.
3. Birine anlamlı benzersiz ad verin. Yeniden adlandırma tek bölüm kabul eder; geçici eğik çizgili metin kullanmayın.
4. İlk taşıma/adlandırmayı yeniden deneyip üst klasörü yenileyin.
5. Geri yüklemeden sonra **Geri yüklendi** bildirimindeki gerçek adı okuyun. Kurtarılan ağacı o adla bulun.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Hedef üstte çakışmayı çözmeden önce klasör adları görünen dosya.dev hedef seçici." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Adı değiştirmeden hedefin kendisini inceleyin. Başka yerde benzer ad olması bu çakışmayı oluşturmaz. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Üst klasörde her ada tek mevcut satır vardır. Reddedilen adlandırma/taşıma bir şey değiştirmez. Oluşturma yolunu yeniden kullanmak klasörü ve içeriğini korur. Geri yükleme, alt ağacı koruyup yalnızca köküne aynı üstte boşta olan ad atar.

## Sorun giderme

- **Eşzamanlı istekten sonra klasör var deniyor.** Nadir yarış **A folder named “…” already exists here** döndürebilir. Yenileyin. İstenen yol varsa tekrar oluşturmak yerine açın.
- **Ad, çakışma kontrolünden önce reddediliyor.** **Ad gerekli**, **Name too long (max 100)**, **Ad geçersiz karakterler içeriyor. Bunları kaldırın.** veya sorunu içeren bölümü belirten oluşturma yolu mesajlarına uyun.
- **Hedefin adı değişse de taşıma olmuyor.** Kaynağın kendisine veya altına taşınmadığını, seçicinin ağacını yenilediğini doğrulayın.
- **Geri yükleme çalışma alanı kökünü kullandı.** İlk üst klasör hâlâ silinmiş veya artık yoktur. Üst klasörü geri yükleyin/oluşturun; kurtarılan klasörü oraya taşıyın.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)
