---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "tr",
  "revision": 1,
  "title": "Akışla ZIP indirmeyi başlatın",
  "summary": "Dosyalar’dan tek bir ZIP akışı başlatın, tarayıcının kabul etmesini bekleyin ve yinelenen arşiv istekleri başlatmadan indirmeyi doğrulayın.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi; bu revizyon için üretim davranışı test edilmedi. Doğrulanan kaynaklar: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-stream.ts. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts ve apps/api/src/lib/workspace-do/repo/gates.ts doğrulandı. ZIP, kişisel üst klasör erişimini kabul eder; kendi view_only/full_lock modu olan dosyayı her zaman dışlar. Dosya önizleme kilidini açmak kayıtlı modu değiştirmez. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "arşiv indirmeye hazırlık",
    "indirmeye hazırlık ve doğrulama",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
dosya.dev, ayrı bir hazır durum ekranı olan bir arşiv işi oluşturmaz. **ZIP olarak indir**, tarayıcıyı akışla arşiv yanıtına yönlendirir. Dosyalar sayfası hemen **İndirme başlatıldı** ve **ZIP dosyanız tarayıcı tarafından hazırlanıyor.** bildirir. Akış başlarken yeni arşiv sekmesini veya tarayıcı indirmesini açık tutun.

Tek istek en fazla 10.000 dosya ve 5 GiB kaynak veri içerir. Arşivin adı `dosya-download.zip` olur. Dosyalar erişimi ve `download_files` izni gerekir; izni olmayan role **You don't have download permission** döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="ZIP olarak indir kullanılabilirliği, doğrudan akış yanıtı, tarayıcıdaki dosya-download.zip ve son ZIP incelemesini gösteren dört adımlı harita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>ZIP olarak indir</strong> seçeneğini doğrulayın, tek doğrudan akış başlatın, tarayıcıda <code>dosya-download.zip</code> arayın ve üst düzey adlarını inceleyin. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kaynak öğelerin çalışma alanında **Dosyalar** bölümünü açıp rolünüzde indirme işlemlerinin göründüğünü doğrulayın.
2. Gereken dosya veya klasörleri seçin. Seçim çubuğu sayıyı ve **ZIP olarak indir** işlemini gösterir.
3. **ZIP olarak indir** seçeneğini bir kez seçin. Tek arşiv için dosya.dev akış uç noktasını yeni sekmede açar ve **İndirme başlatıldı** gösterir.
4. Sunucu klasörleri gezip ZIP akışını başlatırken yeni sekmeyi veya tarayıcı aktarımını açık tutun. Beklenecek bir dosya.dev ilerleme kartı yoktur.
5. Tarayıcının indirmeler listesinde `dosya-download.zip` arayın. Görünür JSON hata sayfası, arşivin indirme başlamadan reddedildiğini belirtir.
6. Aktarım bitince ZIP’i açın; asılları silmeden veya taşımadan üst düzey adlarını seçimle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosyalar listesinde iki satır seçili; seçim araç çubuğunda ZIP olarak indir işlemi görünür." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Dosyalar seçim araç çubuğunda birleşik arşiv için kullanılan <strong>ZIP olarak indir</strong> işlemi görünür. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tarayıcı `dosya-download.zip` adlı tek indirme başlatır. dosya.dev, akıştan önce arşiv aktarımını kaydeder. Asıl dosya ve klasörler değişmez.

Yeni sekmede **Too many files to archive at once (max 10000)** veya **Archive too large (max 5 GiB)** görünürse klasörü veya seçimi küçültüp ayrı arşivler başlatın. **This folder is empty - there's nothing to download**, seçili klasörde indirilebilir dosya olmadığını belirtir. Genel **No items found** iletisi tüm adayların gizli veya kilitle engellendiği anlamına da gelebilir. Dosyalar’a dönüp görünürlüğü, dosyanın kendi kilidini ve üst klasörleri kontrol edin. Uygun bir parolalı üst klasörü açmak yardımcı olabilir. Dosyanın kendi **Parola** veya **Salt görüntüleme** modunu ZIP’e almak için izinli kişinin bilerek kaldırması gerekir. Yalnız dosya önizlemesini açmak arşive dâhil etmez.

## İlgili kılavuzlar

- [Arşiv indirmek için dosya ve klasör seçin](/uploading/download-files)
- [İndirilen dosya.dev ZIP arşivini doğrulayın](/uploading/verify-downloaded-archive)
