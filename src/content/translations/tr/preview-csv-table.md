---
{
  "articleId": "hc-preview-csv-table",
  "locale": "tr",
  "revision": 1,
  "title": "CSV dosyasını tablo olarak önizleyin",
  "summary": "Virgül, noktalı virgül veya sekmeyle ayrılmış veriyi tablo olarak önizleyin. 2 MB veri alma ve 300 satır gösterme sınırını anlayıp özgün dosyanın tamamını indirin.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts, apps/web/src/lib/helpers.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "CSV tablo önizleme",
    "belge ve veri önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
Web görüntüleyicisi, genel metin yolundan önce `.csv` ve `.tsv` tanır. Virgül, noktalı virgül veya sekmeyle ayrılmış satırları belirleyebilirse tablo çizer. İlk ayrıştırılan satır başlık olur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="CSV önizleme akışı: CSV/TSV açın, ilk ve son ayrıştırılan satırlara bakın, 2 MB veya satır sınırında indirin, hesap tablosunda toplamları doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSV önizleme akışı: CSV/TSV açın, ilk ve son ayrıştırılan satırlara bakın, 2 MB veya satır sınırında indirin, hesap tablosunda toplamları doğrulayın. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Metin önizlemesi 2 MB alındığında durur. Tablo en fazla 300 veri satırı gösterir. Ek satırlar **+ _N_ more rows - download the file for all of it** ile bildirilir. Hücreler tek satırda kalır. Dar sütunda kısalabilir ama indirilen veri değişmez.

## Adımlar

1. Web Dosyalar görüntüleyicisinde `.csv` veya `.tsv` açın.
2. Tabloyu bekleyip kalın başlık satırını kaynak biçimin ilk satırıyla karşılaştırın.
3. CSV önizlemede ilk ve son satırlardan birkaçını kontrol edin. Özellikle tırnak içi virgül/noktalı virgül, sekme, satır sonu ve boş hücrelere bakın.
4. Tablo üstündeki satır sayısını, 300’den fazla veri satırında alttaki ek satır notunu okuyun.
5. Dosya 2 MB üstündeyse, ayrıştırma metne dönüyorsa veya görünmeyen satır bildiriliyorsa **İndir** seçin.
6. **İndir** ile CSV’yi hesap tablosu aracında açın. Analizden önce toplam satır ve sütunları doğrulayın.

Ayrıştırıcı tırnak içi alanları, virgül, noktalı virgül veya sekmeyle ayrılan girdiyi destekler. İlk satırı inceler. Eşitlikte sekmeyi, ardından virgülden önce noktalı virgülü tercih eder. Tabloya dönüştürülemeyen belge düz metin olarak gösterilir. Önizlemenin kesilmesi yalnızca görüntüyü değiştirir. Buluttaki satırları yeniden yazmaz veya atmaz.

## Beklenen sonuç

Uygun CSV veya TSV, başlık ve en fazla 300 veri satırıyla tablo olarak gösterilir. Önizleme tüm dosyayı kapsayamazsa arayüz ek satırlar olduğunu belirtir. İndirilen özgün dosya tam kalır.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Arşivi inceleyin](/files/archive-preview)
