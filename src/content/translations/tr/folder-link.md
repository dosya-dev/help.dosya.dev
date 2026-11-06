---
{
  "articleId": "hc-folder-link",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut klasörünü tek bağlantıyla paylaşın",
  "summary": "Bulut klasörü için URL oluşturup test edin. Değişen alt klasörleri, gizli veya kilitli öğelerin dışlanmasını, salt görüntülemeyi ve ZIP sınırlarını kontrol edin.",
  "category": "sharing",
  "articleSlug": "folder-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/folders/[id]/share.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/visibility.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/archive-entries.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/download-session.ts ve odaklı klasör paylaşımı testleri üzerinden yerel kaynak incelemesi yapıldı. Rol/alt ağaç ilkesi, değişen üyelik, dışlanan öğe sayıları, kök ve alt öğelerde kilit/gizlilik davranışı, kişisel kilit açmanın etkisizliği, salt görüntüleme, 10.000 kayıt/5 GiB arşiv sınırları, saatte 10 ZIP denemesi, arşivin ve önizleme oturumunun tek kontenjan sayılması, ücretsiz plan sınırları ile bağlantı sonucu/e-posta gönderimi için ayrı tamamlanma yolları doğrulandı. Güncel klasör paylaşımı ekran görüntüsü hâlâ doğru.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-share-disable-downloads",
    "hc-revoke-link",
    "hc-file-request"
  ],
  "keywords": [
    "bulut klasörünü bağlantıyla paylaş",
    "klasör paylaşımı URL’si",
    "paylaşılan klasörü ZIP olarak indir",
    "salt görüntüleme klasör bağlantısı",
    "alt klasörleri güvenle paylaş",
    "bulut klasörü teslimatı"
  ],
  "sourceRevision": 4,
  "sourceHash": "0a8e505791c81482dfc709322f2a988969c19c29da6fd4a47150f4529e9db98e"
}
---
Klasör bağlantısı, seçilen bulut klasörünün altındaki uygun dosya ve alt klasörler için alıcılara tek adres verir. Anlık görüntü değil, güncel görünüm sunar. Sonradan eklenenler görünebilir. Gizli ve tam kilitli alt öğeler, alıcı her açtığında veya indirdiğinde dışarıda tutulur.

## Başlamadan önce

- İstenen çalışma alanını seçip teslim edilecek içeriklerin yüklenmesini bitirin.
- Mümkünse ayrı teslimat klasörü kullanın. Çalışma klasörünü yeniden kullanmak, URL gönderildikten sonra eklenen uygun dosyaları da açığa çıkarabilir.
- Rolünüzde **Paylaşım bağlantısı oluştur** izni ve klasöre erişim gerekir. Klasörle sınırlı üye yalnızca atanmış alt ağaçtaki hedefi paylaşabilir.
- Tek bağlantı, tek klasör ağacını hedefler. İletişim kutusu birden fazla klasörü veya klasörle ayrı seçilen dosyaları birleştiremez.
- URL’nin herkese açık, parola ile korunan, belirtilen e-posta alıcılarıyla sınırlı veya salt görüntüleme amaçlı olacağını belirleyin.

## Adımlar

