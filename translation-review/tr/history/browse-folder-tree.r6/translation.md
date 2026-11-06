---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "tr",
  "revision": 1,
  "title": "Derin klasör ağacına göz atın",
  "summary": "Dosyalar gezinti yolunu ve hedef ağaçlarını kullanın; klasörleri gerektiğinde genişletip 250 ms sonra arayın. Rol izin kapsamını ve 50 sonuç sınırını gözetin, hedefi onaylayın.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "draft",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx ve apps/web/src/lib/folders.ts üzerinden yerel olarak doğrulandı. Üretim ortamında gezinme yeniden sınanmadı.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "klasör ağacına göz atma",
    "klasör yönetimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "0368ac91084b5478d057143d01963ef9ab68fc02cb16e40d80d7d339d66be1f5"
}
---
dosya.dev klasörleri birbiriyle ilişkili iki arayüzde sunar: ana **Dosyalar** görünümü her seferinde bir konumu açıp gezinti yolunu gösterirken taşıma ve kaydetme iletişim kutularında isteğe bağlı yüklenen bir hedef ağacı bulunur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Dosyalar içinde gezinme akışı: gezinti yolunu takip edin, seçicideki klasörleri gerektiğinde genişletin, 250 ms gecikmeden sonra arayın, doğru hedefi seçin ve bir kez onaylayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Klasörlerde gezinme akışı: Dosyalar gezinti yolunu takip edin, seçicideki klasörleri genişletin, 250 ms gecikmeden sonra arayın, doğru hedefi seçin ve bir kez onaylayın. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

### Başlamadan önce

- Etkin çalışma alanını doğrulayın. **Kök**, mevcut rolünüzün erişebildiği en üst konum anlamına gelir; klasörle sınırlandırılmış üyeler kendilerine atanmış başlangıç konumunun dışına çıkamaz.
- Kilitli, gizli veya başka bir nedenle erişilemeyen dallar görünmeyebilir ya da erişim reddedilebilir.
- Klasörleri açmak ve seçmek salt okunurdur; dosyalar ancak **Buraya taşı** veya **Buraya kaydet** gibi bir işlem onaylandığında değişir.

## Adımlar

1. **Dosyalar** içinde bir klasör satırını açın. İçerik bölmesi o klasöre geçer ve gezinti yoluna klasör adı eklenir.
2. Her klasör düzeyinde ilerleyin. Bilinen bir üst konuma dönmek ve görünen bölmenin beklenen yola ait olduğunu doğrulamak için gezinti yolunu kullanın.
3. Taşıma veya kaydetme işlemi seçici açtığında **Kök** ya da görünür bir klasörü genişletin. Tüm çalışma alanı ağacını indirmek yerine alt klasörler gerektiğinde bir düzey olarak yüklenir.
4. Hiyerarşi uzunsa **Klasör arayın…** alanına yazın. Arama, girişten 250 ms sonra başlar ve üst klasör bağlamıyla birlikte sunucudan en fazla 50 eşleşme döndürür.
5. Tam hedef klasör satırını seçin. Klasör oluşturma izniniz varsa **“ad” adlı yeni klasör** veya **Kökte yeni klasör** seçeneğini kullanın; işlem başarılı olursa **Klasör oluşturuldu.** iletisi ve **“ad” kullanıma hazır.** metni gösterilir.
6. Onay düğmesine basmadan önce vurgulanan klasörü ve gezinme izini kontrol edin. Onaylamadan önce iletişim kutusunu kapatmak dosyaları değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Klasöre taşı iletişim kutusunda Klasörlerde ara, Kök, seçili Projeler, iki kardeş klasör, Projeler'de yeni klasör, İptal ve Taşı seçenekleri gösteriliyor." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Gösterilen seçicide **Kök** altındaki **Projeler** klasörü vurgulanır; görünür **Taşı** düğmesine basılana kadar hiçbir şey taşınmaz. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

### Boş ve hata durumları

Yüklenmemiş boş bir dal **Henüz klasör yok** iletisini gösterir. Arama sonucu **“Sorguyla eşleşen klasör yok”** diyebilir. Klasör oluşturma başarısız olursa **Klasör oluşturulamadı** gösterilir. Seçici açıkken rol veya kilit durumu değiştiyse eski satırın hâlâ yazılabilir olduğunu varsaymayın; çalışma alanını yenileyip yolu yeniden oluşturun.

Seçicide klasör seçmek ana Dosyalar konumunu değiştirmez. Ana bölmede gezinmek de bekleyen taşıma veya arşiv kaydetme işlemini gerçekleştirmez.

## Beklenen sonuç

Dosyalar gezinme izi açık olan içerik konumunu belirtir; seçici ise erişebildiğiniz hedefi vurgular. Ayrı bir onay başarıyla tamamlanana kadar hiçbir nesnenin konumu değişmez.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya veya klasörleri taşıyın ve yeniden adlandırın](/files/move-and-rename)
