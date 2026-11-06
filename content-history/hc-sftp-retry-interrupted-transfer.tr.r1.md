---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "Kesilen SFTP aktarımını yeniden deneyin",
  "summary": "Kesilen SFTP aktarımında yalnızca değişmemiş indirmeyi sürdürün. Yüklemeyi sıfır bayttan başlatıp tüm baytları doğrulayın.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts ve apps/help/src/content/articles/sftp-resume-transfer.md kaynakları yerelde incelendi. Üretim aktarımı kesilmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "kesilen SFTP aktarımını yeniden deneme",
    "SFTP bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
Güncel SFTP ağ geçidinde indirme ve yükleme kurtarma farklıdır. Okumalar konum kabul eder; istemci değişmemiş uzak indirmeyi sürdürebilir. Yazma tanıtıcıları boş başlar ve yalnızca CLOSE’ta kaydedilir. Sunucu mevcut başlangıcı yüklemez; yüklemede Resume, Append, `reput` ve `put -a` başlangıç baytlarını eksik bırakabilir. Kullanılmamalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Dört adım: Kesilen aktarımı sınıflandırın, yalnızca değişmemiş indirmeyi sürdürün. Eksik yüklemeyi yeniden başlatıp CLOSE sonucunu ve baytları doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Kesilen aktarımı sınıflandırın, yalnızca değişmemiş indirmeyi sürdürün. Eksik yüklemeyi yeniden başlatıp CLOSE sonucunu ve baytları doğrulayın. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Başarılı CLOSE’a ulaşmayan kesilmiş yükleme normalde uzakta kaydedilmiş dosya bırakmaz. İstemci kaydetmeden sonra yanıtı kaybettiyse tam dosya veya yeni sürüm zaten olabilir. Gereksiz değiştirmeyi önlemek için tekrar göndermeden dosya.dev’i inceleyin.

## Adımlar

1. Hatanın yükleme mi indirme mi olduğunu, kaynak/hedef yollarını, son istemci mesajını ve iki tarafta görünen boyutları kaydedin. Henüz genel **Resume** düğmesine basmayın.
2. İndirmede, yerel kısım başladıktan sonra uzak adın, bayt boyutunun ve sürümün değişmediğini doğrulayın. Değişen değer varsa yerel kısmı silin veya ayırın; sıfırdan başlayın.
3. Değişmemiş indirmeyi istemcinin konumdan okuma özelliğiyle sürdürün. Son boyutu ve yerel sağlama toplamını güvenilir kaynakla karşılaştırın. dosya.dev, dosya en az 64 MiB olduğunda büyük okumaları sınırlı aralık önbelleğinden sunar.
4. Yüklemede dosya.dev **Dosyalar** içindeki hedefi inceleyip SFTP ile yeniden listeleyin. Zaten tamamlanmış hedefi koruyun. Yoksa tüm yerel dosyayı sıfır konumundan benzersiz geçici adla başlatın.
5. Yeniden yüklemenin son CLOSE yanıtını bekleyin. Uzak listedeki ad/boyutu karşılaştırıp sağlama toplamı için geri indirin. Başka kopyayı yalnızca doğrulamadan sonra değiştirin veya kaldırın.
6. Yeniden deneme API 429 döndürürse bildirilen beklemeye uyun. Ağ veya 5xx hatası sonrası CLOSE belirsizse yazmadan önce hedefi yeniden inceleyin. İçerikleri farklıysa iki dosyayı da koruyun.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Kurtarma öncesi ayrılan iki yön olan put ve get komutlarını Aktar kartında gösteren dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kurtarma öncesi ayrılan iki yön olan put ve get komutlarını Aktar kartında gösteren dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Mevcut ada tam yükleme, dosya.dev’in sürümlü yazma yolunu izler. Saklama kuralları altında eski sürümü korurken güncel baytları değiştirebilir. Yeni adla başlamak, doğrulama bitene kadar mevcut dosyanın baytlarını değiştirmez. Güncel ağ geçidi boş yüklemeleri kaydetmez.

Dağıtılan yükleme sınırı 352 MiB’dir. Çalışma alanı ilkesi, kalan depolama alanı, rol veya erişim bilgisi sınırları daha küçük dosyayı reddedebilir. Etkin sınır aşılırsa bayt konumunu değiştirmek yerine desteklenen başka bir yükleme yolu kullanın.

## Beklenen sonuç

Değişmemiş indirme sürdürülüp tam doğrulanmış yerel dosya olur veya yükleme sıfır bayttan başlayıp tam bir doğrulanmış uzak kopya kaydeder. Hiçbir kısmi başlangıç geçerli dosya.dev yüklemesi sayılmaz.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
