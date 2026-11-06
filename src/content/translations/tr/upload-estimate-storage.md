---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "tr",
  "revision": 1,
  "title": "Büyük yüklemeden önce depolama alanını hesaplayın",
  "summary": "Kaynak baytları toplayıp çalışma alanının boş alanıyla karşılaştırın. Sürümleri, çöp kutusunu, eşzamanlı yüklemeleri ve çalışma alanı depolama sınırlarını hesaba katın.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi. Bu revizyonun üretim davranışı denenmedi. Doğrulama kaynakları: apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "yükleme depolama alanı hesabı",
    "Yükleme hazırlığı ve ön kontrol",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
Çalışma alanı seçicisi toplam kapasite içindeki **Boş alan:** değerini, kenar çubuğu **Depolama alanı** kullanılan/toplam değerini gösterir. Yükleme ön kontrolü `storage_remaining_bytes` ipucunu da okur. Bu değer 60 saniye önbelleğe alınan depolama alanı kotasına dayanır. Eşzamanlı dosya grubunun sığacağını garanti etmez, uyarı verir.

Son kararı veren sunucu kontrolü, hesap sahibinin çalışma alanları arasındaki toplam kapasitesini ve varsa daha düşük çalışma alanı depolama sınırını birlikte uygular. Çöp kutusundaki dosyalar kalıcı olarak silinene kadar alan tüketir. Aynı adlı yükleme, eski baytların yerini almak yerine saklanan sürüm ekleyebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Kaynak bayt toplamını, boş çalışma alanını, etkin veriler için payı ve alan genelindeki Üye başına depolama alanı kuralını gösteren dört adımlı hesap şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kaynakları toplayıp hedef çalışma alanını doğrulayın ve pay bırakın. Üye başına reddi üyelere uygulanan çalışma alanı genelindeki tek ayar olarak yorumlayın. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İşletim sisteminde kaynak dosyaları seçip toplam bayt boyutunu kaydedin. Klasör kaydını tek başına değil içindeki her dosyayı sayın.
2. dosya.dev çalışma alanı seçicisini açıp hedefin **Boş alan:** değerini okuyun. Çıkarma yapmadan önce çalışma alanı adını doğrulayın.
3. Kenar çubuğundaki **Depolama alanı** kullanılan/toplam göstergesini kontrol edin. Başka etkin aktarım, sahibinin kapasitesini kullanan başka çalışma alanı veya çalışma alanı sınırı kaynaklı uyuşmazlığı araştırın.
4. Diğer sekme/cihaz yüklemeleri ve yeni sürüme dönüşecek aynı adlı öğeler için pay bırakın. Çöp kutusu, kalıcı olarak silinene kadar hesaba katılır.
5. **Yüklemeler** sayfasını açıp son **Klasör** hedefini belirleyin ve küçük temsilî öğe ekleyin. Sonraki dosya grubu güncel ipucunu aşarsa dosya.dev **Tümü sığmayabilir** uyarısı verir ve yaklaşık aşımı bildirir.
6. Örnek dosyanın **Bitti** durumuna gelmesini bekleyip çalışma alanı depolama göstergesini yenileyin. Ardından kalan kaynakları ekleyip sunucu ölçülen baytları yeniden kontrol ederken her satırı izleyin.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Kenar çubuğunda Depolama alanı kullanılan/toplam göstergesi ve vurgulu Yükle ile dosya.dev Dosyalar görünümü." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Dosyalar kenar çubuğu, vurgulanan <strong>Yükle</strong> işlemi başlamadan çalışma alanının depolama kullanımını gösterir. <a href="/screenshots/files-upload-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Planlanan kaynak toplamı eşzamanlı değişikliklere yeterli payla çalışma alanının güncel boş alan göstergesinin altında kalır. Büyük gruba geçmeden test öğesi amaçlanan klasörde tamamlanır.

**You've used ... across all your workspaces** ile başlayan ret, sahibinin hesap genelindeki kapasitesinin sınıra ulaştığını belirtir. Çöp kutusunu boşaltın veya planı yükseltin. **This workspace has a N GB storage limit and this doesn't fit** çalışma alanı sınırının daha düşük olduğunu belirtir. Oradaki çöp kutusunu boşaltın veya sahip/yöneticiden sınırı artırmasını isteyin. Üye başına ret **You've reached your N GB per-member storage limit** der. Bu, üyelere eşit uygulanan alan genelindeki tek **Üye başına depolama alanı** ayarıdır. Sahip veya yöneticiden bu çalışma alanı ayarını artırmasını isteyin.

## İlgili kılavuzlar

- [dosya.dev’e dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Depolama alanına duyarlı aktarımları her durumda izleyin](/uploading/progress-and-states)
