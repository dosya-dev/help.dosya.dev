---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklemeden önce doğru çalışma alanı ve klasörü seçin",
  "summary": "Amaçlanan dosya.dev çalışma alanına geçip yazılabilir bulut klasörünü seçin. Önemli dosyaları aktarmadan önce test yüklemesinin tamamlandığını doğrulayın.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts ve apps/api/src/lib/access/scope.ts üzerinden yerel kaynaklar incelendi. İki saniyelik çalışma alanı geçişi, etkin alan yönlendirmesi, Yüklemeler ve Dosya yükle etiketleri, Kök hedef davranışı, klasör arama/oluşturma kontrolleri, access_upload ve upload_files kontrolleri, klasör sınırı, tam izin retleri, tamamlama işlemleri ve gruptan yükleme konumu doğrulandı. Mevcut hedef ekran görüntüsü incelendi ve doğruluğunu koruyor.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "bulut yükleme çalışma alanı seçme",
    "yükleme hedefi klasörü seçme",
    "doğru çalışma alanına dosya yükleme",
    "Kök en üst düzeye yükleme",
    "bulut depolama klasör yükleme",
    "dosya.dev Yüklemeler hedefi"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Her yükleme, kuyruk öğesi oluşturulduğunda etkin olan çalışma alanına bağlıdır. Dosya seçmeden çalışma alanını seçip **Yükleme seçenekleri** altındaki **Klasör** değerini ayarlayın. Başka çalışma alanında aynı adlı klasör farklı hedeftir.

## Başlamadan önce

- Alıcı çalışma alanına üye hesapla oturum açın.
- Hedefi başkası belirlediyse sahibinden tam çalışma alanını ve klasör yolunu isteyin.
- `destination-check-2026-10-14.txt` gibi ayırt edici adlı, küçük ve gizli olmayan tek dosya hazırlayın.
- Rolünüzün **Yüklemeler** sayfasını açabildiğini ve bayt ekleyebildiğini doğrulayın. Ayrı izinlerdir. `access_upload` sayfayı açar, `upload_files` aktarıma izin verir.

## Adımlar

### Amaçlanan çalışma alanına geçin

1. Sol kenar çubuğunun üstündeki çalışma alanı adını okuyun.
2. Çalışma alanı seçicisini açıp amaçlanan alanı seçin.
3. dosya.dev en az iki saniye **Çalışma alanı değiştiriliyor…** gösterip o çalışma alanının genel bakış sayfasını açar.
4. Kenar çubuğundaki adı yeniden okuyun. **Dosyalar**, **Yüklemeler**, **Paylaşıldı**, **Ekip** ve çalışma alanı ayarlarının verileri artık bu etkin alana aittir.
5. Çalışma alanı yoksa açık hesabın e-postasını ve davetin kabul edilip edilmediğini kontrol edin. Benzer adlı alana yüklemek yerine sahibinden üyeliği doğrulamasını isteyin.

Geçiş önceki çalışma alanı sayfasından bilerek çıkar. Başka sekmede kalmış eski hedef kontrolüne güvenmek yerine geçişten sonra **Yüklemeler** sayfasını yeniden açın.

### Hedef klasörü seçin

1. Kenar çubuğunda **Yüklemeler** seçin. Sayfa başlığı **Dosya yükle** olur.
2. Dosya eklemeden önce **Yükleme seçenekleri** içindeki **Klasör** kontrolünü bulun.
3. **Kök (en üst düzey)**, etkin çalışma alanında bu üyenin erişebildiği en üst düzeydir. Klasörle sınırlı üye atanmış kök klasöre yönlendirilir. Sınırsız çalışma alanı köküne yazamaz.
4. Klasör kontrolünü açın. Pencere başlığı ve onay işlemi **Klasör seç** olur.
5. Klasör ağacında gezinin veya **Klasör arayın…** alanını kullanın. Sonuçlar yolunu da gösterdiğinden aynı adları ayırt edebilirsiniz.
6. Amaçlanan klasörü seçip **Klasör seç** kullanın. dosya.dev **Buraya yükleniyor** bildirir ve yeni dosyaların seçilen ada gideceğini söyler.
7. Klasör oluşturma izniniz varsa **Yeni klasör oluştur: kök düzeyinde** veya **Yeni klasör oluştur: “_name_” içinde** kullanın. Adı girip **Oluştur** seçin. Başarıda **Klasör oluşturuldu.** yazar.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Dosya ve klasör yükleme seçenekleriyle hedef kontrolü Kök en üst düzeye ayarlı dosya.dev Dosya yükle sayfası." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Kaynak dosyaları seçmeden önce <strong>Klasör</strong> kontrolünü inceleyin. <strong>Kök (en üst düzey)</strong>, kenar çubuğunda adı görünen çalışma alanına aittir. <a href="/screenshots/upload-destination-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Tek dosyayla hedefi doğrulayın

