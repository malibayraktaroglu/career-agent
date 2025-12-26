# 🏗 CareerAgent Sistemi: Veri ve Algoritma Mimarisi

Bu belge, uygulamanın teknik beyni olan "Veri Toplama" ve "Analiz" süreçlerinin nasıl çalışacağını açıklar.

## 1. Kritik Soru: LinkedIn Verisini Nasıl Alacağız? 🤔
LinkedIn, verilerinin çekilmesine (scraping) karşı çok sıkı önlemler alır. Sadece bir URL ile kullanıcının tüm profilini çekmek, tarayıcı üzerinden (Client-Side) **teknik olarak imkansızdır**.

### Seçeneklerimiz:

| Yöntem | Nasıl Çalışır? | Maliyet | Zorluk | Önerilen |
|--------|----------------|---------|--------|----------|
| **1. Resmi Olmayan API'lar** | 3. parti servisler (örn: Proxycurl) kullanılır. URL'i göndeririz, JSON döner. | $$ (Pahalı) | Orta | ❌ (Şimdilik) |
| **2. PDF Yükleme** | Kullanıcı LinkedIn'den "PDF Olarak Kaydet" der ve o dosyayı yükler. | Ücretsiz | Kolay | ⭐️ **MVP İçin İdeal** |
| **3. Metin Yapıştırma** | Kullanıcı "Hakkımda" ve "Deneyim" kısımlarını kopyalayıp yapıştırır. | Ücretsiz | Çok Kolay | ✅ **En Güvenli** |

---

## 2. Analiz Algoritması Nasıl Çalışacak? 🧠

Veriyi (Metin veya PDF) aldıktan sonra, analiz motorumuz şu adımları izleyecek:

### Girdiler (Inputs):
1.  **Hedef Rol:** (Örn: Product Manager) -> *Kullanıcıdan aldık.*
2.  **Hedef Sektör:** (Örn: Fintech) -> *Kullanıcıdan aldık.*
3.  **Mevcut Profil:** (Örn: Özet ve Deneyim yazıları) -> *Bunu almamız lazım.*

### İşlem (Process):
Şu an `analyzer.js` içinde "IF/ELSE" mantığı ile basit bir simülasyon yapıyoruz. Gerçek hayatta bu işi **Yapay Zeka'ya (LLM)** yaptıracağız.

**Algoritma Akışı:**
1.  Kullanıcının profil metnini al.
2.  Hedeflediği rolün "Anahtar Kelimelerini" (Keywords) veritabanından çek.
3.  Metnin içinde bu kelimeler geçiyor mu diye bak.
4.  Cümle yapılarını analiz et (Örn: "Yaptım" yerine "X projesini yöneterek %20 kar sağladım" gibi ölçülebilir metrikler var mı?).

---

## 3. Önerilen Yol Haritası 🗺️

**Adım 1 (Şu An):**
Kullanıcıyı yormamak için basit bir **"Profil Özetini Yapıştır"** kutusu ekleyelim. URL sadece kayıt için kalsın.

**Adım 2 (Gelecek):**
OpenAI veya Gemini API bağlayarak, yapıştırılan bu metni okuyup gerçek puanlama yaptıralım.

**Adım 3 (İleri Seviye):**
PDF Yükleme özelliği ekleyerek kullanıcının kopyala-yapıştır zahmetini ortadan kaldıralım.
