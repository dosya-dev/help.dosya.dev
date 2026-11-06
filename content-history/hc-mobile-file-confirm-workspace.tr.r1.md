---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde etkin çalışma alanını doğrulayın",
  "summary": "Dosya açma, paylaşma, taşıma veya yüklemeden önce mobilde etkin çalışma alanını, rolü, klasör kapsamını, depolamayı ve yedekleme hedefini doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx, apps/mobile/src/files/workspaceStore.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil dosya çalışma alanını doğrula",
    "mobil dosya işlemi ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
Alan değiştirici, **Dosyalar**, **Yedek** ve **Ayarlar** üstündeki ad/rol denetimidir. Mobil liste ve işlemlerin çoğunun kullanacağı çalışma alanını belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Başlık denetimi, alan seçici ayrıntıları, seçim onayı, iki saniyelik geçiş ve Dosyalarda doğrulamayı gösteren çalışma alanı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başlık seçicisini açın. Rol, klasör kapsamı, depolama ve yedek rozetlerini karşılaştırıp alanı seçin. Geçişi bekleyip Dosyaları doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Etkin seçim cihazda saklanıp yeniden açılışta geri gelir. Kayıtlı alan artık yoksa depolanan durum yüklenince kullanılabilir ilk çalışma alanı seçilir.

## Adımlar

1. Dosya açmadan veya yıkıcı işlem başlatmadan üstteki çalışma alanı adını okuyun.
2. İkinci satırda rolü okuyun. Klasörle sınırlı üye izinli klasör adını da görür.
3. Ada dokunup **Çalışma alanlarınız** listesini açın.
4. Her alanın adı, boş depolama alanı, yedek kalkanı ve varsa **Yedekleniyor…** işaretini karşılaştırın.
5. Doğru alanı seçin. Sorgular yenilenirken iki saniyelik geçişi bekleyin.
6. **Dosyalar** sekmesine dönün. Yükleme, taşıma, paylaşma veya silmeden önce beklenen kök klasörleri veya boş durumu doğrulayın.

### Göstergelerin anlamı

Onay işareti gösterilen alanı belirtir. Kalkan, yedek hedefi olarak ayarlı alanı gösterir. Her güncel dosya işleminin o alanı hedeflediği anlamına gelmez. **Yedekleniyor…**, süren yedeklemenin kullandığı alanı işaretler.

Rol satırı Sahip, Yönetici veya ayarlı başka rol gösterebilir. Erişim tek kök klasörle sınırlıysa adı eklenir. Kapsam dışı dosyaların görünmemesi beklenir. Bu dosyalara uygulamada klasör değiştirerek ulaşılamaz.

### Kendi bağlamını taşıyan işlemler

Arama veya derin bağlantıdan açılan dosya, görünenden başka alana ait olabilir. İndirme yöneticisi varsa dosyanın kendi çalışma alanı kimliğini kaydeder. Böylece alan değişse de süren aktarımın etiketi doğru kalır. Yeni göz atma, arama, yükleme, kişi yedekleme, harita işaretleri ve yinelenen dosyaları incelerken başlıktaki alanı esas alın.

Seçiciden alan oluşturduğunuzda hemen o alana geçersiniz. Hızlı oluşturma depolama bölgesi seçicisi sunmaz; en yakın bölgeyi sunucu seçer.

## Beklenen sonuç

Başlık doğru alanı ve rolü gösterir. Geçiş ekranı kalkınca dosya listesi o bağlama uyar. Dosyaya özel yol kendi alan kimliğini taşımıyorsa sonraki alan kapsamlı işlemler seçimi kullanır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobilde dosya indirme](/files/mobile-download-file)
