---
{
  "articleId": "hc-lock-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü parolayla kilitleyin",
  "summary": "En az sekiz karakterlik klasör parolası koyun. Devralınan engelleri anlayın; gizli bilgiyi paylaşmadan bir saatlik kişisel açmayı test edin.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts ve apps/api/src/lib/folder-lock-write-gate.unit.test.ts ile kaynak incelendi. Etiketler, kırpılmış sekiz karakter alt sınırı, lock_files izni, işlem örneğine özel istek sınırı ve sunucuda kayıtlı deneme engeli, devralınan tam kilit, bir saatlik belirteç ve paylaşım/senkronizasyon etkisi doğrulandı. Yalnızca yerel kaynak/odaklı test; üretim klasörü kilitlenmedi.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "klasör kilitleme",
    "dosya ve klasör koruması",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
Klasör parolası, o klasörün kilidini açmamış üyelerden klasörü ve alt öğelerini korur. Çalışma alanı üyeliği, rol, klasör kısıtı ve gizlemeyle birlikte çalışır. Parolayı bilmek üyelik veya eksik rol izni vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Kilitle menüsü, Parola modu, sekiz karakter alt sınırı ve bir saatlik üye erişimiyle dosya.dev klasör parolası akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bilinen klasöre **Parola** uygulayın. Sınıra güvenmeden hem engelli durumu hem üyeye özel bir saatlik açmayı test edin. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde hedefe sağ tıklayıp **Kilitle** seçeneğini seçin. Menü yalnızca liste rolün kilitleme iznini bildiriyorsa görünür. API **Dosya ve klasörleri kilitle** izni ister; yoksa `You don't have permission to lock folders` döndürür.
2. **Klasör kilidi** içinde klasör adını, dosya sayısını ve bilinen toplam boyutu kontrol edin. Kilit varsa **Şu anda parolayla kilitli** veya koyan üye/göreli zaman görünebilir.
3. **Parola** seçeneğini seçin. Açıklama yalnızca parolayla açılacağını, kilitliyken eklenemeyeceğini, içeriğe paylaşımın duracağını ve açmanın bir saat süreceğini söyler.
4. Baş/son boşluklar kırpılınca en az sekiz karakterli parola girin. İç boşluklar sayılır. İstemci **En az 8 karakter kullanın.**, kısa değerde sunucu `Password must be at least 8 characters` der.
5. Onaylı parola yöneticisine kaydedip **Parolayla kilitle** düğmesine basın. **Parolayla kilitlendi** ve artık açmak için parola gerektiği görünür.
6. Ayrılıp yeniden açın. **“_Folder_” kilitli** veya **Bu klasör kilitli**, **Klasör parolası**, **Kilidi aç** ve **Geri dön** görünür.
7. Doğru parolayı girin. O üyeye 3.600 saniyelik kişisel erişim belirteci verilir. İkinci üyeyi ayrı test edin. Başkasının belirteci onun için açmaz.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Kilitsiz, Salt görüntüleme, Parola ve parola girişiyle dosya.dev Klasör kilidi iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Aynı kutudaki **Salt görüntüleme** gezinme/önizlemeye izin verir; indirmeyi engeller. **Kilitsiz** kilidi kaldırır. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Tam kilit tüm alt klasörlere yayılır. Görüntüleyen üst klasörün kilidini açana kadar alt ağacın normal okumaları, üstveri işlemleri, taşınması, silinmesi ve yeni içeriği engellenir. Senkronizasyon parolalı/salt görüntüleme ağaçlarını dışlar. Genel paylaşım oluşturma ve mevcut paylaşım, kişisel belirteci ödünç almaz. Üst klasör parolalı kaldıkça alt öğelere bağlantılar engelli kalır.

Zaten **Dosya ve klasörleri kilitle** izni olan üye, iletişim kutusunda korumayı değiştirmek için parolayı bilmek zorunda değildir. Mevcut kilitte **Parola** seçmek **Yeni parola** ve **Parolayı güncelle** ister; yeni değer eskisinin yerine geçer. **Kilidi kaldır**, kayıtlı modu **Kilitsiz** yapar. Geçici erişim için parola girmekten farklıdır.

Kilit açma uç noktası önce aynı klasör/IP için 900 saniyede beş istek işlem örneği sınırı uygular. Bu hafif katman HTTP 429 ve `Retry-After` ile `Too many requests` yanıtlayabilir. Sayaçlar Worker örnekleri arasında ortak değildir; aşağıdaki sunucuda kayıtlı deneme engelinden ayrıdır.

Her yanlış parola, aralık veya IP’den bağımsız kayıtlı hata sayısını artırır. Beşinci yanlış 900 saniyelik kilit koyar ama o yanıt hâlâ `Incorrect password` olur. Kayıtlı kontrole ulaşan sonrakiler `Too many attempts, try again later.` döndürür. Doğru parola, parola değişimi veya kilit kaldırma sayıyı sıfırlar. `Folder not found`, atanmış alt ağaç dışını veya sizden gizlenmeyi de belirtebilir.

## Beklenen sonuç

Klasör **Parola** modunu korur. Doğrulanmamış üye ağaca giremez. Tek doğru erişim bilgisi ağacı yalnızca istekte bulunan üyeye bir saat açar. Kilidi kaldırmak/değiştirmek ayrıca yapılması gereken bir işlemdir.

## İlgili kılavuzlar

- [Dosyaları kilitleyin ve gizleyin](/files/lock-and-hide)
- [Çalışma alanı ilkeleri](/workspaces/policies)
