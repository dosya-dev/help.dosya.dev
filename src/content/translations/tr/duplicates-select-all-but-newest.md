---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "tr",
  "revision": 1,
  "title": "En yeni kopya dışındaki yinelenenleri seçin",
  "summary": "En yenisi hariç tümünü seç ile başlayın. Her grupta oluşturulma sırasını inceleyip tek yararlı kopyayı çöpe taşımaktan kaçının.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/duplicates.tsx, apps/api/src/lib/duplicates/group.ts ve apps/api/src/pages/api/files/batch-delete.ts incelendi. Üretimde silme yapılmadı.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "en yeni dışındaki yinelenenleri seçme",
    "yinelenen dosyaları temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**En yenisi hariç tümünü seç**, gruplardaki eski kayıtları işaretleyip oluşturulma sırasındaki ilk kaydı boş bırakır. Seçim kolaylığıdır; seçilmeyen dosyanın doğru kopya olduğunu kanıtlamaz.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="En yenisi hariç tümünü seç kullanımı, kutuların incelenmesi ve tutulacak en yeni kopyanın seçilmediğini doğrulama haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, çöp kutusu onayından önce incelenmesi gereken toplu seçimi gösterir. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**“En yeni” nasıl belirlenir?** Dosyalar azalan `created_at` değerine, zaman eşitse dosya kimliğine göre sıralanır. İşaret atanırken klasör önemi, yorumlar, paylaşımlar, ad açıklığı veya insan tercihi karşılaştırılmaz.

## Adımlar

1. **Yinelenen dosyalar** bölümünde çalışma alanı toplamını ve görünen grupları inceleyin. En çok alan boşaltabilecek en fazla 100 grup gösterilir.
2. Sayfadaki **En yenisi hariç tümünü seç** seçeneğini veya daha dar kapsam için gruptaki aynı kontrolü kullanın.
3. Her işaretli satırı inceleyin. `newest` kaydı boş kalmalı, eski kopyalar seçilmelidir. Hâlâ asıl çalışma kopyası olan eski dosyanın işaretini kaldırın.
4. Ad ve tarihler işte kullanımını açıklamıyorsa dosyaların bulunduğu klasörleri açın. Seçim dosyayı değiştirmez.
5. Toplam **N dosyayı çöp kutusuna taşı** düğmesini ve boşaltılabilir alanı okuyun. **N grupta TÜM kopyaları seçtiniz. Bu dosyaların çöp kutusu dışında hiçbir kopyası kalmayacak.** uyarısında durun; tutulacak en az bir kopyanın işaretini kaldırın.
6. Yalnız ayrı çöp kutusu onayını kullanmak istiyorsanız devam edin. **Temizle**, mevcut kutu seçimini temizler.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="İki grubun üstünde En yenisi hariç tümünü seç kontrolü ve birebir kopyaların yanında kutular görünen Yinelenen dosyalar görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel, toplu seçimin başlangıcını ve elle incelemede kullanılabilen dosya ayrıntılarını gösterir. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Temizlemeyi onaylarsanız.** İletişim kutusu **N dosya çöp kutusuna taşınsın mı?** ve **X alan boşaltılır. Dosyalar çöp kutusuna taşınır ve oradan geri yüklenebilir.** der. İstekler 500’lük gruplarla gönderilir. Sonraki grup hata verirse öncekiler çöpte kalabilir; tüm işlemi atomik varsaymadan sonucu doğrulayın.

**Kurtarma.** Seçili dosyalar çöp kutusuna taşınır; saklama süresi izin verdiği sürece geri yüklenebilir. Geri yüklenenin etkin işe dönüp dönmeyeceğini değerlendirirken eski klasör bağlamı önemlidir.

## Beklenen sonuç

Kısayol, kapsadığı her grupta oluşturulma sırasındaki en yeni kopyayı seçmeden bırakır ve eskileri seçer. Çöpe taşımadan önce her kutunun seçili kalıp kalmayacağına siz karar verirsiniz.

## İlgili kılavuzlar

- [Seçmeden her birebir grubu inceleyin](/files/review-duplicates)
- [Yanlış temizlemeden sonra kopyaları geri yükleyin](/files/restore-deleted)