1. **Dosyalar** sayfasını açın. Klasörü, içinde bulunduğu dizinde bulun. Klasör satırının/kartının menüsünü veya sağ tık menüsünü açıp **Paylaş** seçeneğini seçin.
2. Gösterilen klasör adını doğrulayın. İletişim kutusu **E-postayla** ile açılır. Adresi elinde bulunduran herkes açabilecekse **Bağlantıyla** seçeneğini seçin.
3. **Bağlantı süresi** ayarını inceleyin. **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Özel tarih…** veya **Hiçbir zaman** seçin. Çalışma alanı ve ücretsiz plan sınırları, kaydedilen süreyi kısaltabilir.
4. Gerekirse **Gelişmiş ayarlar** bölümünü açın:
   - **Parola (isteğe bağlı)** en az sekiz karakter ister.
   - **Salt görüntüleme açık.**, klasör ZIP’i veya normal dosya indirme olmadan göz atmaya ve uygun önizlemelere izin verir.
   - **Fotoğraf üstverilerini kaldırın.** Teslim edilen fotoğraflardan konum, kamera ve çekim zamanı bilgilerini çıkarır. Asıllar değişmez.
   - **İndirme sınırı (isteğe bağlı)**, 1 ile 10.000 arasında tam sayı kabul eder. Başarılı bir **Download all** ZIP’i, dosya başına değil toplamda tek kontenjan kullanır. Uygun dosya önizlemesinin açılması da Salt görüntüleme altında bile ilk bayt oturumunda bir kontenjan kullanır. Aynı dosyanın bir saatlik imzalı oturumdaki sonraki Range okumaları aynı kontenjanı kullanır.
5. Devam etmeden önce dışlama bildirimini okuyun. Paylaşılmayacak gizli veya tam kilitli öğe sayısını gösterir. Dışlanan klasörün tüm alt öğelerini saymak yerine her dışlanan öğeyi bir kez sayar.
6. Seçtiğiniz gönderim yolunu tamamlayın:
   - **Bağlantıyla** için **Bağlantı oluştur** seçeneğini seçin. **Paylaşım bağlantısı oluşturuldu** sonucunu bekleyin. Adresi kopyalama simgesiyle kaydedip **Tamam** seçeneğini seçin.
   - **E-postayla** için en fazla 50 adres ekleyin. **Yalnızca bu kişiler açabilir.** ayarının seçili kalıp kalmayacağını belirleyin ve **Gönder** seçeneğini seçin. Başarı bildirimindeki gönderilen sayısını ve başarısız adres listesini okuyun. Kutu, oluşturulan URL’yi göstermeden sıfırlanıp kapanır.
7. **Paylaşıldı → Paylaştıklarım** sayfasında kaydedilen klasör satırını seçin. Sahip tarafındaki kontrol için kayıtlı ayarları ve URL’yi kullanın. E-posta alıcılarına davetleri zaten gönderilmiştir.
8. Klasör adresini gizli pencerede açın. İstenen her alt klasöre girin. Kilitli veya gizli dalların olmadığını doğrulayın. Ayarlanmışsa parola veya davetli e-posta kodu kontrolünü tamamlayın.
9. İndirmeler açıksa temsili bir dosya indirin. **Download all** işlemini yalnızca bir indirme kontenjanı harcamayı kabul ediyorsanız ve arşiv boyutu uygunsa kullanın. Teslimat tek kontenjanla sınırlıysa sahip testinde dosya önizlemesi veya arşiv açmayın. Test için sınırı artırın ya da tek bayt oturumunu alıcıya bırakın.
10. **Bağlantıyla** için doğrulanan adresi kendiniz iletin. Mümkünse parolayı ayrı gönderin. **E-postayla** için kopyalayıp Tamam seçmeyi beklemeyin. Başarısız adresleri düzeltip yeniden deneyin.

<figure class="help-screenshot">
  <a href="/screenshots/folder-share-2026-10-10.webp">
    <img src="/screenshots/folder-share-2026-10-10.webp" alt="Client delivery klasörünün Paylaş kutusu: Bağlantıyla seçili, gizli veya kilitli bir öğe için dışlama bildirimi var ve Bağlantı oluştur hazır." width="454" height="442" loading="lazy" decoding="async" />
  </a>
  <figcaption>Bu klasör teslimatı, kilitli veya gizli bir alt öğeyi dışlar. <strong>Bağlantı oluştur</strong> işleminden önce dışlanan öğe sayısını inceleyin. Oluşan ağacı gizli pencerede doğrulayın. <a href="/screenshots/folder-share-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Test edilen URL, istenen güncel klasör ağacını açar. Ön kontrolde bildirilen tüm kilitli veya gizli alt öğeleri dışlar. Yalnızca bağlantı ve hedef ayarlarının izin verdiği önizleme veya indirme işlemlerini sunar. Alıcı çalışma alanına katılmaz.

