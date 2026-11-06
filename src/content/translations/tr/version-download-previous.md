---
{
  "articleId": "hc-version-download-previous",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyanın önceki sürümünü indirin",
  "summary": "Eski sürümü Dosyalar ayrıntı panelinden indirin; üstveri ve yerel baytları doğrulayın. En yeni’yi getiren görüntüleyici başlığındaki bağlantıyı kullanmayın.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx ve apps/api/src/pages/api/files/[id]/download.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "önceki sürümü indirme",
    "Sürüm geçmişi işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Dosya satırını seçmek ayrıntı panelini açar. **Sürümler** bölümünde her sürümün kendi indirme simgesi vardır. Eski baytlar için desteklenen görünür yol budur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Dosyayı seçme, Sürümler satırını bulma, uygun eski sürümü indirme ve yerel kopyayı doğrulamanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, tam kilitle korunmayan dosyanın eski sürüm indirme denetimini izler. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde hedef satıra bir kez tıklayıp ayrıntı panelini açın. İndirmeden adı, güncel sürüm rozetini, klasör bağlamını ve önizlemeyi doğrulayın.
2. Panelde **Sürümler** bölümünü bulun. Satırda `vN`, boyut, yükleyen veya **Bilinmiyor**, göreli zaman ve indirme simgesi vardır. Güncel satır yeşildir.
3. `full_lock` olmayan dosyada gereken eski satırın indirme simgesini seçin. Bağlantı `?version=N` içerir; güncel dosya yerine o satırı ister.
4. Üyelik, Dosyalar erişimi, klasör kısıtı, indirme izni, gizlilik, üst klasör kilidi ve dosyanın kendi kilidi kontrol edilirken sekmeyi açık tutun. Satır bağlantısında `ut` kilit açma belirteci yoktur. Bu nedenle önizleme kilidini açsanız da `full_lock` eski sürüm indirmesi reddedilir.
5. Yanıtı farklı yerel adla kaydedin. Sunucu buluttaki adı kullanır. Başka indirmenin üzerine yazmamak için yerelde `-v2` gibi ek koyun.
6. Yerel bayt boyutunu seçili satırla karşılaştırıp güvenilir uygulamada açın. API `Version not found` döndürürse paneli yenileyin; sürümün hâlâ bulunduğunu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="v3 En yeni ve seçilebilir eski v2/v1 satırları bulunan dosya Sürümler paneli." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Ekran görüntüsü, istenen eski sürümü seçmek için numaralı geçmiş satırlarını gösterir. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Görüntüleyici başlığı uyarısı.** Tam önizleme görüntüleyicisinde eski satırı seçip ham baytları inceleyebilirsiniz. Ancak başlıktaki **İndir** bağlantısı sürüm parametresiz oluşturulur; En yeni’yi getirir. Eski sürümü indirmek için Dosyalar ayrıntı panelindeki satır simgesini kullanın.

**Tam kilit sınırı.** Korumayı yönetme izniniz varsa dosyanın tam kilidini kaldırın veya değiştirin, eski satırı indirin, ardından istenen korumayı geri uygulayın. Bu izin yoksa mevcut tarayıcıda kilit açma belirteci taşıyan desteklenmiş eski sürüm indirme bağlantısı yoktur.

**Ne değişir?** Seçili sürümün baytları geçerli dışa veri aktarımı kotasından sayılır. İndirmek sürümü geri yüklemez, sürüm oluşturmaz veya bulut dosyasını değiştirmez.

## Beklenen sonuç

Uygun dosyada yerel kopya seçili eski satırın içerik ve boyutuyla eşleşir. Bulut kaydı mevcut En yeni sürümde, geçmiş değişmeden kalır. Tam kilitli dosya, yetkili kişi korumayı değiştirene kadar engellenir.

## İlgili kılavuzlar

- [İndirmeden sürüm geçmişini inceleyin](/files/version-history)
- [Doğrulama için dosya üstverilerini bulun](/files/file-details)