1. Çalışma alanı ve klasör görünürken **Dosya seç** seçip zararsız test dosyasını ekleyin.
2. **Yükleme kuyruğu** içindeki satırını izleyin. **Kuyrukta** veya yüzde görünmesi kaydedilmiş kopyanın kanıtı değildir.
3. **Bitti** durumunu bekleyin.
4. Sonucu açmak için **Dosyayı görüntüle**, bulunduğu klasörü açmak için **Klasörüne git** seçin.
5. Dosyanın tam adı ve boyutunu karşılaştırın. Önemli aktarım için **Yüklemeler** bölümüne dönüp aynı hedefi yeniden seçin.

Grup görünümünden seçilen dosyalar da gerçek klasöre kaydolur. Başlık, dosyaların en üst düzeye kaydedilip gruba ekleneceğini söylüyorsa bulut konumunu ve grup üyeliğini birlikte doğrulayın.

## İzin ve klasör kuralları

- `access_upload` izni bulunmayan rolde Yüklemeler yolu veya kenar çubuğu öğesi kullanılamaz.
- Sayfaya ulaşabilen ama `upload_files` bulunmayan rol **Rolünüzün dosya yükleme izni yok** ve **Buraya dosya eklemeniz gerekiyorsa çalışma alanı sahibine veya yöneticisine başvurun.** görür.
- Arayüz yüklendikten sonra rol değiştiyse sunucu **You don't have access to the upload page** veya **You don't have upload permission in this workspace** döndürebilir.
- Klasörle sınırlı üye, atanan alt ağacın dışındaki hedefi isteyen istekte **This folder is outside the folder you're confined to** alır.
- Gizli, silinmiş veya başka çalışma alanına ait klasör kullanılabilir hedef değildir. Tam kilitte altına yazmak yerine klasörün kilitli durumu döner.
- Hedef seçildikten sonra çalışma alanı depolama alanı, dosya boyutu, uzantı, üye depolama alanı ve eşzamanlı yükleme ilkeleri geçerlidir.

## Yanlış yer seçtiyseniz

İlkinin tamamlandığını bilmeden başka kopya başlatmayın. Satırın **Dosyayı görüntüle** veya **Klasörüne git** işlemini kullanın ya da o satırın kayıtlı çalışma alanında **Dosyalar** ile arayın. Rolünüz izin veriyorsa tamamlanmış öğeyi taşıyın. Yoksa sahibinden veya yöneticiden taşımasını isteyin. Düzeltmeyi doğrulamadan ilk kopyayı silmek başarılı tek aktarımı kaldırabilir.

## Beklenen sonuç

Test satırı **Bitti** durumuna gelir. Amaçlanan çalışma alanının amaçlanan klasöründe bir kez görünür. Önemli aktarım aynı doğrulanmış hedefle başlatılır. Her tamamlanmış satır kayıtlı konumundan açılabilir.

## Sorunları giderin

**Geçişten sonra etkin çalışma alanı yanlış.** **Çalışma alanı değiştiriliyor…** bitene kadar bekleyip kenar çubuğundaki adı okuyun. İki çalışma alanı kolay karışıyorsa eski sekmeleri kapatın.

**Klasör aramasında eşleşme yok.** Etkin çalışma alanını ve yazımı doğrulayın. Rolünüz başka alt ağaçla sınırlı olabilir veya klasör gizlenmiş, taşınmış ya da silinmiş olabilir.

**Yeni klasör oluşturulamıyor.** Rolünüzde klasör oluşturma izni olmayabilir. Üst klasör kilitli veya ad mevcut alt öğeyle çakışıyor olabilir. Mevcut yazılabilir hedefi seçin veya yöneticiden oluşturmasını isteyin.

**Tamamlanmış dosya beklenen yerde değil.** Yeniden yüklemeden önce **Kök (en üst düzey)**, satırın çalışma alanı ve **Klasörüne git** seçeneğini kontrol edin. İlk kopya başka klasörde geçerli olabilir.

## İlgili kılavuzlar

- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Çalışma alanları arasında güvenle geçin](/account/switch-workspaces)
- [Hedefte engellenen yüklemeyi düzeltin](/uploading/upload-destination-locked)
- [Örnek yüklemeyi doğrulayın](/uploading/upload-test-one-file)
- [Doğrudan indirme veya ZIP arşivi seçin](/uploading/download-choose-method)
