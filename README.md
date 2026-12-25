<a id="top"></a>

<div align="center">

<img src="screenshots/main.png" alt="Nebuchadnezzar Media Player paneli" width="300">

<h1>Nebuchadnezzar Media Player</h1>

<p><b>Online eğitim videolarını ve slaytlarını sizin yerinize ilerleten, tek dosyalık Chrome DevTools aracı.</b></p>

<p>
<img alt="Version 2.5" src="https://img.shields.io/badge/Version-2.5-3fe06a?style=flat-square&labelColor=06120a">
<img alt="JavaScript ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=flat-square&logo=javascript&logoColor=f7df1e&labelColor=06120a">
<img alt="Chrome DevTools Snippet" src="https://img.shields.io/badge/Chrome-DevTools%20Snippet-4285f4?style=flat-square&logo=googlechrome&logoColor=white&labelColor=06120a">
<img alt="SCORM and AICC Supported" src="https://img.shields.io/badge/SCORM%20%7C%20AICC-Supported-ffd166?style=flat-square&labelColor=06120a">
<img alt="Dependencies None" src="https://img.shields.io/badge/Dependencies-None-3fe06a?style=flat-square&labelColor=06120a">
<a href="LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/License-MIT-b9f5c6?style=flat-square&labelColor=06120a"></a>
</p>

<p><b>Türkçe</b> · <a href="README.en.md">English</a></p>

<p>
<a href="#kurulum">Kurulum</a> ·
<a href="#kullanim">Kullanım</a> ·
<a href="#modlar">Modlar</a> ·
<a href="#ayarlar">Ayarlar</a> ·
<a href="#sss">Sık sorulanlar</a> ·
<a href="https://github.com/erman999/Nebuchadnezzar-Media-Player/issues">Sorun bildir</a>
</p>

</div>

---

## Nedir?

Nebuchadnezzar Media Player, web tabanlı eğitim platformları (LMS) için hazırlanmış bir kontrol panelidir. Sayfanın üstünde küçük bir terminal gibi açılır; videoları oynatır, slayt menülerini dolaşır, "İleri" düğmesine basar, mecburi sürenin dolmasını bekler ve eğitim bitince pencereyi kapatır.

Kurulum paketi, eklenti ya da kütüphane yoktur. Tek bir JavaScript dosyasını Chrome'a bir kez kaydedersiniz.

<div align="center">
<img src="screenshots/player.png" alt="Panel, örnek bir eğitimin üzerinde çalışırken" width="820">
<br><sub>Panel, örnek bir eğitim sayfasının üzerinde</sub>
</div>

<details>
<summary><b>İçindekiler</b></summary>