## Alıcılar ne görür?

Herkese açık klasör sayfası, ziyaretçiyi üye yapmadan uygun alt öğeleri listeler. Paylaşılan köke eklenen yeni uygun içerik, aynı etkin URL’de görünebilir. Güncel klasör yeniden çözümlendikçe ağaç içindeki ad değişiklikleri ve taşımalar yansır.

Şu öğeler normal biçimde teslim edilmez:

- Gizli klasör ve dosyalar ile dışlanan gizli klasörün altındaki dal.
- **Tam kilit** uygulanmış öğeler ve tam kilitli üst klasörün kilidi altındaki alt öğeler.
- Çalışma alanının güncel ağacından silinen öğeler.
- **Salt görüntüleme** uygulanmış alt öğelerin normal indirmeleri. Önizleme kullanılabilir olabilir, ancak dosya ZIP arşivinden dışlanır.

Paylaşılan kök, bağlantıyı oluşturan kişiden gizlenirse veya sonradan **Tam kilit** alırsa URL’nin tamamı kullanılamaz. Bu ayarı kaldırmak, geçersiz kılınmamış ve süresi dolmamış bağlantıyı geri açabilir. Üyenin bir saatlik geçici kilit açması herkese açık erişimi geri açmaz. Kişisel izinler URL’yle taşınmaz.

## Klasör ZIP sınırları

**Download all**, bağlantının o anda gösterebildiği alt öğeleri içeren tek ZIP’i akış hâlinde sunar.

- En fazla arşiv kaydı: 10.000.
- En fazla toplam kaynak boyutu: 5 GiB.
- Deneme sınırı: aynı bağlantı ve istemci IP’si için saatte 10 klasör ZIP isteği.
- Uygun öğe yoksa **There is nothing in this folder to download** döner.
- Çok fazla kayıt varsa **Too many files to archive at once (max 10000)** döner.
- Boyut aşılırsa **Archive too large (max 5 GiB)** döner.
- Salt görüntüleme klasörü **This folder is view-only. Downloads are not allowed.** döndürür.

Akış başlamadan önce arşivin tüm kaynak boyutu, ücretsiz plan sahibinin günlük herkese açık paylaşım aktarım kotasıyla karşılaştırılır. Ücretsiz hesapların tüm herkese açık bağlantıları için UTC gününde toplam 10 GiB hakkı vardır. Bağlantı indirme sınırından ZIP’in tamamı için bir kontenjan kullanılır. Başlamadan reddedilen arşiv başarılı teslimat sayılmaz. Klasörü listelemek aktarım kontenjanı kullanmaz; uygun alt öğenin önizlemesini açmak kullanır.

Arşiv sınırını aşan klasörü bölün veya ilke izin veriyorsa alıcıların uygun dosyaları tek tek almasını sağlayın. Büyük ağaca göz atabilmek, tek ZIP’e sığacağını garanti etmez.

## Plan, ilke ve erişim kuralları

- Ücretsiz plan kullanan kişi beş etkin bağlantı oluşturabilir. Her ücretsiz bağlantı en fazla yedi gün geçerlidir. Geçersiz kılınan ve süresi dolan satırlar kontenjanı boşaltır.
- Çalışma alanı ayarları paylaşımı kapatabilir, parola zorunlu tutabilir, varsayılan süre belirleyebilir veya daha kısa üst sınır koyabilir.
- **Bağlantıyla**, URL’yi elinde bulunduran herkese açıktır. **E-postayla** ile **Yalnızca bu kişiler açabilir.** seçiliyse her davetli adresin tek kullanımlık e-posta koduyla doğrulanması gerekir.
- Kapsam dışı klasör paylaşımında **This folder is outside the folder you're confined to** döner.
- Gizli kök **Folder not found** yanıtını verir. Kilit ayarlı üst klasörde **This folder is inside a locked folder and cannot be shared**, kilitli kökte **This folder is fully locked and cannot be shared** döner.
- Klasörün kilidini kendi oturumunuz için açmak, bu herkese açık bağlantı kontrollerinden hiçbirini karşılamaz.

