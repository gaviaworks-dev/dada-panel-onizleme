/* Takvim verisi: haftalık müsaitlik, seanslar ve kapalı günler. Müsaitlik, takvim ve seans formu aynı veriyi okur (takvim/takvim-ortak.js).
   gun: 0 Pazartesi … 6 Pazar · aralik: [başlangıç, bitiş] çalışma aralıkları · acik: [başlangıç, bitiş, "online" | "yuz" | "ikisi"]
   sure ve bosluk dakikadır; saat kutuları bu ayardan üretilir. Kaydedilen değişiklik tarayıcıda tutulur, bu dosya değişmez. */
window.KB_TAKVIM = {
 hafta: {"sure": 60, "bosluk": 0, "yer": "Kadıköy, İstanbul · Örnek Spor Merkezi", "gunler": [
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "yuz"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "yuz"]]},
   {"aralik": [["08.00", "11.00"], ["12.00", "13.00"], ["17.00", "21.00"]], "acik": [["08.00", "11.00", "online"], ["12.00", "13.00", "online"], ["17.00", "21.00", "ikisi"]]},
   {"aralik": [["10.00", "12.00"]], "acik": [["10.00", "11.00", "online"], ["11.00", "12.00", "yuz"]]},
   {"aralik": [], "acik": []}
 ]},
 seanslar: [
  {"id": "01-12-2026-18-00", "tarih": "2026-12-01", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Burak Ç.", "tam": "Burak Çelik", "danisan": "burak-celik", "konu": "Birebir seans", "durum": "iptal-edildi"},
  {"id": "02-12-2026-10-00", "tarih": "2026-12-02", "bas": "10.00", "bit": "11.00", "tur": "online", "ad": "Can Ö.", "tam": "Can Öztürk", "danisan": "can-ozturk", "konu": "Check-in görüşmesi", "durum": "tamamlandi"},
  {"id": "03-12-2026-09-00", "tarih": "2026-12-03", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Selin K.", "tam": "Selin Koç", "danisan": "selin-koc", "konu": "Check-in görüşmesi", "durum": "gelmedi"},
  {"id": "04-12-2026-08-00", "tarih": "2026-12-04", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Elif Ş.", "tam": "Elif Şahin", "danisan": "elif-sahin", "konu": "Birebir seans", "durum": "ertelendi"},
  {"id": "07-12-2026-08-00", "tarih": "2026-12-07", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Elif Ş.", "tam": "Elif Şahin", "danisan": "elif-sahin", "konu": "Birebir seans", "durum": "tamamlandi"},
  {"id": "08-12-2026-18-00", "tarih": "2026-12-08", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Mert K.", "tam": "Mert Kaya", "danisan": "mert-kaya", "konu": "Birebir seans", "durum": "tamamlandi"},
  {"id": "08-12-2026-19-00", "tarih": "2026-12-08", "bas": "19.00", "bit": "20.00", "tur": "yuz", "ad": "Deniz Y.", "tam": "Deniz Yıldız", "danisan": "deniz-yildiz", "konu": "Birebir seans", "durum": "tamamlandi"},
  {"id": "09-12-2026-08-00", "tarih": "2026-12-09", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Elif Ş.", "tam": "Elif Şahin", "danisan": "elif-sahin", "konu": "Birebir seans", "durum": "tamamlandi"},
  {"id": "09-12-2026-09-00", "tarih": "2026-12-09", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Zeynep A.", "tam": "Zeynep Arslan", "danisan": "zeynep-arslan", "konu": "Birebir seans", "durum": "tamamlandi"},
  {"id": "09-12-2026-18-00", "tarih": "2026-12-09", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Mert K.", "tam": "Mert Kaya", "danisan": "mert-kaya", "konu": "Birebir seans", "durum": "ertelendi"},
  {"id": "14-12-2026-08-00", "tarih": "2026-12-14", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Elif Ş.", "tam": "Elif Şahin", "danisan": "elif-sahin", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "14-12-2026-12-00", "tarih": "2026-12-14", "bas": "12.00", "bit": "12.30", "tur": "online", "ad": "Ayşe D.", "tam": "Ayşe Demir", "danisan": "ayse-demir", "konu": "Tanışma görüşmesi", "durum": "onay-bekliyor"},
  {"id": "14-12-2026-18-00", "tarih": "2026-12-14", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Mert K.", "tam": "Mert Kaya", "danisan": "mert-kaya", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "15-12-2026-09-00", "tarih": "2026-12-15", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Zeynep A.", "tam": "Zeynep Arslan", "danisan": "zeynep-arslan", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "15-12-2026-19-00", "tarih": "2026-12-15", "bas": "19.00", "bit": "20.00", "tur": "yuz", "ad": "Deniz Y.", "tam": "Deniz Yıldız", "danisan": "deniz-yildiz", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "16-12-2026-08-00", "tarih": "2026-12-16", "bas": "08.00", "bit": "09.00", "tur": "online", "ad": "Elif Ş.", "tam": "Elif Şahin", "danisan": "elif-sahin", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "16-12-2026-18-00", "tarih": "2026-12-16", "bas": "18.00", "bit": "19.00", "tur": "yuz", "ad": "Mert K.", "tam": "Mert Kaya", "danisan": "mert-kaya", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "18-12-2026-09-00", "tarih": "2026-12-18", "bas": "09.00", "bit": "10.00", "tur": "online", "ad": "Zeynep A.", "tam": "Zeynep Arslan", "danisan": "zeynep-arslan", "konu": "Birebir seans", "durum": "planlandi"},
  {"id": "19-12-2026-10-00", "tarih": "2026-12-19", "bas": "10.00", "bit": "11.00", "tur": "online", "ad": "Can Ö.", "tam": "Can Öztürk", "danisan": "can-ozturk", "konu": "Check-in görüşmesi", "durum": "planlandi"}
 ],
 kapali: [["2026-10-29", "2026-10-29", "Resmî tatil"], ["2026-12-31", "2027-01-01", "Yılbaşı"], ["2027-01-18", "2027-01-24", "Yıllık izin"], ["2027-02-06", "2027-02-06", "Eğitim"]]
};
