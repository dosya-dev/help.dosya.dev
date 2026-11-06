---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "tr",
  "revision": 1,
  "title": "Dalga biçimiyle ses içinde ilerleyin",
  "summary": "Tıklama, sürükleme ve beş saniyelik tuşlarla tarayıcı dalga biçiminde konum seçin. İmleçteki zamanı okuyun ve 80 MiB analiz sınırında yedek kontrolü öğrenin.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx ve packages/audio-player/src/peaks/extract.ts üzerinden yerel doğrulama yapıldı. Üretim ortamında dalga biçimi etkileşimi yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "ses dalga biçimi konum seçme",
    "Gelişmiş ses oynatma",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
Web dalga biçimi yatay konumu mevcut parçanın süresine eşler. Analiz 900 tepe değeri üretir. Ardından tuval bunları mevcut genişliğe sığan çubuk sayısına göre yeniden örnekler. Zamanlı yorum düğmeleri tuvalin üzerinde ayrı satırdadır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Dalga biçiminde konum seçme akışı: zamanı görmek için üzerine gelin, tıklayın veya sürükleyin, beş saniyelik ok hareketini deneyip yeni konumdaki geçen süreyi doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dalga biçiminde konum seçme akışı: zamanı görmek için üzerine gelin, tıklayın veya sürükleyin, beş saniyelik ok hareketini deneyip yeni konumdaki geçen süreyi doğrulayın. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Tarayıcı medya süresini öğrenene kadar bekleyin.
- Dalga biçimi analizi, ham dosyanın tamamını yalnız kayıtlı boyutu 80 MiB veya daha azsa alır.
- Bilmediğiniz bir bölüme atlamadan önce sesi kısın.

## Adımlar

1. Desteklenen ses dosyasını açın. Oynatıcı bilgilerinin altındaki dalga biçimini bulun.
2. İmleci üzerinde gezdirin. Açılan zaman etiketi, o yatay noktaya karşılık gelen konumu gösterir.
3. Seçtiğiniz konuma bir kez tıklayın. Yeni oynatma konumunu geçen `mm:ss` değeriyle karşılaştırın.
4. Kesintisiz konum seçmek için dalga biçiminde basılı tutup sürükleyin. İstediğiniz anda bırakın.
5. Dalga biçimine odaklanıp Sol Ok veya Sağ Ok ile hedefi 5 saniye değiştirin. Değerler sıfır ile parça süresi arasında tutulur.
6. Dalga biçimi üzerinde zamanlı yorum düğmesi varsa kayıtlı milisaniyeye gitmek ve yorumu açmak için seçin.


### Çizim ve yedek kontrol

Tepe çıkarma işlemi sesi 8 kHz hızında çözümler ve sonucu 900 değere indirger. Tuval çizilirken, görünür alanına göre belirlenen çubuk sayısına uymak için yeniden örneklenen her kümedeki en büyük değer alınır. Başarıyla çıkarılan veri dosya kimliği ve sürümüne göre önbelleğe alınır. Dalga biçimi 620 ms boyunca büyüyerek görünür. Hareket azaltma açıksa hemen görünür.

Dosya 80 MiB üzerindeyse veya alma/çözümleme işlemi sonuçlanmazsa dosya.dev normal **Oynatma konumu** aralığını gösterir. Süre bilindiğinde bu yedek kontrolle de konum değiştirilebilir. Bu, sesin sunucudaki dalga biçimi işini beklediği anlamına gelmez. Analizin tümü tarayıcıda yerel olarak yapılır.

Oynatma konumunu değiştirmek, yorum seçmek ve tepeleri önbelleğe almak yeni sürüm oluşturmaz veya baytları değiştirmez. Daha sonra yüklenen sürüm kendi önbellek anahtarını alır.

## Beklenen sonuç

Oynatma konumu ve geçen süre, tıklanan, sürüklenen, tuşla seçilen veya yorumla işaretlenen noktaya atlar. Tepe değerleri yoksa yedek aralık desteklenen konum seçme yolunu sunar.

## İlgili kılavuzlar

- [Medya dosyalarını önizleyin](/files/media-preview-controls)
- [Ses konumu seçilemiyorsa yapabilecekleriniz](/files/audio-troubleshoot-seek-unavailable)