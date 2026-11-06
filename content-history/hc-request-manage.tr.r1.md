---
{
  "articleId": "hc-request-manage",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteğini düzenleyin veya kapatın",
  "summary": "Dosya isteğinin yönerge, parola, son tarih, hedef veya sınırlarını değiştirin. Gelen dosyaları kaybetmeden isteği güvenle geçersiz kılın.",
  "category": "sharing",
  "articleSlug": "manage-file-request",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/file-request-detail.tsx, apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/notifications/requests.ts ve odaklı istek yolu testleri üzerinden yerel kaynak incelemesi yapıldı. Sahip etiketleri, rol kontrolleri, düzenlenebilir alanlar, son tarih bildirimleri, hedef kapsamı/gizlilik/tam kilit retleri, tamamlanan ve sürmekte olan ayrılmış kontenjanları içeren dosya sayısı, sahibin çöp kutusuna silmesiyle herkese açık kalıcı geri çekmenin farklı sayaç etkileri, sonlanmış geçersiz kılma, kapalı sayfanın başlığıyla API hatası ayrımı, hesaba bağlı bir saatlik kişisel kilit açma, gelen dosyaların korunması ve mevcut çok parçalı oturumların kayıtlı hedeflerini koruması doğrulandı. Mevcut düzenleme ve geçersiz kılınmış durum görüntüleri incelendi; hâlâ doğru.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-change-destination",
    "hc-request-recipients",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "dosya isteği ayarlarını düzenle",
    "müşteri yükleme isteğini kapat",
    "dosya isteği bağlantısını geçersiz kıl",
    "dosya isteği hedefini değiştir",
    "dosya isteği geçerlilik süresini uzat",
    "müşteri yüklemelerini durdur"
  ],
  "sourceRevision": 2,
  "sourceHash": "8a061cbcd2e6923d86ab3f61f08779ae68c97ef5f64592dc992b1fff8166298c"
}
---
**Dosya istekleri** sayfasında isteği seçin. Yeni gönderimler için **Düzenle**, herkese açık yükleme URL’sini kalıcı olarak kapatmak için **Geçersiz kıl** seçeneğini kullanın. Gelen dosyalar normal çalışma alanı dosyalarıdır. İki işlem de bunları taşımaz veya silmez.

## Başlamadan önce

- İsteğin yanındaki durumu kontrol edin: **Etkin**, **Süresi doldu** veya **İptal**.
- Tutmak istediğiniz aktarımın tamamlanmasını bekleyin. Her çok parçalı adım isteği yeniden denetler. Geçersiz kılmak veya süreyi bitirmek tamamlanmamış büyük yüklemeyi durdurabilir.
- Hedefi ve sunucudaki yükleme sayacını not edin. **Dosya sayısı sınırı**, tamamlanan gönderimlerin yanında süren yüklemelerin ayırdığı kontenjanları da içerir. Bu yüzden görünen gelen dosya satırları, uygulanan sayıdan az olabilir.
- Tüm paylaşımları yönetebilen roller, iş arkadaşlarının isteklerini düzenleyebilir. Yalnızca kendi paylaşımlarıyla sınırlı rol, kendi oluşturduklarını yönetebilir. Görüntüleyen normalde iki işlemi de görmez.
- Son tarih, parola, hedef veya yükleme kurallarını değiştirmek **Dosya yükle** iznini de gerektirir. Bu ayarlar dış ziyaretçilere yükleme izni verir. Oluşturan kişi izni sonradan kaybetse de başlığı/mesajı değiştirebilir veya kendi isteğini geçersiz kılabilir.

## Adımlar

### İsteği düzenleyin

1. **Dosya istekleri** sayfasını açıp istek başlığını seçin. Hedef çalışma alanını doğrulayın.
2. **Düzenle** seçeneğini seçin. Geçersiz kılınan istekte Düzenle yoktur.
3. Sonraki denemelere uygulanacak alanları değiştirin:
   - **Başlık (isteğe bağlı)** ve **Mesaj (isteğe bağlı)**, herkese açık yönergeleri değiştirir.
   - **Parola**, en az sekiz karakterli yeni değer kabul eder. Geçerli parolayı korumak için **Korumak için boş bırakın** alanını boş bırakın veya parolasız yapmak için **Parolayı kaldır** seçeneğini seçin.
   - **Sona erme**, duruma göre **Mevcut değeri koru**, **Hiçbir zaman**, **1 gün**, **7 gün**, **30 gün**, **90 gün** seçeneklerini sunar. Son tarihi değiştirmek kayıtlı alıcılara tarih değişikliği bildirimi gönderir. Diğer düzenlemeler bu bildirimi göndermez.
   - **Yükleme hedefi**, yeni başlatılan yüklemeleri seçili klasöre gönderir. Önceden başlatılmış çok parçalı oturum, ilk hedefini koruyup orada tamamlanabilir. Önceki tamamlanmış dosyalar da yerinde kalır.
   - **Gelişmiş ayarlar**, **İzin verilen uzantılar**, **En büyük dosya boyutu (MB)**, **Dosya sayısı sınırı** alanlarını içerir. Değeri temizlemek isteğe özel kısıtlamayı kaldırır. Sahip hesabın planı ve alanın toplam depolama sınırı yine uygulanır.