## Geçersiz kılma ve sonraki klasör değişiklikleri

Teslimatı durdurmak için **Paylaşıldı → Paylaştıklarım** sayfasında tam olarak ilgili klasör bağlantısı satırını geçersiz kılın. İşlem o belirteç için anında uygulanır ve geri alınamaz. Klasörü silmez, aynı klasöre giden başka URL’yi kaldırmaz, indirilen ZIP’leri geri çekmez.

Paylaşılan klasörü bağlantının çözümleyebildiği hedefin dışına taşımak veya silmek teslimatı kullanılamaz yapar. Yeni içerik kendiliğinden açığa çıkabilir. Klasörü başka işte kullanmadan önce bağlantıyı geçersiz kılın.

## Sorun giderme

**Bağlantı oluştur kilitli klasör bildiriyor.** Kökte veya üst klasörde ayarlanmış Tam kilit, kalıcı herkese açık erişimi engeller. Kişisel kilit açma bunu aşamaz. İzinli sahipten kilit ayarını değiştirmesini isteyin veya onaylı teslimat kopyasını başka yerde paylaşın.

**Alıcı sahibinden daha az alt öğe görüyor.** Gizli penceredeki alıcı görünümünü gizlilik ve kilit ayarlarıyla karşılaştırın. Ön kontrol, dışlanan kilitli/gizli öğelerin sayısını verir. Adlarını herkese açık ziyaretçiye bilerek göstermez.

**Download all yok.** Önce **Salt görüntüleme** ayarını kontrol edin. Klasör bağlantısı indirmeye izin verse de hedefin salt görüntüleme kuralı ilgili dosyayı engelleyebilir.

**Tekil dosyalar açılıyor ama ZIP oluşturulamıyor.** Tam hatayı yukarıdaki 10.000 kayıt, 5 GiB, saatlik deneme, bağlantı indirme sayısı veya ücretsiz aktarım hakkıyla karşılaştırın. Boyut reddini tekrar tekrar denemeyin; teslimatı bölün.

**Beklenmedik yeni dosya göründü.** Klasör bağlantıları içeriği her seferinde güncel olarak çözümler. İlgisiz içeriği paylaşılan kökün dışına taşıyın veya URL’yi geçersiz kılıp ayrı teslimat klasörü oluşturun.

## Sık sorulan sorular

### Klasörden yalnızca seçili dosyaları paylaşabilir miyim?

En fazla 100 seçili dosya için çok dosyalı paylaşım bağlantısı kullanın veya istenenleri ayrı klasöre koyun. Klasör URL’si, uygun öğelerden oluşan güncel ağacı temsil eder.

### Klasörü e-posta adresleriyle sınırlayabilir miyim?

Evet. **E-postayla** seçeneğini seçin. En fazla 50 alıcı ekleyip **Yalnızca bu kişiler açabilir.** ayarını seçili bırakın. Her alıcı, e-postayla gelen kodla erişimi doğrular.

### Bağlantıyı geçersiz kılmak klasörünü kaldırır mı?

Hayır. Yalnızca herkese açık belirteci sonlandırır. Kaynak klasör ve çalışma alanındaki erişimi, ayrıca değiştirilene kadar korunur.

## İlgili rehberler

- [Güvenli paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Bağlantıya parola ekleme](/sharing/password-link)
- [Klasör indirmelerini kapatma](/sharing/share-disable-downloads)
- [Klasör URL’sini geçersiz kılma](/sharing/revoke-link)
- [Klasöre dosya isteğiyle dosya toplama](/sharing/file-request)
