# StudyFlow Landing Page

Eğitim Yönetim Sistemi (LMS) için modern, Dark Mode odaklı, yüksek dönüşüm hedefli landing page.

## Özellikler

- 🎨 **Modern Tasarım**: Dark Mode, Glassmorphism, Neon Mor & Elektrik Mavisi renk paleti.
- ⚡ **Yüksek Performans**: Vite + React + Tailwind CSS v4.
- 📱 **Tam Responsive**: Mobil, tablet ve masaüstü uyumlu.
- ✨ **Animasyonlar**: Framer Motion ile akıcı geçişler.
- 🧩 **Bileşen Yapısı**: Tek dosya içinde modüler yapı (kolay entegrasyon için).

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Projeyi çalıştırın:
   ```bash
   npm run dev
   ```

3. Tarayıcıda açın:
   `http://localhost:5173`

## Resimler ve Form Kurulumu

1. **Ekran Görüntüleri**: `public` klasörünün içine şu isimlerle görselleri yükleyiniz:
   - `dashboard-main.png` (Müdür Paneli)
   - `dashboard-admin.png` (Yönetici Paneli)
   - `student-mobile.png` (Öğrenci Mobil)
   *Not: Bu dosyalar eklenince sitedeki placeholder alanlar otomatik olarak görsel halini alacaktır.*

2. **Form İletişim (E-posta)**:
   - Formların size e-posta olarak gelmesi için [Formspree](https://formspree.io/) üzerinden ücretsiz bir form oluşturun.
   - Size verilen "Endpoint URL"i (`https://formspree.io/f/xyz...` gibi) kopyalayın.
   - `src/LandingPage.tsx` dosyasında `FORMSPREE_ENDPOINT` değişkenini bulun ve URL'inizi oraya yapıştırın.
   - Şu an demo modundadır (konsola yazar).

## Düzenleme

Ana sayfa `src/LandingPage.tsx` dosyasındadır. Tüm metinler, görseller ve stil ayarları bu dosya üzerinden yönetilebilir.
Stiller `src/index.css` üzerinden Tailwind v4 `@theme` yapılandırması ile özelleştirilebilir.
