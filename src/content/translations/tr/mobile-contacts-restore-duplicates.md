---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "tr",
  "revision": 1,
  "title": "Geri yüklemede yinelenen kişilerden kaçının",
  "summary": "dosya.dev her kişi kartını önizleme, birleştirme veya tekilleştirme olmadan ekler. Yanlışlıkla yinelenen geri yüklemeyi önlemek için önce VCF’yi ve telefonu denetleyin.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "mobil kişiler geri yükleme yinelenenler",
    "ileri mobil kişi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
dosya.dev kişi geri yüklemesinde yinelenen kişi önizlemesi, eşleme kuralı, birleştirme veya mevcutları atlama denetimi yoktur. VCF’deki her kartı ayrıştırıp her biri için sistemin kişi ekleme API’sini çağırır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Geri yüklemeden önce incelemeyi, mevcut kişilerin birleştirilmediği uyarısını, tek geri yüklemeyi, sonuç sayılarını ve telefonda temizliği gösteren kişi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce VCF ve adres defterini inceleyin. Bir kez geri yükleyip kesin sayıları okuyun. dosya.dev tekilleştirmediğinden Kişiler uygulamasında temizleyin. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Aynı dosyayı iki kez geri yüklemek her kişiden ikinci kopya oluşturabilir. Kısmi geri yüklemede bazıları eklenip bazıları başarısız kalabilir. Tüm dosyayı hemen yeniden denemek başarıyla eklenen kişilerin yinelenmesine neden olabilir.

## Adımlar

1. VCF’yi dosya.dev’de açın. **_N_ kişiyi görüntüle** ile sayı, ad, telefon ve e-postaları inceleyin.
2. Başlamadan önce ayırt edici birkaç kaydı telefonun Kişiler uygulamasıyla karşılaştırın.
3. Etkin çalışma alanını ve doğru VCF’yi doğrulayın. Kişiler ekranı aksi hâlde en yeni yedeği otomatik seçer.
4. **En yeni yedekten geri yükle** veya **Diğer işlemler** → **Telefona geri yükle** seçeneğine yalnızca bir kez dokunun.
5. Başka bir işlemin güvenli olup olmadığına karar vermeden **_N_ kişi eklendi, _M_ kişi eklenemedi.** sonucunu aynen kaydedin.
6. Eklenenleri inceleyip birleştirmek için telefonun yinelenen kişi araçlarını kullanın. dosya.dev toplu işlemi geri alamaz veya birleştiremez.

### Kısmi hatada ne olur?

Kişiler sırayla işlenir. Başarılı her ekleme telefonda kalır. Başarısız ekleme hata sayısını artırır, döngü sonraki kartla sürer. İşlem bütünlüğü veya otomatik geri alma yoktur.

Yeniden denemeden önce Kişiler uygulamasında hangi kayıtların görünüp hangilerinin görünmediğini belirleyin. İzin reddedildiyse önce Kişilere erişim izni verin. Başarılı alt kümeyi denetlemeden tekrarlamak kayıtları çoğaltabilir.

### Karşılaştırmanın sınırları

Yedek; ad, telefon, e-posta ve etiketleri saklar. İki kartın aynı kişi olduğunu kanıtlayacak kalıcı dosya.dev kişi kimliği taşımaz. Bu yüzden farklı telefonlu benzer adları otomatik birleştirmek güvenli değildir.

## Beklenen sonuç

dosya.dev’in ekleyebildiği her ayrıştırılabilir kart yeni telefon kişisi olur. Bildirim başarı/hata sayılarını verir. Mevcut kişiler değişmez. Ancak yinelenenler oluşabilir; telefonun Kişiler araçlarıyla incelenmeli veya birleştirilmelidir.

## İlgili rehberler

- [Kişileri yedekleme](/files/contacts-backup)
- [Kişileri geri yükleme](/files/contacts-restore)
