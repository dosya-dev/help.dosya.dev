---
{
  "articleId": "hc-workspace-policy-upload-size",
  "locale": "tr",
  "revision": 3,
  "title": "Çalışma alanında yükleme boyutu sınırını ayarlayın",
  "summary": "Yüklenen tek bir dosyanın üst sınırını belirleyin, GiB cinsinden boyut denetimini ve farklı yükleme yollarını öğrenin, üretim verisini riske atmadan sınırı deneyin.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-upload-size",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, upload-limits.ts, lib/upload/extension-policy.ts, init-gates.ts, measured-quota.ts ve sınır testleri temel alınarak 2026-10-14 tarihinde yerel ortamda doğrulandı. Üretim ayarı değiştirilmedi ve yükleme denenmedi.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "çalışma alanı yükleme boyutu ilkesi",
    "çalışma alanı ilkesi uygulama",
    "dosya yükleme boyutu sınırı",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "58c3fe2660de6a62b62a31aee59aee8e2e4c81a9afb61972e3eee622a120e6a1"
}
---
**Yüklenen dosya boyutu sınırı**, çalışma alanında tek dosya için geçerli üst sınırdır. Hesap depolama alanından, toplam çalışma alanı kotasından, üye başına depolamadan, eşzamanlı yükleme sınırlarından ve API erişim bilgisi sınırlarından bağımsız uygulanır.

Değer GB olarak gösterilir ancak ikili bayt üzerinden denetlenir: girilen bir GB, 1.073.741.824 bayta eşittir. Üst sınırla aynı boyuttaki dosya bu kuralı geçer; bir bayt fazlası reddedilir.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp" alt="Çalışma alanına yüklenen dosyanın üst sınırını tam GB olarak belirleme ve sınırın altı ile üstündeki dosyaları deneme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>**Yüklenen dosya boyutu sınırı** değerini kaydedin ve sınırı, bayt boyutları kesin olarak bilinen geçici dosyalarla doğrulayın. <a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## İzin ve değer kuralları

Yerleşik Sahip ve Yönetici rolleri bu alanı değiştirebilir. Özel rol için hem **Ayarlara erişim** hem **Dosya boyutu üst sınırını değiştir** gerekir. Ayarı düzenleyemeyen üyeler de dosya göndermeden önce geçerli yükleme kısıtını görebilir.

Uygulanabilir bir ilke için en az 1 GB olacak şekilde tam sayı girin. API, depolamayla ilgili ayarları tam GB’ye yuvarlar; bu sınırı temizlemek için alanın boş bırakılmasına izin verir ve çalışma alanı sahibinin etkin depolama hakkını aşan sayıyı reddeder. Negatif veya sayı olmayan girdi kabul edilmez. `0` girmek sıfır baytlık sınır oluşturup boş olmayan tüm dosyaları engeller; dosya başına çalışma alanı sınırı istemiyorsanız alanı boş bırakın.

Sunucu, devam edilebilir yüklemeyi başlatmadan önce beyan edilen boyutu denetler; tamamlandığında alınan gerçek baytları da yeniden kontrol eder. Dosya boyutunu düşük bildirmek ilkeyi aşamaz. Aynı boyut denetimi normal yükleme oturumlarının yanı sıra toplu işlem, senkronizasyon ve içe aktarma gibi baytların ölçüldüğü aktarım yollarını kapsar; istemci veya protokol ayrıca daha düşük sınır uygulayabilir.

## Adımlar

