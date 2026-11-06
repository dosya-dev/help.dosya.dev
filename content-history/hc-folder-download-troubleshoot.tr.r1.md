---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör arşivi indirme sorunlarını giderin",
  "summary": "Arşiv sekmesi ve tam ret metniyle boş içerik, kilit, boyut, izin, seçim büyüklüğü ve diğer tarayıcı aktarım hatalarını ayırt edin.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi; bu revizyon için üretim davranışı test edilmedi. Doğrulanan kaynaklar: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-entries.ts. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts ve apps/api/src/lib/workspace-do/repo/gates.ts doğrulandı. ZIP kişisel üst klasör erişimini kabul eder; kendi view_only/full_lock modu olan dosyayı her zaman dışlar. Önizleme kilidini açmak kayıtlı modu değiştirmez. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "klasör indirme sorunları",
    "tarayıcıdan arşiv indirme",
    "dosya.dev yardım",
    "dosya aktarımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
Klasör satırındaki **İndir** veya seçimdeki **ZIP olarak indir**, `dosya-download.zip` arşivini doğrudan tarayıcıya akışla iletir. Sunucu arka plan arşiv işi oluşturmaz. Tanılama için yeni sekmeye, tarayıcı listesine ve tam API ret yanıtına bakın.

Alt öğe sayısından bağımsız olarak tek klasör, tek arşiv isteği olarak kalır. Sunucu dâhil edebildiği dosyalara 10.000 kayıt ve 5 GiB sınırlarını uygular. Gizli dosyalar ve dosya/üst klasör kilidinin engellediği içerik dışlanır. Her şey engelliyse genel **No items found** yanıtı gelebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="İndirme izni, boş veya gizli içerik, 10.000 dosya üst sınırı ve 5 GiB kaynak veri üst sınırını gösteren dört adımlı klasör arşivi tanılaması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Küçük klasör seçmeden tam ret yanıtının izin, görünürlük, 10.000 dosya veya 5 GiB toplam kaynak sınırından hangisiyle ilgili olduğunu belirleyin. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde klasörü bulun. Rolünüzün **İndir** işlemini gösterdiğini doğrulayın. İşlemin yokluğu arşiv boyutuna değil indirme iznine işaret eder.
2. Bir kez başlatıp yeni sekmeyi görünür tutun. Akış başlamış olabileceğinden tekrar tıklamak yerine tam yanıtı kaydedin.
3. **This folder is empty - there's nothing to download** için dosya ekleyin veya dolu klasör seçin. **No items found** için görünürlüğü kontrol edip uygun parolalı üst klasörleri açın. Kendi **Parola** veya **Salt görüntüleme** modu olan dosya, önizlemesi açılsa da ZIP’ten dışlanır. Yalnız izinli kişinin kilidi bilerek kaldırması bunu değiştirir.
4. **Too many files to archive at once (max 10000)** için sorunlu klasörün ağacını bölüp daha küçük alt klasörleri indirin.
5. **Archive too large (max 5 GiB)** için toplam kaynak baytına göre bölün. Yerel tarayıcı kopyalarını silmek sunucu arşiv boyutunu azaltmaz.
6. Yeni `dosya-download.zip` indirmesinin bittiğini doğrulayıp yol ve adlarını inceleyin. Kısmen engelli ağaç, indiremediğiniz dosyaları geçerli olarak dışlayabilir.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Klasör ve tekil dosyalar seçili; Dosyalar araç çubuğunda ZIP olarak indir kullanılabilir." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Klasör arşiv sınırını aşıyorsa aynı araç çubuğunda daha küçük tanılama grubu seçin. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İzin verilen, boş olmayan ve iki sınıra uyan test klasörü tek tarayıcı indirmesi başlatır. Tamamlanan arşiv dâhil edilen içeriğin iç yollarını korur; çalışma alanı değişmez.

**You don't have download permission** için çalışma alanı sahibi veya yöneticisi rolü değiştirmelidir. **Nothing to download - the selection contains no files**, seçili canlı satırların arşiv kaydı üretmediğini belirtir. Akış başladıktan sonraki ağ hatası, dosya.dev yeniden deneme kontrolü olmadan kısmi yerel dosya bırakabilir. Bu kopyayı silin; bağlantı kararlı olunca Dosyalar’dan tekrarlayın.

## İlgili kılavuzlar

- [Dosyalar’dan daha küçük klasör testi indirin](/uploading/download-files)
- [Yavaş yükleme veya indirmeyi düzeltin](/troubleshooting/slow-transfer)