4. **Değişiklikleri kaydet** seçeneğini seçip **İstek güncellendi — Değişiklikleriniz kaydedildi.** mesajını bekleyin.
5. Herkese açık URL’yi gizli pencerede yenileyin. Yönergeleri doğrulayın. Uygunsa yeni kurallara uyan zararsız dosya seçin.

<figure class="help-screenshot">
  <a href="/screenshots/request-edit-controls-2026-10-12.webp">
    <img src="/screenshots/request-edit-controls-2026-10-12.webp" alt="Müşteri yönergeleri, parola, son tarih, yükleme hedefi, izinli uzantılar, dosya boyutu ve sayı sınırını değiştiren İsteği düzenle penceresi." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sahibin <strong>İsteği düzenle</strong> penceresi, sonraki müşteri denemelerinin yönergelerini ve kabul kurallarını değiştirir. Mevcut parola alanını boş bırakmak o parolayı korur. <a href="/screenshots/request-edit-controls-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Yükleme URL’sini kapatın

1. Etkin isteğin başlığına dönüp **Düzenle** yanındaki **Geçersiz kıl** seçeneğini seçin.
2. Rozette **İptal** yazmasını bekleyin. Kayıtlı alıcılara isteğin bittiği bildirilir. E-posta gönderimi durum değişikliğinden sonra bitebilir.
3. İstek URL’sini gizli pencereye yapıştırın. Yükleme denetimleri yerine **This request was closed** görünmelidir. Üstveri isteği **This file request has been revoked** döndürür. Herkese açık sayfa bunu ziyaretçiye gösterilen başlığa çevirir.
4. Yükleme tablosunu ve hedefi inceleyin. Gelen dosyaları saklama gereksinimlerinize göre ayrıca tutun, taşıyın, yeniden adlandırın veya silin. Sahibin **Sil** işlemi dosyayı **Silindi** bölümüne taşır. İsteğin **Dosya sayısı sınırı** sayacına kontenjan geri vermez.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp">
    <img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Gelen müşteri dosyaları listelenmeye devam ederken kalıcı İptal durumunu gösteren sahibin dosya isteği ayrıntısı." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kapalı istek, gelen dosya kaydını tutar. Düzenle ve Geçersiz kıl denetimleri kalkar. Aynı herkese açık belirteç yeniden etkinleştirilemez. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Düzenlenen istek kayıtlı yönerge ve kabul kurallarıyla yüklenir. Yeni yüklemeler güncel hedefi kullanır. Önceden başlatılmış çok parçalı oturum, başlangıçta kayıtlı klasörde tamamlanabilir. Kapalı istekte **İptal** görünür. Her yeni yükleme reddedilir. Önceki çalışma alanı dosyaları sahibine açık kalır.

## Her değişikliğin etkisi

| Değişiklik | Sonraki kullanıma etkisi | Mevcut içerik |
| --- | --- | --- |
| Başlık veya mesaj | Yeni sayfa yüklemelerinde güncel yönergeler görünür | Gelen dosya/klasör adları değişmez |
| Parola | Yeni kilit açmalar yeni parolayı ister; kaldırıldıysa istemez | Verilmiş parola izni en fazla 30 dakika geçerli kalabilir |
| Geçerlilik süresi | Herkese açık yol yeni zamanda açılır veya kapanır | Kayıtlı dosyalar değişmez |
| Hedef | Yeni yüklemeler yeni klasöre gider | Tamamlanan dosyalar ve başlatılmış çok parçalı oturumlar kayıtlı hedeflerini korur |
| Uzantı veya boyut | Sonraki yüklemeler güncel değerlerle denetlenir | Tamamlananlar yeniden denetlenmez |
| Dosya sayısı sınırı | Kalan kapasite, tamamlanan ve sürmekte olan ayrılmış kontenjanları içeren sunucu sayacına bağlıdır | Azaltmak gönderimleri silmez; sahibin çöp kutusuna silmesi sayacı azaltmaz |
| Geçersiz kılma | Sonraki tüm yükleme adımları hemen reddedilir | Gelen dosyalar ve sahip kayıtları kalır |

