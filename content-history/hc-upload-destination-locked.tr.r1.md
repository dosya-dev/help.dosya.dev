---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "tr",
  "revision": 1,
  "title": "Hedefin engellediği yüklemeyi düzeltin",
  "summary": "Hedefin kilidini ve rol kısıtlamalarını kontrol edin. Yazılabilir klasör seçip etkilenen yüklemeyi bilinçli olarak yeniden başlatın.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts ve ilgili yerel testler üzerinden kaynaklar incelendi. Akış şeması kaynakla doğrulanan kilit kurtarma seçeneklerini kurgusal dosya ayrıntılarıyla gösterir.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "yükleme hedefi kilitli",
    "yükleme izni reddedildi",
    "yazılabilir bulut klasörü",
    "klasör erişimi yükleme",
    "dosya.dev bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Hedef klasör veya herhangi bir üst klasörde **tam kilit** varsa yükleme içerik ekleyemez. Web uygulaması sunucunun `folder_locked` kodunu **Bu klasör kilitli. Açmak için parolasını girin.** olarak gösterir. **Salt görüntüleme** kilidi indirmeyi kontrol eder. Tek başına yeni yüklemeyi engellemez.

Başarısız satır, oluşturulduğu sırada seçili olan çalışma alanını ve klasörü korur. **Yeniden dene** aynı hedefe gönderir. **Yükleme seçenekleri → Klasör** değişikliği sonradan eklenen dosyaları etkiler. İlk yolun kilidini açmaya veya başka yazılabilir klasör için yeni satır oluşturmaya karar verin.

## Başlamadan önce

- İlk kaynak dosyayı bu tarayıcı sekmesinde hazır tutun. Yenilemeden sonra başarısız satır, kaynak tekrar seçilmeden yeniden denenemez.
- Etkin çalışma alanını doğrulayıp yükleme listesini genişletin veya **Yüklemeler → Yükleme kuyruğu** bölümünü açın.
- Erişimi değiştirmeden satırın tüm iletisini okuyun. **Destination folder not found**, **This folder is outside the folder you're confined to** ve rol izni hatası farklı çözümler gerektirir.

## Adımlar: hedefin engellediği yüklemeyi düzeltin

1. Başarısız dosya adını bulup satırındaki hedefi not edin. Hatayı kaydetmeden satırı kaldırmayın.
2. **Dosyalar** bölümünü açıp o klasöre gidin. Üst klasör tam kilitliyse klasör sayfası parola alanı ve **Kilidi aç** gösterir. Bu erişim hesabınızda **bir saat** sürer.
3. Klasör parolasını girin. Başka üyenin oturumunda açmak sizin kilidinizi açmaz. Süresi dolan erişim yenilenmelidir.
4. Sekme kaynak baytları tutarken mevcut yükleme satırına dönüp **Yeniden dene** seçin. Başarılı kilit açma, satırın ilk hedefini korumasını sağlar.
5. O alanın kilidini açmamanız gerekiyorsa **Yüklemeler** sayfasını açın. **Yükleme seçenekleri → Klasör** altında izinli hedef seçip kaynağı yeniden seçin. Ayrı kuyruk satırı oluşturulur.
6. **Bitti** durumunu bekleyip **Dosyalar'da aç** seçin. Son klasörü, dosya adını ve boyutu doğrulayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Kilitli hedefte engellenen yüklemeyi kurtarma şeması: klasörü kaydedin, kilitli üst klasörü açın veya yazılabilir hedef seçin, yeniden deneyip tamamlanan dosyayı doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkilenen klasörü kaydedin. Kilitli üst klasörü açın veya yazılabilir hedef seçin. Tamamlanan dosyayı Dosyalar’da doğrulayın. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Güvenlik notu.** Yeni hedefte aynı dosya adı bulunabilir. dosya.dev aynı adlı yüklemeyi başka sürüm sayabilir. Yeni satırı başlatmadan önce hedefi inceleyin.

## Beklenen sonuç

Amaçlanan satır hesabınızın yazabildiği klasörde **Bitti** olur. Kaydedilmiş sonucu doğruladıktan sonra diğer başarısız satırı listeden kaldırabilirsiniz. Kuyruk geçmişini kaldırmak bulut dosyasını silmez.

## Sınırlar ve önemli ayrıntılar

- Klasörün tam kilidi, normalde açık alt klasörler dâhil tüm alt ağacını kapatır. İlgili üst klasörün kilidini hesabınızda açmak, bir saatlik erişim bitene kadar yüklemeyi açar.
- Bulunmayan veya gizli klasör bilerek **Destination folder not found** döndürür. Gizli klasörün varlığını tahmin etmek yerine yöneticiden yolu doğrulamasını isteyin.
- Klasörle sınırlı üyeler yalnızca atanmış köklerinin içine yükleyebilir. Tam ret **This folder is outside the folder you're confined to** olur.
- Yükleme sayfasını açmak **Yüklemeye erişim**, dosya göndermek **Dosya yükle** gerektirir. İkincisi yoksa sayfa **Rolünüzün dosya yükleme izni yok** gösterir.
- Kilidi değiştirmek rolün kilitleme iznini gerektirir. Yalnızca parolayı bilen üye, ayarlanmış kilidi kaldırmadan klasörü geçici olarak açabilir.

## Sorunları giderin

**Klasör açılıyor ama Yeniden dene hâlâ kilitli diyor.** Kilitli üst klasörü yükleme satırının sahibi olan aynı hesapla açtığınızı doğrulayın. Birden fazla üst klasör kilitliyse yeniden denemeden gereken her klasörü açın.

**Yeniden dene aynı hedef hatasını veriyor.** Satır ilk klasörü işaret eder. Kaldırıp **Yükleme seçenekleri** altında yazılabilir hedef seçin ve kaynak dosyayı yeni yükleme olarak ekleyin.

**Satır yenilemeden sonra kaldı ve Yeniden dene kapalı.** Tarayıcıda yerel baytlar artık yoktur. Satır **Kesintiye uğradı** durumundaysa **Devam et** ile eşleşen ad ve bayt boyutundaki dosyayı yeniden seçin. Değilse kaldırıp yeni satır oluşturun.

**Hatada Destination folder not found yazıyor.** Klasör silinmiş, rolünüzden gizli veya artık erişilemezdir. Görünür klasör seçin. Yeniden denemek o başvuruyu düzeltemez.

**Sayfa rolünüzün yükleyemediğini söylüyor.** Rol yöneticisinden **Dosya yükle** iznini isteyin. Kilitsiz klasöre geçmek çalışma alanı iznini atlamaz.

## İlgili kılavuzlar

- [Başarısız yükleme sorununu giderin](/troubleshooting/failed-upload)
- [Klasörü parolayla kilitleyin](/files/lock-folder)
- [Çalışma alanı üyesini tek klasörle sınırlayın](/workspaces/folder-access)
