---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasını güvenle yeniden başlatın",
  "summary": "Senkronizasyon durumu korunsun, kesilen işler yeniden kuyruğa alınsın ve kısmi alım dosyaları silinsin diye dosya.dev uygulamasından normal yolla çıkıp yeniden açın.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts ve apps/desktop/src/main/vault-save.ts üzerinden yerel olarak incelendi. Üretimde istemci süreci yeniden başlatılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü güvenle yeniden başlatma",
    "masaüstü uygulama yaşam döngüsü ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Pencereyi kapatmak genellikle dosya.dev uygulamasını tepsiye gizler. Gerçek yeniden başlatma için **dosya.dev'den çık** veya uygulamanın Çık komutunu kullanın. Bu yol senkronizasyon motoruna ve alım hedeflerine sınırlı temizlik süresi verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Dört panel: senkronizasyon durumunu kaydetme, dosya.dev uygulamasından çıkma, beş saniyelik temizliği bekleme, yeniden açılınca kuyruktaki işleri doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Açıkça çıkış yolunu kullanıp sınırlı temizliği bekleyin. Sonra yarım kalan çalışan işlerin bekliyor durumuna döndüğünü doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Diğer düzenleyicilerdeki çalışmayı kaydedin. dosya.dev başka uygulamanın kaydedilmemiş değişikliklerini koruyamaz.
- Yeniden açılan durumla karşılaştırmak için çiftin durumunu ve varsa `N files not synced` sayısını not edin.

## Adımlar

1. **Senkronizasyon → Genel bakış** içinde etkin aktarımları, çift durumlarını ve dosya hata sayılarını not edin. İsterseniz duraklatın. Ancak motor değişiklikleri anında sakladığından bunun için duraklatmak gerekmez.
2. Tepsi veya menü çubuğunda **dosya.dev'den çık** ya da sistemin uygulamadan çıkış komutunu kullanın. Pencereyi kapatmayı sürecin bittiğine kanıt saymayın.
3. Kapanma için en fazla beş saniye bekleyin. dosya.dev izleyicileri ve yoklamaları durdurur, klasör erişimini bırakır, LAN alımlarını ve Vault düz metin alım hedeflerini iptal eder. Sonra sınırlı çıkış tamamlanır.
4. Yeniden başlatın. Oturum geçersizse oturum açın. Motor oturumsuz başlamaz. Hesap değişimi, hesaplar arası veri sızıntısını önlemek için eski çiftleri kaldırır.
5. **Senkronizasyon → Genel bakış** bölümünü açın. Duran sürecin `running` bıraktığı veritabanı işlemleri başlangıçta bekliyora alınır. Genel duraklatma yoksa etkin çiftler sürer.
6. Önceki çift durumunu ve hata kayıtlarını doğrulayın. Kesilen LAN veya Vault hedefleri tamamlanmış görünen kısmi dosyalar bırakmamalıdır. Teslimi hâlâ gereken kaynak işlemi yeniden deneyin.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Tam çıkış ve yeniden açma sonrası oturumu ve senkronizasyon bağlamını doğrulamak için dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yeniden açılınca hesabı, çalışma alanını, çift durumunu ve bekleyen işleri çıkmadan önce kaydettiklerinizle karşılaştırın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Motor değişiklikleri gerçekleştikçe yazdığından tamamlanan senkronizasyon veri değişiklikleri kayıtlı kalır. Kesilen kuyruk işlemleri süreç sonunda kaydetmeye bağlı olmadan bekliyor durumundan sürer.

dosya.dev yalnızca tepsiye kaybolduysa yeniden **dosya.dev'den çık** seçeneğini seçin. Sistemden zorla sonlandırma normal beş saniyelik temizliği atlayabilir. Ancak sonraki başlangıç yine veritabanında çalışıyor kalan işlemleri kuyruğa alır.

## İlgili rehberler

- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