1. Kuralın uygulanacağı çalışma alanına geçin ve **Ayarlar → Üst sınırlar** sayfasını açın.
2. **Yüklenen dosya boyutu sınırı** satırını bulun. Birimin **GB** olduğunu ve **Üye başına depolama alanı** veya **Toplam depolama alanı sınırı** ayarını düzenlemediğinizi doğrulayın.
3. Onaylanan tam GB değerini girin. Çalışma alanı sahibinin geçerli hakkı için planda gösterilen kapasiteyi aşmayın.
4. Bu satırın yanındaki Kaydet simgesini seçin. Başarı bildirimi **Sınır güncellendi** ve **Üst sınırınız kaydedildi.** metnini gösterir.
5. **Ayarlar → Üst sınırlar** sayfasını yenileyin ve aynı değerin geldiğini doğrulayın.
6. Sınırın oldukça altındaki geçici bir dosyayı yükleyin. Tamamlandığını ve kesin bayt boyutunun doğru olduğunu doğrulayın.
7. `configured GB × 1,073,741,824` değerinden büyük ikinci bir geçici dosya deneyin. Sunucu bunu çalışma alanı boyut sınırı mesajıyla reddetmeli ve tamamlanmış dosya olarak yayımlamamalıdır.
8. Depolama hesabındaki baytları serbest bırakmanız gerekiyorsa kabul edilen test dosyasını silin ve çöp kutusunu boşaltın.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Üst sınırlar ayarındaki “Yüklenen dosya boyutu sınırı” satırı ve o satıra özgü Kaydet denetimi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dosya başına üst sınırın kendine ait ayrı izin ve Kaydet işlemi vardır; bunu değiştirmek hesap veya çalışma alanının toplam kapasitesini artırmaz. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kullanıcıların ve istemcilerin gördükleri

- Ön denetim yanıtları, kimliği doğrulanmış çalışma alanı üyelerine `max_file_size_gb` bilgisini sunar; böylece istemciler yükleme öncesinde uyarabilir.
- Çalışma alanı kuralını aşan dosya **File exceeds the … GB size limit for this workspace** yanıtını alır.
- Daha sıkı bayt sınırı olan erişim bilgisi önce kendi HTTP 413 yanıtını verebilir. Hem erişim bilgisi hem çalışma alanı kuralı geçilmelidir.
- Çok parçalı gövde, başlatma sırasında bildirilen boyutla eşleşmelidir; büyük gövde **Upload body is larger than the file_size declared at init** yanıtını alabilir.
- Özel küçük toplu işlem uç noktası, çalışma alanı ayarı daha yüksek olsa bile dosya başına bağımsız 5 MiB aktarım sınırına sahiptir ve **File too large for batch** yanıtını verebilir.

Bu değer düşürüldüğünde mevcut dosyalar ve tamamlanmış sürümler yeniden boyutlandırılmaz veya silinmez. Yeni sınır, mevcut dosya adına yüklenen yeni sürüm dahil, bundan sonra bayt ekleyen işlemlere uygulanır.

## Sorun giderme

**You don't have permission: change max file size.** Ayrıntılı izinle birlikte Ayarlar sayfası erişimini çalışma alanı sahibinden isteyin veya yetkili yöneticiden kuralı kaydetmesini isteyin.

**max_file_size_gb must be a positive number or empty.** Metni ve negatif değerleri kaldırın. Tam GB cinsinden sayı girin veya çalışma alanına özel dosya üst sınırı tanımlamamak için alanı boş bırakın.

**max file size gb cannot exceed your plan's … GB storage limit. Upgrade your plan for more.** Değeri planda belirtilen sınıra indirin. Tek dosya geçerli depolama alanı hakkının tamamını aşamaz.

**Sınırın altında olduğu düşünülen dosya reddediliyor.** İşletim sisteminin yuvarlanmış gösterimi yerine gerçek bayt boyutunu kontrol edin; ardından erişim bilgisi, plan, toplam çalışma alanı, üye başına depolama, uzantı ve toplu aktarım sınırlarını inceleyin.

**Kaydet bildirimi görünmüyor.** Arayüz **Kaydedilemedi** mesajını gösterir ve sunucudaki önceki değeri korur. Yeni değere güvenmeden önce Ayarlar sayfasını yenileyin.

## Beklenen sonuç

Kaydedilen tam GB sınırı yenilemeden sonra da görünür. Boyutu sınırın altında veya sınırla aynı olan denetimli dosya bu kuralı geçebilir; büyük dosya çalışma alanında tamamlanmış öğe olmadan reddedilir. Mevcut dosyalar ayar değişikliğiyle silinmez.

## İlgili kılavuzlar

- [Çalışma alanı ilkelerini ayarlayın](/workspaces/policies)
- [Rolleri seçin](/workspaces/roles)