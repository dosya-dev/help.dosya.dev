---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "tr",
  "revision": 1,
  "title": "Oynatmayla eşleşmeyen şarkı sözlerini düzeltin",
  "summary": "Kabul edilen zaman damgası biçimini, sıralı satırları, mevcut oynatma zamanını ve tarayıcıdaki zamansız metin davranışını denetleyerek şarkı sözü vurgusunu düzeltin.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx ve bunların birim testleri üzerinden yerel doğrulama yapıldı. Üretim ortamında şarkı sözü zamanlaması yeniden denenmedi.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "ses şarkı sözü zamanlama sorun giderme",
    "Ses oynatma sorunlarını giderme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
Web oynatıcısı, zamanı mevcut oynatma konumuna eşit veya daha erken olan son ayrıştırılmış şarkı sözü satırını vurgular. Bu satırı ortaya doğru kaydırır. Hareket azaltma açıksa yumuşak kaydırma kullanılmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Şarkı sözü zamanlamasını düzeltme akışı: oynatma zamanını geçerli satırlarla karşılaştırın, zaman damgası biçimini inceleyin, ayrı düzeltilmiş deneme yükleyip satır sınırlarında konum seçin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şarkı sözü zamanlamasını düzeltme akışı: oynatma zamanını geçerli satırlarla karşılaştırın, zaman damgası biçimini inceleyin, ayrı düzeltilmiş deneme yükleyip satır sınırlarında konum seçin. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Kabul edilen zaman biçimi

Zamanlı satır `[mm:ss]`, `[mm:ss.xx]` veya `[mm:ss:xx]` ile başlamalıdır. Dakika bir ile üç basamak, saniye tam iki basamaktır. Bir şarkı sözü satırından önce birden fazla zaman damgası olabilir. dosya.dev her biri için bir zamanlı satır oluşturur ve tümünü zamana göre sıralar. Herhangi bir zamanlı satır ayrıştırılınca başında geçerli zaman damgası olmayan satırlar ve üstveri başlıkları görünümden çıkarılır.

## Adımlar

1. MP3 dosyasını tarayıcıda açıp **Şarkı sözleri** sekmesini seçin. Kolayca ayırt edebileceğiniz bir satırda oynatmayı başlatın.
2. Görünen geçen süreyi etkin şarkı sözüyle karşılaştırın. İlgili zamanın hemen öncesine ve sonrasına gitmek, hatalı zaman damgasını ses kodlamasındaki gecikmeden ayırmaya yardımcı olur.
3. Yerel kopyanın gömülü şarkı sözü çerçevesini inceleyin. Eksik köşeli parantez, tek basamaklı saniye, desteklenmeyen saat alanı, ondalık virgül veya metinden sonraya yazılmış zaman damgası olup olmadığını denetleyin.
4. Şarkı sözlerinin desteklenen ID3 `USLT`/`ULT` çerçevesinde veya onaylı `TXXX`/`TXX` açıklamasında ve ilk 256 KiB içinde erişilebilir olduğunu doğrulayın.
5. Zaman damgalarını yerelde düzeltip ayrı deneme dosyası yükleyin. Özgün sürümü değiştirmeden önce yeniden açıp birkaç satırın zaman sınırında konum seçin.


### Zamansız metin ve zaman kayması

Düz metne dönüş tüm satırları kapsar. Hiç zamanlı satır ayrıştırılamazsa boş olmayan her ham satır, bozuk veya başlığa benzeyen satırlar dâhil, sıfır zamanında vurgusuz gösterilir. Tek bir zamanlı satır bile ayrıştırılırsa yalnız geçerli zamanlı satırlar görünür. Zamansız satırlar yanlarında kalmaz. Ayrıştırıcı sırası karışmış zamanlı satırları sıralar. Genel zaman kaymasını hesaplamaz veya müzikten önce kodlanmış sessizliği telafi etmez.

Tüm satırlar sürekli erken veya geç geliyorsa kaynak şarkı sözlerindeki zaman damgalarını ayarlayın. dosya.dev içinde şarkı sözü düzenleyicisi yoktur. Düzeltilmiş medyayı yüklemek buluttaki baytları değiştirir ve mevcut dosyayı kullanan paylaşımları etkileyebilir. Deneme doğrulanana kadar özgün dosyayı saklayın.

## Beklenen sonuç

Zamanlı girdide, oynatma ayrıştırılan zamana ulaştığında geçerli satır etkinleşir. Zamanlı olmayan satırlar gösterilmez. Hiç zamanlı satır ayrıştırılamazsa boş olmayan tüm satırlar senkronizasyon olmadan okunabilir kalır. Denemek ve konum seçmek saklanan sesi değiştirmez.

## İlgili kılavuzlar

- [Zamanlı şarkı sözlerini gösterin](/files/audio-lyrics)
- [Eksik şarkı sözleri sorununu giderin](/files/audio-lyrics-troubleshoot)