- [Özellikler](#ozellikler)
- [Kurulum](#kurulum)
- [Kullanım](#kullanim)
- [Çalışma modları](#modlar)
- [Panel](#panel)
- [Mecburi süre](#mecburi-sure)
- [Sorular](#sorular)
- [Ayarlar](#ayarlar)
- [Nasıl çalışır?](#nasil-calisir)
- [Sınırlar](#sinirlar)
- [Sık sorulanlar](#sss)
- [Katkı](#katki)
- [Sorumluluk](#sorumluluk)
- [Lisans](#lisans)

</details>

<a id="ozellikler"></a>

## Özellikler

| Özellik | Açıklama |
|---|---|
| **Üç çalışma modu** | Normal, Auto ve SeekPlan. Mod, video oynarken de değiştirilebilir. |
| **Arka planda çalışma** | Pencere küçültülse ya da arkada kalsa bile video ve slaytlar ilerler. |
| **Oturumu açık tutar** | SCORM oynatıcıdaki hareketsizlik uyarısında "Kaldığın Yerden Devam Et"e basar. STOP'tan sonra basmaz. |
| **Mecburi süre takibi** | Süreyi eğitim sayfasından okur, ikinci bir çubukta gösterir ve dolmadan eğitimi kapatmaz. |
| **Slaytlarda gezinme** | Menü başlıklarını, "Başla", "Devam" ve "İleri" düğmelerini sırayla tıklar. |
| **Soru uyarısı** | Soru gelince durur, "Soruyu Al" düğmesi yanıp söner. |
| **Soruyu metne çevirme** | Soruyu, şıkları ve eğitimin adını tek tıkla kopyalanabilir metin yapar. |
| **Kaldığı yerden devam** | Tamamlanmış videoları yeniden açmaz, "Yeniden İzle" düğmelerine basmaz. |
| **Kendi kendine kapanma** | Her şey izlenip süre dolunca "Kapat" ya da "Eğitimi Bitir" düğmesine basar. |

<a id="kurulum"></a>

## Kurulum

> **Gereken:** bilgisayarda Google Chrome.

1. Chrome'da <kbd>F12</kbd> ile DevTools'u açın.
2. **Sources** sekmesine geçin ve soldan **Snippets** bölümünü seçin. Görünmüyorsa <kbd>»</kbd> işaretine tıklayın.
3. **New snippet** deyin ve bir ad verin, örneğin `nebuchadnezzar`.
4. [`nebuchadnezzar.snippet.js`](nebuchadnezzar.snippet.js) dosyasının tamamını yapıştırın.
5. <kbd>Ctrl</kbd> + <kbd>S</kbd> ile kaydedin.

Snippet Chrome'da kayıtlı kalır. Güncellemek için eski içeriği silip yeni sürümü yapıştırmanız yeterlidir.

<a id="kullanim"></a>

## Kullanım

1. Eğitimi açın. Eğitim ayrı bir pencerede açılıyorsa <kbd>F12</kbd> tuşuna **o pencerede** basın.
2. **Sources → Snippets** altında `nebuchadnezzar` snippet'ini seçin.
3. <kbd>Ctrl</kbd> + <kbd>Enter</kbd> ile çalıştırın. Panel sağ üstte açılır ve kendiliğinden başlar.
4. Soru gelirse yanıtlayın. Program sonra kaldığı yerden devam eder.

> [!IMPORTANT]
> Eğitim ayrı pencerede açıldıysa arkadaki eğitim sayfasını kapatmayın. Mecburi süre oradan okunur.

<a id="modlar"></a>

## Çalışma modları

| Mod | Davranış | Ne zaman? |
|---|---|---|
| **Normal** | Atlama yapmaz, her video baştan sona oynar. | Açılışta seçili gelir, içeriği izlemek istediğinizde |
| **Auto** | Video başlar başlamaz sona atlar. | İçeriği hızlıca denemek istediğinizde |
| **SeekPlan** | Sizin belirlediğiniz yüzdelere sırayla atlar. | Atlamaları kendiniz ayarlamak istediğinizde |

Modu değiştirdiğinizde oynayan videoya hemen uygulanır. Kısa videolar ve slaytların ses anlatımları hiçbir modda atlanmaz. Slaytlar kendi saatine göre ilerlediği için anlatımı atlamak zaten zaman kazandırmaz.

<a id="panel"></a>

## Panel

| Öğe | Görevi |
|---|---|
| **Durum satırı** | O anda ne yapıldığını yazar. Yeşil çalışıyor, sarı sizi ya da süreyi bekliyor, kırmızı hata demektir. |
| **Yeşil çubuk** | Oynayan videonun ilerlemesi |
| **Sarı çubuk** | Mecburi sürenin ilerlemesi |
| **Speed / Volume** | Oynatma hızı (0,10x - 2,00x) ve ses düzeyi |
| **Data** | Alınan sorunun yazıldığı alan |
| **Soruyu Al / Kopyala** | Soruyu Data alanına yazar, panoya kopyalar |
| **START / STOP** | Başlatır, durdurur |
| **i** | Bilgi penceresini açar: güncel durum tablosu ve sayfanın ağ istekleri |
| **− / ×** | Paneli küçültür, kapatır |

Paneli başlığından tutup istediğiniz yere taşıyabilirsiniz.

<a id="mecburi-sure"></a>

## Mecburi süre

<img align="right" src="screenshots/minimum-time.png" alt="Mecburi süre bekleniyor" width="240">

Bazı bölümlerde LMS en az belirli bir süre geçirilmesini ister, örneğin "min. 33 dk".

- Program bu süreyi arkadaki eğitim sayfasından okur. Bölüme daha önce girdiyseniz kalan süreyi esas alır.
- **Süre dolmadan hiçbir modda eğitimi bitirmez ve kapatmaz.** Her şey izlendiyse sayfada bekler.
- Süre dolunca birkaç saniye daha bekler, sonra bitirme düğmesine basar.
- Bölümde mecburi süre yoksa sarı çubuk hiç görünmez.

Süre okunamazsa **Dakikayı girin** kutusu çıkar. Oynatıcıyı açtığınız anda kalan dakikayı yazın; mecburi süre yoksa `0` yazın. Değer girilmedikçe program eğitimi kendisi kapatmaz.

<br clear="right">

<a id="sorular"></a>

## Sorular

<div align="center">
<img src="screenshots/question-alert.png" alt="Yeni soru uyarısı" width="260">
&nbsp;&nbsp;&nbsp;
<img src="screenshots/question-collected.png" alt="Soru alındı" width="260">
<br><sub>Solda yeni soru uyarısı, sağda metne çevrilmiş soru</sub>
</div>

Program soruları **yanıtlamaz**. Yeni soru gelince "Soruyu Al" düğmesi yanıp söner; tıklayınca Data alanına şu biçimde yazılır:

```text
Soru: Türkiye'nin başkenti neresidir?
Cevaplar:
A: İstanbul
B: Ankara
C: İzmir
D: Bursa
Eğitim: Örnek Eğitim
Not: Sadece doğru şık ve cevap bilgisini ver.
```

<a id="ayarlar"></a>

## Ayarlar

Bütün ayarlar dosyadaki `constructor` bölümünün başındadır.

| Ayar | Varsayılan | Açıklama |
|---|---|---|
| `startMode` | `'normal'` | Açılış modu: `'normal'`, `'auto'` ya da `'seekPlan'` |
| `noSeekDuration` | `10` | Bu kadar saniye ya da daha kısa videolarda atlama yapılmaz |
| `minimumExtraWait` | `15` | Mecburi süre dolduktan sonra beklenecek ek saniye |
| `questionNote` | `'Not: …'` | Alınan her sorunun altına yazılan not |
| `seekPlan` | 5 adım | SeekPlan modunun adımları |

### Kendi atlama planınız

`progress` videonun yüzde kaçına atlanacağını, `sleep` orada kaç saniye bekleneceğini belirtir. Bir adımı kapatmak için satırın başına `//` koyun.

```js
this.seekPlan = [
  { progress: 0, sleep: 1 },     // İlk atlamadan önceki bekleme
  { progress: 24, sleep: 1 },
  { progress: 49, sleep: 1 },
  { progress: 74, sleep: 1 },
  { progress: 99.9, sleep: 1 },
];
```

<a id="nasil-calisir"></a>

## Nasıl çalışır?

```mermaid
flowchart TD
    A[Snippet çalışır] --> B{Hangi sayfa?}
    B -->|Eğitim sayfası| C[Tamamlanmamış videoyu aç]
    B -->|AICC oynatıcı| D[Açık sayfadan devam et]
    B -->|SCORM oynatıcı| E[Slaydı incele]
    B -->|Sınav| Q[Soruyu göster, bekle]
    C --> V[Videoyu seçili modda oynat]
    D --> V
    E -->|Video| V
    E -->|Menü ya da düğme| K[Tıkla] --> E
    E -->|Soru| Q
    V --> N{Sırada içerik var mı?}
    N -->|Evet| B
    N -->|Hayır| M{SCORM: mecburi süre doldu mu?}
    M -->|Hayır| W[Sayfada bekle] --> M
    M -->|Evet| Z[Bitir ve kapat]
```

| Sayfa türü | Yapılan |
|---|---|
| **Eğitim sayfası** | İçerik listesindeki tamamlanmamış videoları sırayla oynatır |
| **AICC oynatıcı** | Sayfaları sırayla geçer, son sayfada durur |
| **SCORM oynatıcı** | Articulate Storyline slaytlarını, menülerini ve videolarını ilerletir |
| **Sınav sayfası** | Yalnızca soruyu metne çevirir |

<details>
<summary><b>Teknik ayrıntılar</b></summary>

- **Arka plan:** Chrome gizli pencerelerde zamanlayıcıları yavaşlatır ve animasyon karelerini durdurur. Program kendi zamanlayıcısını bir Web Worker'da çalıştırır, bekleyen slayt karelerini de oradan yürütür.
- **İç içe sayfalar:** SCORM içeriği iç içe `iframe`'lerde çalışır. Program erişebildiği bütün iç sayfaları tarar.
- **Slaydın tamamlanması:** "İleri" düğmesinin kilidi açılınca ya da menüdeki işaretler gelince slayt tamamlanmış sayılır.
- **Atlamanın kabul edilmemesi:** Slayt atlamayı kabul etmezse o slaydın videosu baştan ve atlamadan oynatılır.
- **Takılan video:** Oynadığı halde 8 saniye ilerlemeyen ve inmeyen video o noktadan, düzelmezse biraz geriden yeniden yüklenir.
- **Yalıtılmış görünüm:** Panel, sayfanın stillerinden etkilenmez.
- **Paket izleyici:** Snippet çalıştıktan sonraki `fetch`, `XMLHttpRequest` ve `sendBeacon` isteklerini gösterir, son 200 tanesini bellekte tutar. Salt okunurdur, istekleri değiştirmez. Form gönderimleri ve WebSocket görünmez. İçerikte oturum bilgisi olabilir, paylaşmadan önce kontrol edin.
- **Gizlilik:** Program hiçbir sunucuya veri göndermez, bir şey kaydetmez.

</details>

<a id="sinirlar"></a>

## Sınırlar

- Soruları yanıtlamaz, sınav başlatmaz.
- LMS'in süre kontrolünü aşmaz.
- Hareketsizlik uyarısına yalnızca SCORM oynatıcıda yanıt verir.
- Düğmeleri Türkçe yazılarından tanır. Başka dildeki eğitimlerde elle ilerletmeniz gerekebilir.
- Belirli bir LMS'in sayfa yapısına göre yazılmıştır. Yapısı farklı platformlarda çalışmayabilir, LMS arayüzü değişirse güncelleme gerekebilir.

<a id="sss"></a>

## Sık sorulanlar

<details>
<summary><b>"Autoplay blocked, click START" yazıyor</b></summary>

Chrome otomatik oynatmayı engellemiştir. **START** düğmesine basın.
</details>

<details>
<summary><b>Auto seçili ama "Playing without jumps" yazıyor</b></summary>

Hata değildir. O içerik kısa bir video ya da bir slaydın ses anlatımıdır, bu yüzden normal akışında oynar.
</details>

<details>
<summary><b>"Mecburi süre bulunamadı" yazıyor</b></summary>

Eğitim sayfası kapatılmış ya da değiştirilmiş olabilir. Dakikayı elle girin ya da eğitimi kendiniz kapatın.
</details>

<details>
<summary><b>"Waiting for the slide, continue manually if it does not move" yazıyor</b></summary>

Program slaydın ilerlemesini bekliyordur. Bir süre sonra hâlâ ilerlemediyse gereken yere kendiniz tıklayın, program devam eder.
</details>

<details>
<summary><b>LMS "çok az zaman harcandı" diyor</b></summary>

LMS süreyi tam dakika olarak gösterdiği için birkaç saniye eksik kalmış olabilir. `minimumExtraWait` değerini artırın.
</details>

<details>
<summary><b>Snippet'i çalıştırdım, bir şey olmadı</b></summary>

Panel o pencerede zaten açık olabilir. Açık değilse sayfayı yenileyip yeniden çalıştırın. Eğitim ayrı penceredeyse snippet'i o pencerede çalıştırdığınızdan emin olun.
</details>

<a id="katki"></a>

## Katkı

Hata bildirimi ve önerileriniz için [issue açabilirsiniz](https://github.com/erman999/Nebuchadnezzar-Media-Player/issues). Hata bildirirken panelde yazan durumu ve konsoldaki `[SCORM]` ile başlayan satırları ekleyin. Şirketinize ya da kişilere ait bilgileri paylaşmayın.

Kod katkısı için:

1. Repoyu fork'layın ve bir dal açın.
2. Değişikliğinizi yapın, en az bir gerçek içerikte deneyin.
3. Neyi neden değiştirdiğinizi anlatan bir pull request gönderin.

<a id="sorumluluk"></a>

## Sorumluluk

Bu proje test ve öğrenme amacıyla geliştirilmiştir; adı geçen ürünlerle ve herhangi bir eğitim platformuyla bağlantısı yoktur. Yalnızca kullanım izniniz olan sistemlerde ve kurumunuzun kurallarına uygun olarak kullanın. İş sağlığı ve güvenliği gibi yasal olarak almanız gereken eğitimleri gerçekten izlemenin yerine geçmez.

<a id="lisans"></a>

## Lisans

[MIT lisansı](LICENSE) ile dağıtılır.

<p align="right"><a href="#top">Başa dön ↑</a></p>
