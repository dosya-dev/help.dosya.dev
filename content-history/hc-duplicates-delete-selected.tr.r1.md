---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "tr",
  "revision": 1,
  "title": "Seçili yinelenen kopyaları silin",
  "summary": "Birebir kopyaları seçip doğru dosyayı tutun; boşaltılabilir alan toplamını yorumlayın. Yalnız izin verilenleri çalışma alanı çöp kutusuna taşıyın.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts ve apps/web/src/pages/files.tsx incelendi. Etiketler, en yeni sırası, 100 grup sınırı, 500 dosyalık istekler, izin/kilit retleri, kısmi gruplar, çöp kutusu sonucu, paylaşım geçersizliği ve süren depolama kullanımı doğrulandı. Yalnız yerel kaynak kodu kanıtı; üretim dosyası silinmedi.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "seçili yinelenenleri silme",
    "yinelenen dosyaları temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
Yinelenen dosyalar sayfası tam içeriğe göre gruplar; önemli kopyayı seçmez. Taşımadan adları, klasör konumlarını, yükleyeni ve oluşturulma zamanlarını inceleyin. **en yeni**, en iyi adı, tercih edilen klasörü veya son düzenlemeyi değil en son `created_at` değerini belirtir.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Tutulacak kopyayı inceleme, seçim, tüm kopyalar uyarısı ve dosyaların dosya.dev çöp kutusuna geçişini gösteren harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Her birebir grupta tutulacak kopyayı seçin, tüm kopyaları seçili grupların uyarısını kontrol edin ve istenen kopyaların canlı listeden çıktığını doğrulayın. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Doğru çalışma alanında **Yinelenen dosyalar** bölümünü açın. Her adayın klasör düğmesiyle konumunu doğrulayın. Dosyanın bulunduğu klasörü, kökteyse **Dosyalar** bölümünü açar.
2. Konum veya ad belirleyiciyse kopyaları elle seçin. Grupta oluşturulma zamanı en yeni olanı tutmak için o grubun **En yenisi hariç tümünü seç** kontrolünü kullanın. Sayfadaki kontrol bu seçimi tüm gösterilen gruplara uygular.
3. Seçimi tekrar inceleyin. **Temizle** mevcut seçimi kaldırır. **en yeni** satırını seçmek mümkündür; otomatik seçim yanlış dosyayı silmeye karşı koruma değildir.
4. **_N_ dosyayı çöp kutusuna taşı** düğmesine basın. Onay başlığı dosya sayısını tekrarlar; seçili grupların boşaltılabilir bayt toplamını gösterir.
5. Kırmızı **_N_ grupta TÜM kopyaları seçtiniz. Bu dosyaların çöp kutusu dışında hiçbir kopyası kalmayacak.** uyarısında durun. Tüm canlı kopyaları kaldırmak amaçlanmıyorsa her grupta en az bir satırın işaretini kaldırın.
6. **Çöp kutusuna taşı** düğmesine basın. Tarayıcı istekte en fazla 500 dosya kimliği gönderir; fazlasını sıralı isteklere böler. Ayrılmadan sonucu bekleyin.
7. **Yinelenen dosyalar** ve **Dosyalar → Silindi** bölümlerinde taşınanı doğrulayın. Başarılı web iletisi **Çöp kutusuna taşındı** der ve seçili dosya sayısını bildirir.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Tutulacak kopya için kutular, en yeni işareti, içeren klasör bağlantıları ve zaman damgaları gösteren birebir dosya grubu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Grup görünümü doğru kopyayı tutma kararını destekler. Aynı baytlar tek başına yararlı konumu veya adı belirlemez. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu işlem çöp kutusuna taşır. Seçili satırlar normal klasörlerden çıkar, doğrudan paylaşım bağlantıları geçersiz kılınır. Elle veya zamanlanmış kalıcı silmeye kadar **Silindi** bölümünden kurtarılabilirler. Çöpte depolama kullanımı sürer. Onaydaki **_X_ alan boşaltılır** cümlesi, kalıcı silmeden sonra boşaltılabilecek yinelenen baytları anlatır; çöpe taşımak kullanımı hemen düşürmez.

Sunucu rolü dosya bazında uygular. **Herhangi bir dosyayı sil** her görünür kopyayı; **Kendi dosyalarını sil** yalnız mevcut üyenin yüklemelerini kapsar. Güncel ekran, yalnız kendi dosyasını silebilen üyeye iş arkadaşının satırını da seçtirebilir. Başarı bildirimi API’nin taşınan sayısını değil istenen sayıyı kullanır. Karışık yükleyenlerin temizliğinden sonra listeyi mutlaka doğrulayın.

Görünür canlı dosyalardan herhangi birinin kendi kilidi varsa grup reddedilir: `This file is locked and cannot be deleted`. Açılmamış parolalı üst klasör `This file is inside a locked folder. Unlock the folder to delete it.` döndürür. Kök klasörle sınırlı üye ağacı dışından kimlik gönderemez. Göremeyen üyeler için gizli dosyalar sessizce çıkarılır.

Sonraki 500 dosyalık grup hata verirse öncekiler çöpe taşınmış olabilir. Sayfa **Silinemedi.** gösterip veriyi yeniler. Tüm seçimi tekrarlamak yerine **Silindi** ile kalan grupları karşılaştırın. Geri yükleme dosya satırlarını döndürür; geçersiz paylaşım bağlantılarını yeniden oluşturmaz.

## Beklenen sonuç

Yalnız izin ve kısıt kontrollerinin kabul ettiği dosyalar **Silindi** bölümüne taşınır. İstenen her grupta incelenmiş en az bir kopya kalır; sayfa toplamları yeniden hesaplar. Depolama kullanımı yalnız kalıcı silmeden sonra düşer.

## İlgili kılavuzlar

- [Birebir yinelenen dosyaları inceleyin](/files/review-duplicates)
- [Silinen dosyaları geri yükleyin](/files/restore-deleted)
