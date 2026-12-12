<p align="center">
  <img src="./logo.svg" alt="Unit Converter uygulama logosu" width="80" height="80">
</p>

<h1 align="center">Unit Converter · Birim Çevirici</h1>

<p align="center">Birim dönüşümleri, günlük hesaplar ve senaryo karşılaştırmaları için tarayıcı tabanlı araç seti.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&amp;logo=html5&amp;logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-663399?style=flat-square&amp;logo=css&amp;logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&amp;logo=javascript&amp;logoColor=222222" alt="JavaScript">
  <img src="https://img.shields.io/badge/Frankfurter-API-2948C4?style=flat-square" alt="Frankfurter API">
  <a href="https://github.com/berksemerci/unit-converter/commits/main/"><img src="https://img.shields.io/badge/GitHub-Commit%20ge%C3%A7mi%C5%9Fi-181717?style=flat-square&amp;logo=github" alt="GitHub commit geçmişi"></a>
</p>

## Özellikler

- **19 dönüşüm kategorisi.** Uzunluk, sıcaklık, veri boyutu, aktarım hızı, enerji, basınç ve para birimi gibi kategorilerde birimleri seçin, yerlerini değiştirin ve sonucu kopyalayın.
- **38 hesaplama aracı.** İndirme süresi, yüzde değişimi, kredi ödeme planı, boya ve parke ihtiyacı, araç maliyeti, iş günü ve sayı tabanı hesapları aynı arayüzde yer alır.
- **Toplu dönüşüm ve CSV.** Tek işlemde 1.000 değere kadar dönüştürün. Toplu sonuçları ve karşılaştırma tablolarını CSV olarak indirin.
- **Arama ve favoriler.** Araçları tek aramadan bulun ve sık kullandıklarınızı tarayıcıya kaydedin.
- **Türkçe ve İngilizce.** Mobil uyumlu arayüz açık ve koyu tema sunar.

## Ekran görüntüleri

### Masaüstü · Açık tema

![Türkçe masaüstü arayüzünde kilometreyi mile dönüştürme](docs/screenshots/desktop-light.png)

### Mobil · Koyu tema

<img src="docs/screenshots/mobile-dark.png" alt="İngilizce mobil arayüzde yüzde değişimi hesabı" width="330">

## Yerelde çalıştırma

Proje statik HTML, CSS ve JavaScript kullanır. Paket kurulumu veya derleme adımı gerekmez.

```bash
git clone https://github.com/berksemerci/unit-converter.git
cd unit-converter
```

`index.html` dosyasını tarayıcıda açın. Yerel bir HTTP sunucusu kullanmak isterseniz Python 3 ile `python -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresine gidin.

## Teknolojiler

| Teknoloji | Kullanım |
| --- | --- |
| HTML5, CSS3 ve SVG | Formlar, duyarlı yerleşim, temalar, simgeler ve logo |
| Vanilla JavaScript | Dönüşüm ve hesaplama mantığı, araç rehberi ve CSV çıktısı |
| `Intl` ve `localStorage` | Yerelleştirilmiş sayı ve tarih biçimleri, saat dilimleri, dil, tema ve favoriler |
| [Frankfurter API](https://frankfurter.dev/) | Güncel ve geçmiş döviz referans kurları |
| [DM Sans](https://fonts.google.com/specimen/DM+Sans) | Arayüz tipografisi |

Birim dönüşümleri ve hesaplamalar tarayıcıda yapılır. Döviz dönüşümü için internet bağlantısı gerekir.

## Geliştirici

[Berk Semerci](https://berksemerci.com/) · [Buy Me a Coffee](https://buymeacoffee.com/berksemerci)