Süresi dolan istek düzenlenebilir. Yeniden yükleme kabul etmek için **Sona erme** alanında ileri tarihli hazır süreyi veya **Hiçbir zaman** seçeneğini seçin. Web arayüzü **Geçersiz kıl** işlemini yalnızca etkin istekte gösterir. Önce süresi dolanı açmak bu denetimi yeniden kullanılabilir yapar.

## Hedef kilitleri ve görünürlük

Hedef mevcut, klasörle sınırlı üyenin izinli alt ağacında ve düzenleyene görünür olmalıdır. Gizli veya eksik klasör **Folder not found in workspace** olarak bildirilir. Hedefte veya üst klasörlerinde ayarlanmış **Tam kilit**, `folder_locked` döndürüp değişikliği engeller.

Klasörün kilidini kendi tarayıcınızda açmak herkese açık yükleme kanalına izin vermez. Kişisel klasör kilit açma izinleri oturum açan hesaba özeldir ve bir saat sürer. İstek oluşturulurken, taşınırken veya kullanılırken bilerek yok sayılır. Yetkili sahip kilit ayarını kaldırmalı/değiştirmeli veya başka hedef seçmelidir.

## Sorun giderme

**Düzenle veya Geçersiz kıl yok.** İsteğin sizin olduğunu veya rolünüzün tüm paylaşımları yönetebildiğini doğrulayın. Geçersiz kılınan istek düzenlenemez. Süresi dolan istekte **Düzenle** kalır. Ancak tarih ileri alınana kadar **Geçersiz kıl** gösterilmez.

**Erişim kurallarını kaydetmek yükleme izniniz olmadığını söylüyor.** Rolünüz metni yönetebilir veya isteği geçersiz kılabilir. Dışarıya yükleme iznini genişletemez. Uygun özel rol izinleri olan sahip veya yöneticiye başvurun.

**Herkese açık sayfada eski yönergeler var.** URL’yi yenileyin. Açık sayfa önbellekli metni gösterebilir. Her yükleme çağrısı yine güncel sunucu kurallarını uygular.

**Dosya sayısı sınırı azaltılınca kontenjan kalmadı.** Sayaç, tamamlanan ve etkin yüklemelerin ayırdığı kontenjanları içerir. Üst sınırı artırın, isteğe özel sınırı kaldırmak için alanı temizleyin veya yeni istek oluşturun. **Dosyalar** sayfasında gelen dosyayı silmek yalnızca **Silindi** bölümüne taşır. İstek kontenjanını geri vermez. Yalnızca dosyayı ilk yükleyen ziyaretçinin **Remove** işlemi sayacı azaltır. Bu geri çekme dosyayı kalıcı olarak siler. dosya.dev çöp kutusundan kurtarılamaz.

**Dosyalar artık iki hedefte görünüyor.** İsteği taşıyınca beklenen durumdur. Gönderimleri yükleme kaydıyla tanıyın. Düzenlemenin dosya taşıdığını varsaymadan eski ve yeni klasörleri düzenleyin.

**İstek kapanırken müşteri yükleme yapıyordu.** Kısmi ilerlemeyi kullanılabilir dosya kanıtı saymayın. Sahip kaydını ve hedefi kontrol edin. Tamamlanma kaydı yoksa ve müşteri yeniden deneyecekse yeni istek oluşturun.

## Sık sorulan sorular

### Geçersiz kılınan istek yeniden açılabilir mi?

Hayır. O belirteci geçersiz kılmak geri alınamaz. Yeni istek oluşturup URL’sini gönderin.

### İsteği kapatmak çalışma alanında yer açar mı?

Hayır. Sahibin normal **Sil** işlemi, dosyaları **Silindi** bölümüne taşır. Saklama süresi sonunda veya sonradan kalıcı silmeyle kaldırılana kadar çalışma alanında yer kaplarlar. Herkese açık yükleyicinin **Remove** işlemi farklıdır: gönderimi kalıcı olarak siler ve istek sayacını hemen azaltır.

### Parolayı düzenlemek önceki dosyaları şifreler mi?

Hayır. Parola herkese açık istek sayfasına girişi denetler. Çalışma alanı dosyalarını geriye dönük şifrelemez.

## İlgili rehberler

- [Müşteri dosya isteği oluşturma](/sharing/file-request)
- [Dosya türü, boyutu ve sayısı belirleme](/sharing/request-limits)
- [İstek hedefini değiştirme](/sharing/request-change-destination)
- [Yükleyici davet etme ve gönderimleri izleme](/sharing/request-recipients)
- [Reddedilen istek yüklemesinde sorun giderme](/sharing/troubleshoot-file-request)
