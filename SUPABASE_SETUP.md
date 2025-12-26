# 🚀 Supabase Kurulum Rehberi (Çok Basit!)

Sadece 2 dakikada backendimizi kuracağız.

## 1. Adım: Proje Oluşturma
1. [supabase.com](https://supabase.com) adresine gidin ve **"Start your project"** butonuna basın.
2. GitHub hesabınızla giriş yapın (zaten az önce açmıştık).
3. **"New Project"** butonuna tıklayın.
4. Çıkan formda:
   - **Name:** `CareerAgent` yazın.
   - **Database Password:** Güçlü bir şifre yazın (unutmayın veya biyometrik kullanın).
   - **Region:** Size en yakın yeri seçin (Frankfurt efsanedir ama herhangi biri olur).
   - **Create Project** butonuna basın.

*Kurulum 1-2 dakika sürebilir, bekleyin.* ☕️

## 2. Adım: Anahtarları Alma
Proje oluşunca sizi panele atacak.
1. Sol menüden **Settings** (Dişli çark ⚙️) ikonuna tıklayın.
2. Açılan menüden **API** seçeneğine tıklayın.
3. Burada iki önemli kutu göreceksiniz:
   - **Project URL:** `https://...supabase.co` gibi bir link.
   - **Project API Keys:** `anon public` yazan uzun şifreli metin.

## 3. Adım: Uygulamaya Bağlama
1. VS Code'da soldaki dosyalarda `.env.example` dosyasını göreceksiniz.
2. Bu dosyanın adını `.env` olarak değiştirin (veya `.env` diye yeni bir dosya açıp içini kopyalayın).
3. `BURAYA_URL_GELECEK` yerine **Project URL**'i yapıştırın.
4. `BURAYA_KEY_GELECEK` yerine **anon public key**'i yapıştırın.

Şöyle görünmeli:
```
VITE_SUPABASE_URL=https://xyz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Bu kadar! 🥳
Bunu yaptığınızda bana haber verin, hemen kayıt/giriş işlemlerini bağlayalım.
