# ChurnAI – Akıllı Müşteri Analiz Paneli

## Proje Açıklaması

ChurnAI, müşterilerin abonelik bilgilerini analiz ederek
aboneliklerini iptal etme durumlarını tahmin eden,
yapay zeka destekli bir web uygulamasıdır.

Proje, Yapay Zeka Destekli Web Geliştirme eğitimi
kapsamında geliştirilmiştir.

## Projenin Amacı

Müşterilerin abonelik süresi, aylık fatura tutarı,
şikâyet sayısı ve taahhüt durumundan yararlanarak
müşteri kaybı riskini tahmin etmektir.

## Uygulama Özellikleri

- Müşteri bilgilerinin girilmesi
- Karar ağacı modeli ile tahmin oluşturulması
- Abonelik iptal riskinin gösterilmesi
- Dinamik analiz sayaçları
- Geçmiş tahminlerin görüntülenmesi
- LocalStorage ile verilerin saklanması
- Tekil kayıt ve analiz geçmişi silme
- Mobil uyumlu arayüz
- Türkçe kullanıcı arayüzü

## Kullanılan Teknolojiler

- React
- Vite
- JavaScript
- HTML5
- CSS3
- LocalStorage
- Python
- Pandas
- NumPy
- Scikit-learn
- Google Colab
- Visual Studio Code
- ChatGPT

## Makine Öğrenmesi Modeli

Model, Python ve scikit-learn kullanılarak
DecisionTreeClassifier algoritması ile eğitilmiştir.

- Veri seti: 300 sentetik müşteri kaydı
- Temizleme sonrası: 297 kayıt
- Eğitim doğruluğu: %81,1
- Test doğruluğu: %70,7

Eğitilen karar ağacı JavaScript formatına
dönüştürülerek web uygulamasına entegre edilmiştir.

Uygulama herhangi bir backend sunucusuna ihtiyaç
duymadan tarayıcı üzerinde tahmin yapabilmektedir.

## Yapay Zeka Kullanımı

Geliştirme sürecinde ChatGPT kullanılmıştır.

Yapay zeka aşağıdaki aşamalarda destek sağlamıştır:

- Proje fikrinin ve kapsamının belirlenmesi
- Uygulama ekranlarının planlanması
- React bileşenlerinin geliştirilmesi
- CSS tasarımının oluşturulması
- Python modelinin JavaScript'e dönüştürülmesi
- Hataların tespit edilmesi ve düzeltilmesi
- Proje dokümantasyonunun hazırlanması

## Kurulum

Proje klasöründe aşağıdaki komutları çalıştırın:

```bash
npm install
npm run dev
```

Üretim sürümünü oluşturmak için:

```bash
npm run build
```

## Proje Dosya Yapısı

```text
musteri-analiz-paneli/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── model.js
├── package.json
├── vite.config.js
└── README.md
```

## Sınırlılıklar

Model sentetik veriler kullanılarak eğitilmiştir.
Gerçek müşteri davranışları üzerindeki başarısı
doğrulanmamıştır.

Uygulama eğitim amaçlı bir prototiptir.

## Proje Yılı

2026
