---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "tr",
  "revision": 1,
  "title": "Korunan dosyayı klasörler arasında taşıyın",
  "summary": "Kendi kilidi, üst kilitleri, hedef, atanmış kök, izinler ve ad çakışmasını kontrol ettikten sonra korunan dosyayı taşıyın.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx ve apps/api/src/lib/folder-lock-write-gate.unit.test.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "korunan dosyayı klasörler arasında taşıma",
    "Klasör koruması ve erişim ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Taşımak, baytları kopyalamadan veya sürüm oluşturmadan dosyanın üst klasörünü değiştirir. Kaynak/hedefte koruma değerlendirilir. Sonucu etkilenen üyeyle test edin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Kaynak/hedef kontrolü, tek dosya taşıma, devralınan erişim testi ve sonuç doğrulamayla açık tema haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sıra iki klasörün durumunu kaydeder, bir taşıma yapar, üyeyle hedefi test eder; tek kopyanın kaldığını doğrular. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Taşımadan önce**

Üyede dosya taşıma için kullanılan çalışma alanı izni olmalıdır. Sınırlandırılmış üye mevcut/hedef klasöre ulaşabilmelidir. Dosyanın kendi kilidi olmamalı; kaynağın üst klasörleri o görüntüleyen için tam kilitli kalmamalı, hedef tam kilitli olmamalıdır. Taşırken yeniden adlandıracaksanız adlandırma izni de gerekir.

## Adımlar

1. **Dosyalar** bölümünde adı, klasörü, kilidi ve hedef yolunu not edin. Hedefte aynı adlı dosya olmadığını doğrulayın.
2. Kaynak parolalıysa mevcut tarayıcı oturumunda ilgili üst klasörün kilidini açın. Görüntüleyici erişimi bir saattir; başkasının klasör korumasını kaldırmaz.
3. Dosya menüsünden taşıma seçip izinli hedefi onaylayın. Web **Taşınamadı.** ve **Dosya taşınamadı.** bildirirse aşağıdaki API nedenini inceleyin.
4. İki klasörü yenileyin. Kaynaktan kaybolup hedefte aynı boyut/sürümle bir kez göründüğünü doğrulayın.
5. İstenen üyeyle oturum açın. Hedefin devraldığı kurallarda liste, önizleme, indirme ve yüklemeyi yeniden test edin.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdf için Kilitsiz, Salt görüntüleme ve Parola gösteren dosya.dev dosya kilidi örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya iletişim kutusu, taşımadan önce kaynak/hedef klasörün korumasını belirlemek için kullanılan üç modu gösterir. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Tam ret nedenleri**

Sunucu **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** veya **A file with this name already exists in the target folder** döndürebilir. Erişim sınırında **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** veya **Target folder not found** gelebilir.

Yazma erişimini genişletmek istenmiyorsa sırf taşımak için hedef kilidini kaldırmayın. Başarılı taşıma, üst klasör ilişkisini ve etkinlik kaydını değiştirir; eski klasörde kurtarılabilir kopya bırakmaz. Yanlışsa geri taşıyın.

## Beklenen sonuç

Dosya yalnızca seçili hedefte bulunur; bayt ve sürüm geçmişini korur. Hedefin devralınan kilit, gizleme, rol ve atanmış kök kurallarına hemen uyar.

## İlgili kılavuzlar

- [Klasörü kilitleyin](/files/lock-folder)
- [Klasörden devralınan kısıtları anlayın](/files/folder-restriction-inheritance)
