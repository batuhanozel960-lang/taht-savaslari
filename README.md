# Taht Savaşları — yayın paketi

Bu klasör iki telefonun oda koduyla aynı oyuna katılabildiği web sürümüdür. Frontend statik HTML/JS'dir; oyun durumu Supabase PostgreSQL RPC fonksiyonlarında tutulur. İstemciler Supabase Realtime Broadcast ile birbirini haberdar eder, ayrıca 2,2 saniyede bir durum kontrolü yapar.

## 1) Supabase projesi
1. https://supabase.com adresinde ücretsiz bir proje oluşturun.
2. Dashboard → SQL Editor → New query bölümüne `supabase.sql` dosyasının tamamını yapıştırıp Run'a basın.
3. Project Settings → API bölümünden Project URL ve `anon` / publishable key değerini alın. `service_role` anahtarını asla tarayıcıya koymayın.

## 2) Vercel'e yayınlama
1. Bu klasörü GitHub'a yeni bir repository olarak yükleyin.
2. https://vercel.com üzerinden GitHub repository'yi Import edin.
3. Framework Preset: Other; Build Command boş; Output Directory `.`; Install Command boş bırakılabilir.
4. Deploy'a basın.
5. Oluşan `https://....vercel.app` adresini açın. Supabase URL ve anon/publishable key değerlerini ilk ekranda girin.

Alternatif: Netlify'da bu klasörü manuel olarak deploy edebilirsiniz.

## 3) Oynama
- İlk oyuncu adını yazıp Oda Oluştur'a basar.
- Oda kodunu arkadaşına gönderir.
- İkinci oyuncu aynı siteyi açar, aynı Supabase URL/key girer, adını ve oda kodunu yazıp katılır.
- Açık artırma sırası ve bütçeler iki ekranda güncellenir.
- Beşer komutan alınınca savaş aşaması açılır. Oyunculardan biri Savaşı Başlat'a basar; sonuç iki tarafa da kaydedilir.

## Teknik notlar
- Bu sürüm oda kodu + rastgele oyuncu tokenı kullanır; kullanıcı hesabı gerektirmez. Token cihazın localStorage alanında tutulur. Aynı cihazda sekmeyi yenilemek oturumu korur.
- Oda oluşturma, katılma, teklif verme ve savaş sonucu sunucu tarafında RPC ile doğrulanır. Oda kodu tahmin edilse bile oyuncu tokenı olmadan oda durumu okunamaz.
- Karakterlerin askerî puanları oyun dengesi için tasarlanmış kurmaca oyun değerleridir; tarihsel ölçüm değildir.
- Savaş sonucu hafif rastgelelik içerir. Asker sayısı, arazi ve birlik sayıları eşittir. Kayıp miktarları oyun simülasyonudur.
- Ücretsiz Supabase projeleri kullanılmayan dönemde duraklatılabilir. Gerçek kullanım öncesi yedekleme, rate limit ve oda temizliği eklenmesi önerilir.
