---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "tr",
  "revision": 3,
  "title": "Tek dosyayla yükleme ön kontrolü yapın",
  "summary": "Son klasöre benzersiz adlı örnek gönderip Bitti yazmasını bekleyin. Dosyayı görüntüle ve Dosya ayrıntıları ile hedefi, adı ve boyutu doğrulayın.",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi. Bu revizyonun üretim davranışı denenmedi. Doğrulama kaynakları: apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/components/file-detail-panel.tsx.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "tek dosyayla yükleme testi",
    "Yükleme hazırlığı ve ön kontrol",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
Tek dosyalık ön kontrol büyük yüklemeden önce gerçek çalışma alanını, klasörü, rolü, depolama alanı kontrolünü, uzantı ilkesini, aktarım yolunu ve tamamlama sonucunu sınar. Benzersiz adlı küçük temsilî dosya kullanın. Hedefte tam ad çakışması mevcut öğenin yeni sürümünü oluşturabilir.

**Yüklemeler** yoluna erişim için `access_upload`, yükleme alanını kullanmak için `upload_files` izni gerekir. Çalışma alanı uzantıyı, boyutu, üye başına depolama alanını, eşzamanlı yüklemeleri veya hedef klasörü kısıtlayabilir. 50 MiB üzerindeki dosyalar, devam edilebilir yüklemeyle 10 MiB'lik parçalar halinde aktarılır. Küçük bir test dosyası, çok parçalı yükleme yolunu sınamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="Çakışmasız örnek, son Klasör seçimi, Kuyrukta’dan Bitti’ye izleme, hedef yolu ve indirilen bayt doğrulamasını gösteren dört adımlı tek dosya ön kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Son hedefte temsilî tek dosya kullanın. Hata durumunda durun; yüklemenin kapsamını genişletmeden önce kayıtlı yolu ve indirilen baytları doğrulayın. <a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Uzantısı büyük grupla eşleşen, hedefte adı bulunmayan küçük kaynak dosya oluşturun veya seçin.
2. **Yüklemeler** bölümünü açıp etkin çalışma alanını doğrulayın. **Yükleme seçenekleri** altında **Klasör** alanında son hedef konumu seçili olsun.
3. **Dosya seç** seçeneğini seçip yalnızca örneği ekleyin. **Yükleme kuyruğu** içinde beklenen ad ve boyutta tek dosya olduğunu doğrulayın.
4. Satır **Kuyrukta**, yüzde ilerlemesi ve sonunda **Bitti** olurken sekmeyi açık tutun. Başka kaynak eklemeden **Hata** nedenini inceleyin.
5. Tamamlanan satırda **Dosyayı görüntüle** seçeneğini seçip **Dosya ayrıntıları** bölümünü açın. Kayıtlı ad ve görünen boyutu yerel örnekle karşılaştırın.
6. **Klasörüne git** seçeneğini seçip dosyanın son klasörde olduğunu doğrulayın. Ön kontrol bayt almayı da sınamalıysa indirip açın.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Tek dosya ön kontrolünden önce hedef içeriği görünür ve Yükle düğmesi vurgulanmış dosya.dev Dosyalar görünümü." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Vurgulanan <strong>Yükle</strong> işleminden önce hedefte ad çakışmasını inceleyin. <a href="/screenshots/files-upload-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Örnek **Bitti** olur, tamamlanmış satırından açılır ve seçili çalışma alanı klasöründe beklenen ad ve boyutta görünür. Yerel kaynak değişmez.

**Rolünüzün dosya yükleme izni yok**, sayfa görünürken `upload_files` bulunmadığını belirtir. Sahip veya yöneticiye başvurun. Dosya boyutu veya uzantı reddi tam çalışma alanı ayarını adlandırır. Başarılı küçük ön kontrol olağan tek dosya yolunu, hedefi ve izinleri doğrular. Asıl yükleme grubunda 50 MiB üzerinde dosyalar varsa gözetimsiz aktarımdan önce çok parçalı yüklemeyi de büyük bir örnekle sınayın.

## İlgili kılavuzlar

- [dosya.dev’e dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Örnek dosyanın kuyruk durumlarını yorumlayın](/uploading/progress-and-states)
