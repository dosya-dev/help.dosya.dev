---
{
  "articleId": "hc-rename-group",
  "locale": "tr",
  "revision": 1,
  "title": "Kişisel grubu yeniden adlandırın",
  "summary": "dosya.dev masaüstü uygulamasında kişisel grubu yeniden adlandırın. Sabitlenmiş dosya ve klasörleri koruyun, boş/uzun ad, erişim veya kayıt hatasını güvenle çözün.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts ve apps/api/src/pages/api/groups/[id].unit.test.ts kaynakları doğrulandı. Üretimde yeniden adlandırma yapılmadı.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "grup yeniden adlandırma",
    "favoriler ve gruplar",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
Gruplar kişisel kısayoldur. Aynı alanda birkaç kişi olsa da yalnızca oluşturan görür. Yeniden adlandırma yalnızca etiketi değiştirir; sabitlenmiş dosya ve klasörleri yerinde bırakır.

Güncel adlandırma denetimi **dosya.dev masaüstü uygulaması** içindedir. Tarayıcı kenar çubuğu ve mobil **Gruplarım** ekranı grup oluşturur, açar veya siler. Şu anda Yeniden adlandır göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Gruplar sayfasından satır içi ad alanı ve kaydetme onay işaretine dosya.dev masaüstü grubu yeniden adlandırma yolu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kişisel kısayolu yerinde yeniden adlandırın. Kaydetmeden önceki ve sonraki öğe sayısını karşılaştırın. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- dosya.dev masaüstü uygulamasında doğru alanı, kenar çubuğunda **Gruplar** seçin.
- Güncel öğe sayısını kaydedin. Grup aynı alanın farklı konumlarından dosya ve klasör içerebilir.
- Hesabınız hâlâ alan üyesi olmalı, Dosyalar sayfasına erişmeli ve grubun sahibi olmalıdır. Alan sahibi veya yönetici olmak başkasının grubunu düzenleme izni vermez.

## Adımlar

1. Grup kartını bulun. İpucu **Yeniden adlandır** olan kalem düğmesini seçin.
2. Satır içi ad alanında metni değiştirin. Gönderimde baştaki ve sondaki boşluklar çıkarılır.
3. Kırpılan ad 1–100 karakter olsun. Ad boşsa veya 100 karakteri aşıyorsa onay işareti devre dışıdır.
4. Kaydetmek için onay işaretini seçin. Enter boş olmayan değeri de gönderir. Escape veya X düzenlemeyi iptal eder.
5. Gruplar listesinin yenilenmesini bekleyin. Yeni adlı kartı yeniden açın veya inceleyin.

Sunucu boş değere “Group name is required”, 101 karaktere “Group name too long.” yanıtı verir. Eksik, silinmiş veya başkasının grubu “Group not found”, eski üye “Access denied.” alır. Masaüstü hata mesajı sunucu metnini gösterir, düzeltme için düzenleme açık kalır.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Kişisel grubu bulmak, yeniden adlandırma öncesi ve sonrası sabit öğe sayısını karşılaştırmak için Gruplar alanı." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Renkli nokta ve öğe sayısı, etiket değişince aynı kişisel grubu tanımlar. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kart, baştaki ve sondaki boşlukları çıkarılmış yeni adı gösterir. Rengi, öğe sayısı, dosya/klasör sabitlemeleri ve alttaki kayıtlı içerik değişmez. Adlandırma veriyi taşımaz, kimsenin dosya erişimini değiştirmez.

Grup adı için ayrı geri alma geçmişi yoktur. Yanlış etiket kaydedildiyse tekrar **Yeniden adlandır** seçip eski metni geri getirin.

## Sorun giderme

**Yeniden adlandır yok.** dosya.dev masaüstü uygulamasını kullanın. İncelenen sürümde tarayıcı ve mobil grup görünümleri bu denetimi sunmaz.

**Grup kayboldu.** Etkin alanı ve oturum açılan hesabı doğrulayın. Gruplar kullanıcıya özgüdür. Hesap değiştirmek farklı koleksiyon gösterir.

**Kaydetme hatası var ama eski ad duruyor.** Uzunluğu düzeltin veya bağlantı gelince yeniden deneyin. API adı ancak başarılı istekten sonra günceller. Reddedilen kayıt grubu kısmen adlandırmaz.

## İlgili rehberler

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya arayın](/files/search-files)
