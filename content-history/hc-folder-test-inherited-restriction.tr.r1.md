---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "tr",
  "revision": 1,
  "title": "Devralınan klasör kısıtını test edin",
  "summary": "Etkilenen üye olarak alt öğeyi test edin. Erişimi hangi üst kilidi, gizleme kuralı, rol veya atanmış kökün kontrol ettiğini kanıtlayın.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts ve apps/api/src/lib/download-guard.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/workspace-do/repo/gates.ts folderBlocksNewContent/filesBlockedByFolderLock ve apps/api/src/lib/repo/file-move.ts ile görüntüleyene özel klasör açma doğrulandı. Yazma reddi testi, o kişinin üst kilidi açmadan önceki durumuyla sınırlandı. İlk tam inceleme tarihi korundu; üretim erişimi değişmedi.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "devralınan klasör kısıtını test etme",
    "Klasör koruması ve erişim ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
Alt öğe kendi menüsünde korumasız görünse de bir üst klasör erişimini kontrol edebilir. Yalnızca alt öğenin kayıtlı ayarını değil etkili kuralı test etmek için ayrı üye hesabı kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Üstleri inceleme, parola erişimi, salt görüntüleme/yazma kontrolleri ve ayrı paylaşım/senkronizasyon doğrulamasıyla açık tema test haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Test haritası her kontrolü görünür tutar: üstleri çıkarın, parolaları test edin, salt görüntüleme/yazmaya bakın; paylaşım ve senkronizasyonu ayrı doğrulayın. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Güvenli test hazırlayın**

Hassas olmayan alt dosya seçip yoldaki tüm klasörleri kaydedin. Rolü, atanmış kökü ve üst klasörlerde gizleme, **Salt görüntüleme** veya **Parola** koruması olup olmadığını not edin. Sahipler/yüksek gizli öğe izni olanlar normal kişiden fazlasını görebilir; iyi test hesabı olmazlar.

## Adımlar

1. Gizli tarayıcı veya ayrı profilde etkilenen üye olarak oturum açın. Sahibin önbelleğini kullanmadan üyenin görünür kökünden alta ilerleyin.
2. Üst klasörde **Parola** varsa kilidi açmadan önce alt öğeye erişilemediğini doğrulayın. Üstte doğru parolayı girip tekrar deneyin. Bu üyeye bir saatlik görüntüleyici erişimi verilir.
3. Üst klasörde **Salt görüntüleme** varsa gezinme/önizleme çalışırken indirmenin reddedildiğini doğrulayın. Alt öğenin **Kilitsiz** olması üst klasörün kısıtını aşmamalıdır.
4. Tam parola kilitli üstü açmadan yükleme/taşıma gibi yazma işlemlerini test edin. Rol izin verse de kilit reddeder. Klasör parolasını girdikten sonra tekrarlayın. Kişisel izin o üst klasörün koşulunu karşılayabilir; öğenin kilidi, hedef durumu, diğer üst klasörler ve rol izinleri geçerlidir.
5. Paylaşımı ve senkronizasyon istemcisini ayrı test edin. Paylaşım üyenin görüntüleyici belirtecini kullanmaz. Tam kilitli ve salt görüntüleme alt ağaçları senkronizasyondan çıkarılır.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdf için Kilitsiz, Salt görüntüleme ve Parola gösteren dosya.dev kilit örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya örneği klasörlerin üç kayıtlı modunu gösterir. Altın Kilitsiz olması üstleri geçersiz kılmadığı için üstleri de inceleyin. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Eksik öğeyi yorumlayın**

Alt öğenin eksikliği tek başına kilit kanıtı değildir. Gizleme ayrı devralınır; **Folder not found** dönebilir veya satırlar atlanabilir. Atanmış kök yolu erişilemez yapabilir. Dosyalar erişimi veya indirme izni de eksik olabilir. Tek denetim değiştirip yenileyin; aynı testi tekrarlayın.

Doğru parola çalışmazsa bir saatlik iznin bitip bitmediğini veya yöneticinin parolayı değiştirip değiştirmediğini kontrol edin. Tahminleri tekrarlamayın. Beş yanlış giriş, sunucuda saklanan ve 15 dakika süren bir deneme engeli oluşturabilir. Ayrı işlem örneği istek sınırı `Retry-After` ile **Too many requests** döndürebilir.

## Beklenen sonuç

Test, kontrol eden üst klasörü veya çalışma alanı sınırını belirler. Alt öğe gezinme, önizleme, indirme, yazma, paylaşım ve senkronizasyonda kuralı tutarlı izler.

## İlgili kılavuzlar

- [Klasörü kilitleyin](/files/lock-folder)
- [Klasörden devralınan kısıtları anlayın](/files/folder-restriction-inheritance)
