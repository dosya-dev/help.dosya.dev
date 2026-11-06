---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "tr",
  "revision": 1,
  "title": "Kilit ile rol kısıtlaması arasında seçim yapın",
  "summary": "Kimlerin ne yapacağını belirleyip uygun denetimi seçin: klasör parolası, salt görüntüleme kilidi, çalışma alanı rolü veya atanmış kök.",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/lock-modal.tsx, apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx ve apps/api/src/lib/folder-lock-gate.unit.test.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/workspace-do/repo/gates.ts filesBlockedByFolderLock/blockedDownloadFileIds ve apps/api/src/lib/download-guard.ts, üst yol taramasında yalnızca en yakının değil tüm geçerli kilitli üstlerin değerlendirildiğini doğruladı. İlk tam inceleme tarihi korundu; üretim erişimi değişmedi.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "klasör kilidi veya kısıtlama seçimi",
    "Klasör koruması ve erişim ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
Klasör kilidi, çalışma alanı rolü ve atanmış kök farklı erişim sorunlarını çözer. Mevcut klasörü değiştirmeden gereken sınırı belirleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="Klasörü belirleme, erişim sınırı seçme, üyeyle test ve kayıtlı kuralı doğrulamanın açık tema karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Karar haritası; klasör yolunu, erişim denetimini, üye testini ve kayıt kontrolünü ayırır. Talimatlar kırpılmış kartlara gizlenmez. <a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Doğru sınırı seçin**

- **Salt görüntüleme**, klasör kilit modudur. İzinli üyeler ağaçta gezinebilir ve önizleyebilir; indirme engellenir. Parola istemez.
- **Parola**, klasör ağacını tam kilitler. Kilit açılana kadar üyeler içeriği gezemez, içine öğe ekleyemez veya mevcut paylaşım bağlantılarını kullanamaz. Başarılı kilit açma, o görüntüleyene bir saatlik erişim verir.
- **Çalışma alanı rolü**, genel yükleme, indirme, taşıma, gizleme veya kilitleme izinleri verir. Rol tek başına parolalı klasörü açmaz.
- **Atanmış kök klasör**, üyeyi tek alt ağaca sınırlar. Ulaşabileceği bölümü belirler; alt ağaçtaki kilitler yine geçerlidir.

Denetimler birleştirilebilir. Örneğin katkıda bulunan, Client A ile sınırlandırılıp rolüyle indirmeden men edilebilir; Client A/Legal üzerinde yine parola kilidiyle karşılaşabilir.

## Adımlar

1. Etkilenen kişileri ve en küçük ilgili alt ağacı belirleyin. Yüksek izinler üye deneyimini gizleyebildiği için çalışma alanı sahibiyle test etmeyin.
2. Ulaşabilen herkes önizlesin ama indirmesin istiyorsanız klasör menüsünün kilit işleminden **Salt görüntüleme** seçeneğini seçip uygulayın.
3. Gizli bilgi girilene kadar kapalı kalacaksa **Parola** seçeneğini seçin. Baş/son boşlukları çıkarılınca en az sekiz karakter kalan parola girip kaydedin. İç boşluklar asgari karakter sayısına dâhildir.
4. Kalıcı üye sınırı veya işlem izinleri için ayarlardan rolü/atanmış kökü değiştirin. Yalnızca üye ve rol yönetebilen yöneticiler değiştirmelidir.
5. Temsili üye olarak oturum açın. Listelemeyi, dosya önizlemeyi, indirmeyi, klasöre yüklemeyi ve önemli mevcut paylaşım bağlantısını test edin.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdf için Kilitsiz, Salt görüntüleme ve Parola seçenekleriyle dosya.dev dosya kilidi örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya örneği klasörlerdeki üç modu gösterir. Klasör açıklamaları, seçili modu tüm alt ağaca uygular. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Önemli etkileşimler**

Alt öğenin **Kilitsiz** olması kilitli üst klasörü geçersiz kılmaz. Yoldaki koruması geçerli olan her üst klasör işlemi kontrol eder. Yakın kilidi açmak/kaldırmak kalan üst klasör kısıtını aşmaz. Kilidi kaldırmak gizleme kurallarını, rol izinlerini veya atanmış kökü kaldırmaz. Paylaşım erişimi bir saatlik görüntüleyici belirtecini kullanmaz. Tam kilitli veya salt görüntüleme alt ağaçları senkronizasyona dâhil edilmez.

Erişim değişikliği bütün alt ağacı hemen açabilir veya engelleyebilir. İlk ayarı kaydedin. Üretim klasörüne uygulamadan hassas olmayan dosyalarla test edin.

## Beklenen sonuç

Seçim amaca uyar: kilit tek alt ağacı korur, rol genel işlemleri tanımlar, atanmış kök üyenin ulaşacağı alt ağacı sınırlar. Üye yenileyince ve tekrar oturum açınca aynı sınırı görür.

## İlgili kılavuzlar

- [Klasörü kilitleyin](/files/lock-folder)
- [Klasörden devralınan kısıtları anlayın](/files/folder-restriction-inheritance)
